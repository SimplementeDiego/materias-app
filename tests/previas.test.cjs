const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const codigo = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const catalogo = require("../materias.json");

async function abrirCatalogo() {
  const app = vm.createContext({
    window: { addEventListener() {}, localStorage: { getItem() { return null; } } },
    document: { body: { classList: { toggle() {} } }, addEventListener() {}, getElementById() {} },
    fetch: () => new Promise(() => {}),
    console,
  });
  vm.runInContext(codigo, app);
  app.fetch = async () => ({ json: async () => catalogo });
  await app.cargarMateriasDesdeJson();

  const materias = vm.runInContext("materiasPorNombre", app);
  function habilitada(comprobar, id, cursos = [], exoneradas = []) {
    return comprobar(materias.get(id), new Set([...cursos, ...exoneradas]), new Set(exoneradas));
  }
  return {
    curso: (id, cursos, exoneradas) => habilitada(app.materiaHabilitadaParaPlan, id, cursos, exoneradas),
    examen: (id, cursos, exoneradas) => habilitada(app.materiaHabilitadaParaExamen, id, cursos, exoneradas),
    ajustes: vm.runInContext("creditosPorArea", app),
    ejecutar: expresion => vm.runInContext(expresion, app),
  };
}

test("al recuperar cursos ganados se acreditan las materias que se completan al aprobar el curso", async () => {
  const app = await abrirCatalogo();
  app.ejecutar(`
    historialAprobadas = new Set(["TP", "CTS", "TAR", "RC", "AGI", "MI", "LRI"]);
    historialExoneradas = new Set();
    normalizarCursosGanadosAnteriores(historialAprobadas, historialExoneradas);
  `);
  assert.deepEqual(Array.from(app.ejecutar("historialExoneradas")), ["TP", "CTS", "TAR"]);
  assert.deepEqual(Array.from(app.ejecutar("historialAprobadas")), ["TP", "CTS", "TAR", "RC", "AGI", "MI"]);
});

test("los exámenes de Cálculo en Varias Variables y GAL 2 requieren exonerar la previa", async () => {
  const app = await abrirCatalogo();
  for (const [materia, previa] of [["CDIVV", "CDIV"], ["GAL2", "GAL1"]]) {
    assert.equal(app.curso(materia, [previa]), true);
    assert.equal(app.examen(materia, [previa]), false);
    assert.equal(app.examen(materia, [], [previa]), true);
  }
});

test("Ecuaciones Diferenciales distingue el curso de Cálculo en Varias Variables de su exoneración", async () => {
  const app = await abrirCatalogo();
  const otras = ["CDIV", "GAL1", "GAL2"];
  assert.equal(app.curso("ED", ["CDIVV"], otras), true);
  assert.equal(app.examen("ED", ["ED", "CDIVV"], otras), false);
  assert.equal(app.examen("ED", [], [...otras, "CDIVV"]), true);
  assert.equal(app.examen("ED", ["ED"], ["CDIVV"]), true);
  assert.equal(app.examen("ED", [], ["CDIVV"]), false);
});

test("los exámenes de Física 2 y Física 3 requieren Física 1 y Cálculo en Una Variable exoneradas", async () => {
  const app = await abrirCatalogo();
  assert.equal(app.curso("F2", ["CDIV", "F1"]), true);
  assert.equal(app.curso("F3", ["CDIV", "F1", "F2"]), true);
  for (const materia of ["F2", "F3"]) {
    assert.equal(app.examen(materia, ["F1", "F2"], ["CDIV"]), false);
    assert.equal(app.examen(materia, ["CDIV"], ["F1"]), false);
    assert.equal(app.examen(materia, [], ["CDIV", "F1"]), true);
  }
});

test("Diseño Lógico exige 15 créditos en Ciencias Experimentales para cursar y el curso propio para rendir", async () => {
  const app = await abrirCatalogo();
  app.ajustes.set("Total", 150);
  app.ajustes.set("creditosEnCE", 14);
  assert.equal(app.curso("DL"), false);
  app.ajustes.set("creditosEnCE", 15);
  assert.equal(app.curso("DL"), true);
  assert.equal(app.examen("DL"), false);
  app.ajustes.clear();
  assert.equal(app.examen("DL", ["DL"]), true);
});

test("Introducción a la Computación exige menos de 70 créditos para cursar y conserva los créditos ya obtenidos", async () => {
  const app = await abrirCatalogo();
  app.ejecutar("Materias = [...Materias.filter(materia => materia !== MD1), IC]");
  app.ajustes.set("Total2025", 69);
  assert.equal(app.curso("IC"), true);
  app.ajustes.set("Total2025", 70);
  assert.equal(app.curso("IC"), false);
  app.ejecutar('historialAprobadas.add("IC"); historialExoneradas.add("IC"); reconstruyoEstadoValido(); calcularCreditos()');
  assert.equal(app.ejecutar('historialExoneradas.has("IC")'), true);
  assert.equal(app.ejecutar("creditosBloque.Total"), 75);
});

test("Procesamiento de Lenguaje Natural permite la vía por P4 y Taller sin exonerar P3", async () => {
  const app = await abrirCatalogo();
  const exoneradas = ["P4", "LG", "TL", "PYE"];
  assert.equal(app.curso("IPLN", ["TP"], exoneradas), false);
  assert.equal(app.curso("IPLN", [], [...exoneradas, "TP"]), true);
  assert.equal(app.curso("IPLN", [], [...exoneradas, "P3"]), false);
});

test("Taller de Aprendizaje Automático acepta cualquiera de sus dos previas exoneradas", async () => {
  const app = await abrirCatalogo();
  assert.equal(app.curso("TAA"), false);
  for (const previa of ["AA", "FAARP"]) {
    assert.equal(app.curso("TAA", [previa]), false);
    assert.equal(app.curso("TAA", [], [previa]), true);
  }
});

test("exonerar Optimización Continua y Aplicaciones impide cursar Fundamentos de Optimización", async () => {
  const app = await abrirCatalogo();
  const exoneradas = ["CDIVV", "GAL2"];
  assert.equal(app.curso("FO", ["P1"], exoneradas), true);
  assert.equal(app.curso("FO", ["P1", "OCA"], exoneradas), true);
  assert.equal(app.curso("FO", ["P1"], [...exoneradas, "OCA"]), false);
});

test("con Matemática Inicial activa, su curso ganado habilita cursar CDIV y su exoneración habilita rendirla", async () => {
  const app = await abrirCatalogo();
  assert.equal(app.curso("CDIV"), true);
  assert.equal(app.examen("CDIV"), true);
  app.ejecutar("Materias.push(MI)");
  assert.equal(app.curso("CDIV"), false);
  assert.equal(app.examen("CDIV"), false);
  assert.equal(app.curso("CDIV", ["MI"]), true);
  assert.equal(app.examen("CDIV", ["MI"]), false);
  assert.equal(app.curso("CDIV", [], ["MI"]), true);
  assert.equal(app.examen("CDIV", [], ["MI"]), true);
  app.ejecutar("Materias = Materias.filter(materia => materia !== MI)");
  assert.equal(app.curso("CDIV"), true);
  assert.equal(app.examen("CDIV"), true);
});

test("con Matemática Inicial activa se validan los resultados de Cálculo y sus dependientes", async () => {
  const app = await abrirCatalogo();
  app.ejecutar("Materias.push(MI)");
  app.ejecutar('historialAprobadas = new Set(["MI", "CDIV", "CDIVV", "GAL1"]); historialExoneradas = new Set(historialAprobadas); reconstruyoEstadoValido()');
  assert.equal(app.ejecutar("historialExoneradas.size"), 4);

  app.ejecutar('historialExoneradas.delete("MI"); reconstruyoEstadoValido()');
  assert.equal(app.ejecutar('historialExoneradas.has("CDIV")'), true);
  assert.equal(app.ejecutar('historialExoneradas.has("CDIVV")'), true);

  app.ejecutar('historialAprobadas.delete("MI"); reconstruyoEstadoValido()');
  assert.equal(app.ejecutar('historialAprobadas.has("CDIV")'), false);
  assert.equal(app.ejecutar('historialAprobadas.has("CDIVV")'), false);
  assert.deepEqual(Array.from(app.ejecutar("historialExoneradas")), ["GAL1"]);
});

test("Lógica y Herramientas distinguen la exoneración y el curso ganado para rendir", async () => {
  const app = await abrirCatalogo();
  assert.equal(app.examen("LG"), false);
  assert.equal(app.examen("LG", ["LG"]), true);
  assert.equal(app.examen("LG", ["LG"], ["HMA"]), false);
  assert.equal(app.examen("LG", ["LG", "HMA"]), true);
  assert.equal(app.curso("HMA", [], ["LG"]), false);
  assert.equal(app.examen("HMA", [], ["LG"]), false);
  assert.equal(app.examen("HMA", ["HMA"], ["LG"]), true);
});

test("EDA 1997 distingue el curso de Imperativa de su exoneración y admite P1 exonerada", async () => {
  const app = await abrirCatalogo();
  assert.equal(app.curso("EDA", ["PI"]), true);
  assert.equal(app.curso("EDA", ["P1"]), false);
  assert.equal(app.curso("EDA", [], ["P1"]), true);
  assert.equal(app.curso("EDA", ["PI", "P2"]), true);
  assert.equal(app.curso("EDA", ["PI"], ["P2"]), false);
  assert.equal(app.examen("EDA", ["EDA", "PI"]), false);
  assert.equal(app.examen("EDA", [], ["PI"]), false);
  assert.equal(app.examen("EDA", [], ["P1"]), false);
  assert.equal(app.examen("EDA", ["EDA", "P1"]), false);
  assert.equal(app.examen("EDA", ["EDA"], ["PI"]), true);
  assert.equal(app.examen("EDA", ["EDA", "P2"], ["P1"]), true);
  assert.equal(app.examen("EDA", ["EDA"], ["PI", "P2"]), false);
});

test("TSIGE requiere Fundamentos de Bases de Datos y Taller de Programación exonerados", async () => {
  const app = await abrirCatalogo();
  assert.equal(app.curso("TSIGE", ["TP"], ["FBD"]), false);
  assert.equal(app.curso("TSIGE", ["FBD"], ["TP"]), false);
  assert.equal(app.curso("TSIGE", [], ["FBD", "TP"]), true);
});

test("EDA 2025 pide curso de Imperativa para cursar y su exoneración para rendir", async () => {
  const app = await abrirCatalogo();
  app.ejecutar("Materias = [...Materias.filter(materia => materia !== MD1), IC]");
  assert.equal(app.curso("EDA", [], ["P1"]), false);
  assert.equal(app.curso("EDA", ["PI", "P2"]), true);
  assert.equal(app.curso("EDA", [], ["PI", "P2"]), false);
  assert.equal(app.examen("EDA", ["EDA"], ["P1"]), false);
  assert.equal(app.examen("EDA", ["EDA", "PI"]), false);
  assert.equal(app.examen("EDA", [], ["PI"]), false);
  assert.equal(app.examen("EDA", ["EDA", "P2"], ["PI"]), true);
  assert.equal(app.examen("EDA", ["EDA"], ["PI", "P2"]), false);
});

test("el planificador exige AGPI al comienzo del período de curso o examen de PAI", async () => {
  const app = await abrirCatalogo();
  app.ajustes.set("Total", 140);
  app.ejecutar(`planificacionSemestres = [
    { semestre: "segundo", materias: [] },
    { semestre: "examenes", materias: [{ nombre: "AGI", resultado: "exonerada" }] },
    { semestre: "examenes", materias: [] }
  ]`);
  const ofrecePAI = indice => app.ejecutar(
    `obtenerMateriasDisponiblesParaPlan(${indice}).some(materia => materia.nombre === "PAI")`
  );

  assert.equal(ofrecePAI(0), false);
  assert.equal(ofrecePAI(1), false);
  assert.equal(ofrecePAI(2), true);

  app.ejecutar('historialAprobadas.add("AGI")');
  assert.equal(ofrecePAI(0), true);
  assert.equal(ofrecePAI(1), false);

  app.ejecutar(`planificacionSemestres[0].materias.push({ nombre: "PAI", resultado: "curso" });
    planificacionSemestres[2].materias.push({ nombre: "PAI", resultado: "exonerada" });
    normalizarPlanificacion()`);
  const tienePAI = indice => app.ejecutar(
    `planificacionSemestres[${indice}].materias.some(materia => materia.nombre === "PAI")`
  );
  assert.equal(tienePAI(0), true);
  assert.equal(tienePAI(2), true);

  app.ejecutar('planificacionSemestres[1].materias = []; normalizarPlanificacion()');
  assert.equal(tienePAI(0), true);
  assert.equal(tienePAI(2), false);
  app.ejecutar('historialAprobadas.delete("AGI"); normalizarPlanificacion()');
  assert.equal(tienePAI(0), false);
});
