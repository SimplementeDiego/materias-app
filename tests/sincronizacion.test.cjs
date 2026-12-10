const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const codigo = readFileSync(path.join(__dirname, "../app.js"), "utf8");
const catalogo = require("../materias.json");
const periodo = { semestre: "primero", materias: ["GAL1"] };
const cuenta = { uid: "estudiante", email: "estudiante@example.org" };

function dispositivo(locales, remotos) {
  const memoria = new Map(Object.entries(locales).map(([clave, valor]) =>
    [clave, typeof valor === "string" ? valor : JSON.stringify(valor)]));
  const nube = { datos: remotos, lecturas: 0, escrituras: 0 };
  const avisos = [];
  const localStorage = {
    getItem: clave => memoria.get(clave) ?? null,
    setItem: (clave, valor) => memoria.set(clave, valor),
    removeItem: clave => memoria.delete(clave),
  };
  const contexto = vm.createContext({
    window: { localStorage, addEventListener() {} },
    document: { body: { classList: { toggle() {} } }, getElementById() {}, addEventListener() {} },
    fetch: () => new Promise(() => {}),
    setTimeout() {}, clearTimeout() {}, console, cuenta, catalogo, avisos,
    api: {
      doc() { return cuenta.uid; },
      serverTimestamp() { return 1; },
      async runTransaction(db, ejecutar) {
        nube.lecturas++;
        if (nube.error) throw nube.error;
        return ejecutar({
          get: async () => {
            nube.alLeer?.();
            return { exists: () => nube.datos !== null, data: () => ({ datos: nube.datos }) };
          },
          set(ref, documento) { nube.datos = documento.datos; nube.escrituras++; },
        });
      },
    },
  });
  const ejecutar = expresion => vm.runInContext(expresion, contexto);
  ejecutar(codigo);
  ejecutar(`
    firebaseDb = {};
    firebaseApi = api;
    catalogo.forEach(datos => {
      const materia = { nombre: datos.id };
      actualizarMateriaDesdeJson(materia, datos);
      materiasPorNombre.set(datos.id, materia);
    });
    guardarMateriasNecesarias();
    openPopup = () => avisos.push("elegir");
    mostrarMensajeUsuario = texto => avisos.push(texto);
    recargarEstadoDesdeStorage = async () => {};
  `);
  return { ejecutar, memoria, nube, avisos };
}

test("los ajustes visuales y el orden de los conjuntos no crean avisos ni escrituras", async () => {
  const d = dispositivo({
    materiasAprobadas: ["GAL1", "CDIV"], vistaSeleccionada: "materias", modoOscuro: true,
    planificacionSemestres: [{ ...periodo, abierto: false, mostrarOpcionales: false }],
  }, {
    materiasAprobadas: '["CDIV","GAL1"]', vistaSeleccionada: "avance",
    planificacionSemestres: [{ ...periodo, materias: [{ nombre: "GAL1", resultado: "exonerada" }], elegirMateriasAbierto: true }],
    avanceSoloFaltantes: true, seleccionOpcionales: true, semestre: "segundo",
  });
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  d.memoria.set("planificacionSemestres", JSON.stringify([{ ...periodo, abierto: true }]));
  d.memoria.set("vistaSeleccionada", "planificacion");
  await d.ejecutar('solicitarSincronizacionFirebase("guardar")');
  assert.deepEqual(d.avisos, []);
  assert.equal(d.nube.lecturas, 1);
  assert.equal(d.nube.escrituras, 0);
  assert.equal(d.memoria.get("modoOscuro"), "true");
});

test("una edición unilateral se sincroniza y dos ediciones incompatibles requieren elegir", async () => {
  const d = dispositivo({ materiasAprobadas: ["GAL1"], modoOscuro: true }, { materiasAprobadas: ["GAL1"] });
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  d.memoria.set("materiasAprobadas", '["CDIV","GAL1"]');
  await d.ejecutar('solicitarSincronizacionFirebase("guardar")');
  assert.equal(d.nube.datos.materiasAprobadas, '["CDIV","GAL1"]');
  assert.equal(d.nube.datos.modoOscuro, undefined);
  d.nube.datos = { materiasAprobadas: ["P1"] };
  d.memoria.set("materiasAprobadas", "[]");
  await d.ejecutar('solicitarSincronizacionFirebase("guardar")');
  assert.deepEqual(d.avisos, ["elegir"]);
  assert.equal(d.nube.escrituras, 1);
  // Otra modificación remota mientras el estudiante tenía abierto el aviso.
  d.nube.datos = { materiasAprobadas: ["MD1"] };
  await d.ejecutar("usarDatosLocalesFirebase()");
  assert.deepEqual(d.avisos, ["elegir", "elegir"]);
  assert.equal(d.nube.escrituras, 1);
  await d.ejecutar("usarDatosLocalesFirebase()");
  assert.equal(d.nube.datos.materiasAprobadas, "[]");
  assert.equal(d.nube.escrituras, 2);
});

test("si las copias pasan a coincidir durante la consulta, no hay conflicto", async () => {
  const d = dispositivo({}, { materiasAprobadas: ["GAL1"] });
  d.nube.alLeer = () => d.memoria.set("materiasAprobadas", '["GAL1"]');
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  await d.ejecutar('solicitarSincronizacionFirebase("guardar")');
  assert.deepEqual(d.avisos, []);
  assert.equal(d.nube.escrituras, 0);
  assert.equal(d.nube.lecturas, 1);
});

test("adoptar un respaldo anterior conserva el tema, la vista y los controles de cada período", async () => {
  const d = dispositivo({
    planificacionSemestres: [{ ...periodo, abierto: false, mostrarOpcionales: false }],
    vistaSeleccionada: "planificacion", modoOscuro: true,
  }, {
    planificacionSemestres: [{ ...periodo, nombrePersonalizado: "Primer año", abierto: true }],
    materiasAprobadas: ["P1"], vistaSeleccionada: "materias", modoOscuro: false,
    registros: [{ area: "creditosEnM", creditos: 2 }], creditosPorArea: [["creditosEnM", 2]],
  });
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  assert.deepEqual(d.avisos, ["elegir"]);
  await d.ejecutar("usarDatosRemotosFirebase()");
  const plan = JSON.parse(d.memoria.get("planificacionSemestres"))[0];
  assert.equal(plan.nombrePersonalizado, "Primer año");
  assert.equal(plan.abierto, false);
  assert.equal(plan.mostrarOpcionales, false);
  assert.equal(d.memoria.get("vistaSeleccionada"), "planificacion");
  assert.equal(d.memoria.get("modoOscuro"), "true");
  assert.equal(d.memoria.get("materiasAprobadas"), '["P1"]');
  assert.equal(d.memoria.get("creditosPorArea"), '[["creditosEnM",2]]');
  assert.equal(d.nube.escrituras, 0);
});

test("un dispositivo nuevo recupera la trayectoria, incluso si ya cambió de vista", async () => {
  const d = dispositivo({ vistaSeleccionada: "avance" }, { materiasAprobadas: ["CDIV"] });
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  assert.deepEqual(d.avisos, []);
  assert.equal(d.memoria.get("materiasAprobadas"), '["CDIV"]');
  d.nube.datos = { materiasAprobadas: [] };
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  assert.equal(d.memoria.get("materiasAprobadas"), "[]");
  assert.equal(d.memoria.get("vistaSeleccionada"), "avance");
  assert.equal(d.nube.escrituras, 0);
});

test("un curso antiguo de exoneración directa representa el mismo progreso al sincronizar", async () => {
  const d = dispositivo(
    { materiasAprobadas: ["CTS"], materiasExoneradas: ["CTS"] },
    { materiasAprobadas: ["CTS", "GAL1"], materiasExoneradas: [] }
  );
  const baseAnterior = d.ejecutar("obtenerDatosAcademicos({})");
  baseAnterior.materiasAprobadas = '["CTS"]';
  d.memoria.set("firebaseUltimaCopia", JSON.stringify({ uid: cuenta.uid, firma: JSON.stringify(baseAnterior) }));

  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  assert.deepEqual(d.avisos, []);
  assert.equal(d.nube.escrituras, 0);
  assert.equal(d.memoria.get("materiasAprobadas"), '["CTS","GAL1"]');
  assert.equal(d.memoria.get("materiasExoneradas"), '["CTS"]');

  await d.ejecutar('solicitarSincronizacionFirebase("guardar")');
  assert.equal(d.nube.lecturas, 1);
});

test("cambiar los resultados del período, su semestre, créditos o el plan sí cambia la trayectoria", () => {
  const d = dispositivo({}, null);
  const firma = datos => d.ejecutar(`JSON.stringify(obtenerDatosAcademicos(${JSON.stringify(datos)}))`);
  const base = { planificacionSemestres: [periodo] };
  const cambios = [
    { ...base, planificacionSemestres: [{ ...periodo, semestre: "segundo" }] },
    { ...base, planificacionSemestres: [{ ...periodo, materias: [{ nombre: "GAL1", resultado: "curso" }] }] },
    { ...base, registros: [{ area: "creditosEnM", creditos: -1 }] },
    { ...base, planificacionUsaEstadoActual: false },
    { ...base, planificacionExoneradasBase: ["P1"] },
    { ...base, FC: true }, { ...base, MI: true }, { ...base, materiasExoneradas: ["GAL1"] },
  ];
  cambios.forEach(datos => assert.notEqual(firma(datos), firma(base)));
});

test("una copia anterior con inscripciones conserva los cambios académicos al sincronizar", async () => {
  const d = dispositivo({
    materiasAprobadas: ["CDIV", "GAL1"], inscripcionesVigentes: '["curso:MI"]',
  }, {
    materiasAprobadas: ["GAL1"], inscripcionesVigentes: '["examen:MI"]',
  });
  const copiaAnterior = d.ejecutar('obtenerDatosAcademicos({ materiasAprobadas: ["GAL1"] })');
  copiaAnterior.inscripcionesVigentes = '["examen:HMA"]';
  d.memoria.set("firebaseUltimaCopia", JSON.stringify({ uid: cuenta.uid, firma: JSON.stringify(copiaAnterior) }));
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  assert.deepEqual(d.avisos, []);
  assert.equal(d.nube.escrituras, 1);
  assert.equal(d.nube.datos.materiasAprobadas, '["CDIV","GAL1"]');
  assert.equal(d.nube.datos.inscripcionesVigentes, undefined);
});

test("cambiar de cuenta en el mismo dispositivo requiere elegir antes de transferir el progreso", async () => {
  const d = dispositivo({ materiasAprobadas: ["CDIV"] }, null);
  await d.ejecutar("manejarCambioSesionFirebase(cuenta)");
  assert.equal(d.nube.escrituras, 1);
  d.nube.datos = null;
  await d.ejecutar('manejarCambioSesionFirebase({ uid: "otra", email: "otra@example.org" })');
  assert.deepEqual(d.avisos, ["elegir"]);
  assert.equal(d.nube.escrituras, 1);
  await d.ejecutar("usarDatosRemotosFirebase()");
  assert.equal(d.memoria.get("materiasAprobadas"), "[]");
  assert.equal(d.nube.escrituras, 1);
});
