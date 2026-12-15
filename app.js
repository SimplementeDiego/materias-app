// revisar codigo

const LocalStorageNombres = Object.freeze({
  materiasAprobadas: "materiasAprobadas",
  materiasExoneradas: "materiasExoneradas",
  semestre : "semestre",
  vistaSeleccionada: "vistaSeleccionada",
  seleccionOpcionales: "seleccionOpcionales",
  tituloAvance: "tituloAvance",
  avanceSoloFaltantes: "avanceSoloFaltantes",
  avanceGruposPlegados: "avanceGruposPlegados",
  avancePlanificacion: "avancePlanificacion",
  modoOscuro: "modoOscuro",
  planificacionSemestres: "planificacionSemestres",
  planificacionUsaEstadoActual: "planificacionUsaEstadoActual",
  planificacionExoneradasBase: "planificacionExoneradasBase"
});

const FirebaseConfig = Object.freeze({
  versionCdn: "12.15.0",
  coleccionUsuarios: "usuarios",
});

const Semestre = Object.freeze({
  PRIMERO: "primero",
  SEGUNDO: "segundo",
  AMBOS: "ambos",
  LIBRE: "libre"
});

const PeriodoPlanificado = Object.freeze({
  EXAMENES: "examenes"
});

const ResultadoPlanificado = Object.freeze({
  HABILITADA: "habilitada",
  CURSO: "curso",
  EXONERADA: "exonerada"
});

const { HABILITADA, CURSO, EXONERADA } = ResultadoPlanificado;
const modalidadesEvaluacion = {
  cursoYExamen: { semestre: [HABILITADA, CURSO, EXONERADA], examenEnPeriodo: true },
  soloCurso: { semestre: [HABILITADA, EXONERADA], examenEnPeriodo: false },
  soloExamenLibre: { semestre: [HABILITADA], examenEnPeriodo: true },
  cursoConExamenObligatorio: { semestre: [HABILITADA, CURSO], examenEnPeriodo: true },
  cursoOExamenLibre: { semestre: [HABILITADA, EXONERADA], examenEnPeriodo: true },
  cursoConFinalIntegrado: { semestre: [HABILITADA, EXONERADA], examenEnPeriodo: false }
};

const TituloAvance = Object.freeze({
  INGENIERIA: "ingenieria",
  ANALISTA: "analista"
});

const AvancePlanificacion = Object.freeze({
  ACTUAL: "actual",
});

const BarraPopup = Object.freeze({
  Previas: "previas",
  PreviaDe: "previaDe",
  Informacion: "informacion"
});

const Estado = Object.freeze({
  DESHABILITADA: 0,
  HABILITADA: 1,
  APROBADA: 2,
  EXONERADA: 3
});

const MateriaEquivalentePorNombre = Object.freeze({
  MD1: "FC",
  FC: "MD1",
  P1: "PI",
  PI: "P1",
});

const AlternativaCurricularPorNombre = Object.freeze({
  ...MateriaEquivalentePorNombre,
  P2: "EDA",
  EDA: "P2",
});

const AreasCreditos1997 = Object.freeze({
  creditosEnM: "Matemática",
  creditosEnCE: "Ciencias Experimentales",
  creditosEnProg: "Programación",
  creditosEnAC_SO_RC: "Arq., S. OP., Redes de C.",
  creditosEnBD_SI: "B. Datos y Sist. de I.",
  creditosEnMN: "Cálculo Numérico",
  creditosEnIO: "Investigación Operativa",
  creditosEnIS: "Ingeniería de Software",
  creditosEnTall_Pasa_Proy: "A. Integ., Tall., Pas. y Proy.",
  creditosEnGO: "Gestión en Organizaciones",
  creditosEnIAYR: "Int. Artificial y Robótica",
  creditosEnCHS: "Ciencias H. y S.",
  creditosEnOpcionales: "Materias Opcionales",
});

const AreasCreditos2025 = Object.freeze({
  creditos2025MCE: "Matemática y Ciencias Experimentales",
  creditos2025FC: "Fundamentos de Computación",
  creditos2025FS: "Fundamentos de Sistemas",
  creditos2025IS: "Ingeniería de Software",
  creditos2025GDI: "Gestión de Datos e Información",
  creditos2025CA: "Computación Aplicada",
  creditos2025AI: "Actividades Integradoras",
  creditos2025II: "Ingeniería Industrial",
  creditos2025IYS: "Ingeniería y Sociedad",
});

const TraduccionBloqueCreditos = Object.freeze({
  ...AreasCreditos1997,
  ...AreasCreditos2025,
  Total: "Total",
  Total2025: "Total",
});

const BloqueCreditos = Object.freeze(Object.fromEntries(
  Object.keys(TraduccionBloqueCreditos).map(area => [area, area])
));

const RequisitosCreditosIngenieria = Object.freeze({
  total: 450,
  basicas: 80,
  matematica: 70,
  cienciasExperimentales: 10,
  basicoTecnologicas: 220,
  programacion: 60,
  arquitecturaSistemasRedes: 30,
  inteligenciaRobotica: 0,
  basesDatos: 10,
  calculoNumerico: 8,
  investigacionOperativa: 10,
  ingenieriaSoftware: 10,
  gestionOrganizaciones: 10,
  actividadesIntegradoras: 45,
  adicionalesBasicoTecnologicas: 37,
  complementarias: 10,
  humanasSociales: 10,
  optativas: 140,
});

const RequisitosCurriculoIngenieria = Object.freeze([
  { nombre: "Cálculo Diferencial e Integral en una Variable", opciones: [["CDIV"]] },
  { nombre: "Cálculo Diferencial e Integral en Varias Variables", opciones: [["CDIVV"]] },
  { nombre: "Geometría y Álgebra Lineal 1", opciones: [["GAL1"]] },
  { nombre: "Geometría y Álgebra Lineal 2", opciones: [["GAL2"]] },
  { nombre: "Matemática Discreta 1", opciones: [["MD1"], ["FC"]] },
  { nombre: "Matemática Discreta 2", opciones: [["MD2"]] },
  { nombre: "Lógica", opciones: [["LG"]] },
  { nombre: "Probabilidad y Estadística", opciones: [["PYE"]] },
  { nombre: "Taller de Programación", opciones: [["TP"]] },
  { nombre: "Proyecto de Ingeniería de Software", opciones: [["PIS"]] },
  { nombre: "Proyecto de Grado", opciones: [["PG"]] },
  { nombre: "Arquitectura de Computadoras", opciones: [["AC"]] },
  { nombre: "Sistemas Operativos", opciones: [["SO"]] },
  { nombre: "Redes de Computadoras", opciones: [["RC"]] },
  { nombre: "Fundamentos de Bases de Datos", opciones: [["FBD"]] },
  { nombre: "Métodos Numéricos", opciones: [["MN"]] },
  { nombre: "Taller Introductorio de Ingeniería de Software", opciones: [["IIS"]] },
  { nombre: "Introducción a la Investigación de Operaciones", opciones: [["IIO"]] },
  { nombre: "Programación 1", opciones: [["P1"], ["PI"]] },
  { nombre: "Programación 2", opciones: [["P2"], ["EDA"]] },
  { nombre: "Programación 3", opciones: [["P3"]] },
  { nombre: "Programación 4", opciones: [["P4"]] },
  { nombre: "Teoría de Lenguajes", opciones: [["TL"]] },
  { nombre: "Agregado de otros paradigmas de programación", opciones: [["PF"], ["PL"]] },
]);

const RequisitosCreditosAnalista = Object.freeze({
  total: 270,
  basicas: 80,
  matematica: 0,
  cienciasExperimentales: 0,
  basicoTecnologicas: 125,
  programacion: 60,
  arquitecturaSistemasRedes: 30,
  inteligenciaRobotica: 0,
  basesDatos: 10,
  calculoNumerico: 0,
  investigacionOperativa: 0,
  ingenieriaSoftware: 0,
  gestionOrganizaciones: 10,
  actividadesIntegradoras: 15,
});

const RequisitosCurriculoAnalista = Object.freeze([
  { nombre: "Cálculo Diferencial e Integral en una Variable", opciones: [["CDIV"]] },
  { nombre: "Cálculo Diferencial e Integral en Varias Variables", opciones: [["CDIVV"]] },
  { nombre: "Geometría y Álgebra Lineal 1", opciones: [["GAL1"]] },
  { nombre: "Geometría y Álgebra Lineal 2", opciones: [["GAL2"]] },
  { nombre: "Matemática Discreta 1", opciones: [["MD1"], ["FC"]] },
  { nombre: "Matemática Discreta 2", opciones: [["MD2"]] },
  { nombre: "Lógica", opciones: [["LG"]] },
  { nombre: "Taller de Programación", opciones: [["TP"]] },
  { nombre: "Arquitectura de Computadoras", opciones: [["AC"]] },
  { nombre: "Redes de Computadoras", opciones: [["RC"]] },
  { nombre: "Sistemas Operativos", opciones: [["SO"]] },
  { nombre: "Fundamentos de Bases de Datos", opciones: [["FBD"]] },
  { nombre: "Programación 1", opciones: [["P1"], ["PI"]] },
  { nombre: "Programación 2", opciones: [["P2"], ["EDA"]] },
  { nombre: "Programación 3", opciones: [["P3"]] },
  { nombre: "Programación 4", opciones: [["P4"]] },
  { nombre: "Teoría de Lenguajes", opciones: [["TL"]] },
]);

// Plan 2025 de Ingeniería en Computación, publicado en el Diario Oficial el 6/10/2025.
const GruposCreditos2025 = [
  { id: "basica2025", nombre: "Formación básica", areas: ["creditos2025MCE", "creditos2025FC"] },
  { id: "tecnica2025", nombre: "Formación básico-tecnológica y técnica", areas: ["creditos2025FS", "creditos2025IS", "creditos2025GDI", "creditos2025CA", "creditos2025AI"] },
  { id: "complementaria2025", nombre: "Formación complementaria", areas: ["creditos2025II", "creditos2025IYS"] },
];

const RequisitosCreditos2025 = {
  [TituloAvance.INGENIERIA]: {
    total: 450,
    basica2025: 120, tecnica2025: 180, complementaria2025: 20,
    creditos2025MCE: 50, creditos2025FC: 70,
    creditos2025FS: 30, creditos2025IS: 20, creditos2025GDI: 10, creditos2025CA: 20, creditos2025AI: 40,
    creditos2025II: 0, creditos2025IYS: 0,
  },
  [TituloAvance.ANALISTA]: {
    total: 270,
    creditos2025MCE: 20, creditos2025FC: 40,
    creditos2025FS: 20, creditos2025IS: 10, creditos2025GDI: 10, creditos2025AI: 15,
  },
};

const claseResaltarBotonEnNav = "activo";
const colorAprobada = "var(--color-aprobada)";
const colorExonerada = "var(--color-exonerada)";
const colorHabilitada = "var(--color-habilitada)";
const colorDeshabilitada = "var(--color-deshabilitada)";
const colorBotonNeutro = "var(--color-boton-neutro)";

const idSecciones = "secciones";
const idPopUp = "popup-container";
const idTextInPopup = "popup-materia-contenido";
const idCheckbox = "input-ham";
const idNavbar = "navbar";
const idButtonCloseInPopup = "cerrar-popup";
const idTitulo = "titulo-principal-texto";
const idHamContainer = "titulo-principal-checkbox-container";
const idHam = "img-ham";
const idPopupMateria = "popup-materia";
const idPopupRespuestas = "popup-respuestas"
const idPopupListaMaterias = "popup-lista-materias";
const idPopupAjustarCreditos = "popup-ajustar-creditos";
const idPopupImportarDatos = "popup-importar-datos";
const idPopupCuentaFirebase = "popup-cuenta-firebase";
const idPopupReset = "popup-reset";
const idVistaPlanificacion = "vista-planificacion";
const idVistaAvance = "vista-avance";
const idSeccionAvisoAvance = "seccion-aviso-avance";
const idSeccionInformacion = "seccion-informacion";
const idSeccionConfiguracion = "seccion-configuracion";
const idSeccionFiltros = "seccion-filtros";
const idBotonMaterias = "materias";
const idBotonPlanificacion = "planificacion";
const idBotonAvance = "avance";
const idConfigMatematicaInicial = "config-matematica-inicial";
const idConfigPlan2025 = "config-plan-2025";
const idConfigOpcionales = "config-opcionales";
const idConfigTituloAvance = "config-titulo-avance";
const idConfigAvanceFaltantes = "config-avance-faltantes";
const idInputBuscarMateria = "input-buscar-materia";
const idSelectFiltrarSemestre = "select-filtrar-semestre";
const idSelectFiltrarArea = "select-filtrar-area";
const idToggleTituloAvance = "toggle-titulo-avance";
const idToggleAvanceFaltantes = "mi-toggle-avance-faltantes";
const idToggleModoOscuro = "mi-toggle-modo-oscuro";
const idTextareaImportarDatos = "textarea-importar-datos";
const idFirebaseEstado = "firebase-estado";
const idFirebaseEmail = "firebase-email";
const idFirebasePassword = "firebase-password";
const idBotonFirebaseLogout = "boton-firebase-logout";
const idFirebaseAuthForm = "firebase-auth-form";
const idFirebaseDecisionDatos = "firebase-decision-datos";

const registros = [];
const creditosPorArea = new Map();
let historialAprobadas = new Set();
let historialExoneradas = new Set();
let planificacionSemestres = [];
let planificacionExoneradasBase = new Set();
let planificacionUsaEstadoActual = true;
let seleccionOpcionales = true;
let seleccionMenu = false;
let seleccionSemestre = Semestre.AMBOS;
let seleccionNavbar = idBotonMaterias;
let vistaPlanificacionActiva = false;
let vistaAvanceActiva = false;
let tituloAvanceSeleccionado = TituloAvance.INGENIERIA;
let avanceSoloFaltantes = false;
let avanceGruposPlegados = new Set();
let avancePlanificacionSeleccionada = AvancePlanificacion.ACTUAL;
let modoOscuro = false;
let valorBarra = BarraPopup.Previas;
let popUpActual = idPopupMateria;
let filtroTextoMateria = "";
let filtroAreaMateria = "";
let timeoutMensajeUsuario;
let firebaseInicializacionPromesa = null;
let firebaseAuth = null;
let firebaseDb = null;
let firebaseUsuario = null;
let firebaseApi = {};
let firebaseBaseAcademica = null;
let firebaseCola = Promise.resolve();
let firebaseGuardadoProgramado = null;
let importacionDatosEnCurso = false;
let progresoInicializado = false;
let leyendoOtraPestana = false;
let firebaseDatosRemotosPendientes = null;
let firebaseResolucionDatosPendiente = false;
let localStorageBloqueado = false;
let avisoLocalStorageMostrado = false;

let creditosBloque = Object.fromEntries(Object.keys(BloqueCreditos).map(area => [area, 0]));

class Materia {
  constructor(
    nombre,
    creditos,
    nombreCompleto,
    semestre,
    esLibre,
    area,
    informacion
  ) {
    this.nombre = nombre;
    this.creditos = creditos;
    this.nombreCurso = `${nombre}Curso`;
    this.estado = Estado.DESHABILITADA;
    this.nombreCompleto = nombreCompleto;
    this.prioridad = 0;
    this.semestre = semestre;
    this.esLibre = esLibre;
    this.area = area;
    this.peso = 0;
    this.informacion = informacion;
  }

  get reglaHabilitacion() {
    if (this.nombre === "CDIV" && Materias.includes(MI)) return materiaAprobada(MI);
    return this.previas2025 && plan2025Seleccionado() ? this.previas2025.curso : this.reglaCursoBase;
  }

  get reglaExamen() {
    if (this.nombre === "CDIV" && Materias.includes(MI)) return materiaExonerada(MI);
    return this.previas2025 && plan2025Seleccionado() ? this.previas2025.examen : this.reglaExamenBase;
  }
}

const todas = (...reglas) => ({ tipo: "todas", reglas });
const alguna = (...reglas) => ({ tipo: "alguna", reglas });
const negar = (regla) => ({ tipo: "negar", regla });

function materiaAprobada(materia) {
  if (!materia.admiteCursoGanado) return materiaExonerada(materia);
  return {
    tipo: "predicado",
    id: `aprobada:${materia.nombre}`,
    verificar: () => historialAprobadas.has(materia.nombre),
    mensajeFalta: `Aprobar el curso de ${materia.nombreCompleto}`,
  };
}

const materiaExonerada = (materia) => ({
  tipo: "predicado",
  id: `exonerada:${materia.nombre}`,
  verificar: () => historialExoneradas.has(materia.nombre),
  mensajeFalta: `Exonerar ${materia.nombreCompleto}`,
});

const creditosMinimos = (bloque, cantidad) => ({
  tipo: "predicado",
  id: `creditos:${bloque}>=${cantidad}`,
  verificar: () => creditosBloque[bloque] >= cantidad,
  mensajeFalta: `Tener al menos ${cantidad} créditos en ${TraduccionBloqueCreditos[bloque]}.`,
});

function evaluarRegla(regla) {
  if (!regla) return { cumple: true, faltantes: [] };
  if (regla.tipo === "predicado") {
    const cumple = regla.verificar();
    return { cumple, faltantes: cumple ? [] : [regla.mensajeFalta] };
  }
  if (regla.tipo === "todas") {
    const resultados = regla.reglas.map(evaluarRegla);
    return {
      cumple: resultados.every((r) => r.cumple),
      faltantes: resultados.flatMap((r) => r.faltantes),
    };
  }
  if (regla.tipo === "alguna") {
    const resultados = regla.reglas.map(evaluarRegla);
    const cumple = resultados.some((r) => r.cumple);
    if (cumple) return { cumple: true, faltantes: [] };
    const mejorOpcion = resultados.reduce((a, b) =>
      a.faltantes.length <= b.faltantes.length ? a : b
    );
    return { cumple: false, faltantes: mejorOpcion.faltantes };
  }
  if (regla.tipo === "negar") {
    const resultadoInterno = evaluarRegla(regla.regla);
    return {
      cumple: !resultadoInterno.cumple,
      faltantes: !resultadoInterno.cumple ? [] : ["No se cumple la condición negada"],
    };
  }
}

let Materias = [];
let IC;
let MD1;
let FC;
let P1;
let PI;
let MI;
let TRE;
let AGI;
let Pasan;
let PG;

const materiasPorNombre = new Map();
const nombresMateriasExcluidasInicialmente = new Set(["IC", "MI"]);

function reglaDesdeJson(regla) {
  if (regla == null) return regla;
  if (regla.tipo === "materiaAprobada") {
    return materiaAprobada(materiasPorNombre.get(regla.materia));
  }
  if (regla.tipo === "materiaExonerada") {
    return materiaExonerada(materiasPorNombre.get(regla.materia));
  }
  if (regla.tipo === "creditosMinimos") {
    return creditosMinimos(BloqueCreditos[regla.area], regla.cantidad);
  }
  if (regla.tipo === "creditosMenoresQue") {
    return {
      tipo: "predicado",
      id: `creditos:${regla.area}<${regla.cantidad}`,
      verificar: () => creditosBloque[regla.area] < regla.cantidad,
      mensajeFalta: `Tener menos de ${regla.cantidad} créditos en la carrera al empezar el curso.`,
    };
  }
  if (regla.tipo === "todas") {
    return todas(...regla.reglas.map(reglaDesdeJson));
  }
  if (regla.tipo === "alguna") {
    return alguna(...regla.reglas.map(reglaDesdeJson));
  }
  if (regla.tipo === "negar") {
    return negar(reglaDesdeJson(regla.regla));
  }
  return null;
}

function actualizarMateriaDesdeJson(materia, datos) {
  const creditosPorArea = datos.creditosPorArea ?? [];
  materia.nombreCompleto = datos.nombreCompleto;
  materia.aliasBusqueda = datos.aliasBusqueda ?? "";
  materia.creditos = datos.creditos;
  materia.semestre = datos.semestre;
  materia.obligatoriaIngenieria1997 = datos.obligatoriaIngenieria1997;
  materia.obligatoriaAnalista1997 = datos.obligatoriaAnalista1997;
  materia.obligatoriaIngenieria2025 = datos.obligatoriaIngenieria2025;
  materia.obligatoriaAnalista2025 = datos.obligatoriaAnalista2025 === true;
  materia.dictadoPrevisto = datos.dictadoPrevisto === true;
  materia.esLibre = datos.esLibre;
  materia.evaluacion = modalidadesEvaluacion[datos.evaluacion ?? "cursoYExamen"];
  materia.admiteCursoGanado = materia.evaluacion.semestre.includes(CURSO) || datos.admiteCursoGanadoAnterior === true;
  materia.dejoDeDictarse = datos.dejoDeDictarse === true;
  materia.informacion = datos.informacion ?? [];
  materia.creditosPorArea = creditosPorArea;
  materia.creditosPorArea2025 = datos.creditosPorArea2025 ?? [];
  materia.creditos2025 = materia.creditosPorArea2025.length
    ? materia.creditosPorArea2025.reduce((suma, aporte) => suma + aporte.creditos, 0)
    : datos.creditos2025 ?? null;
  materia.area = creditosPorArea[0]?.area;
}

function actualizarPreviasDesdeJson(materia, datos) {
  materia.reglaCursoBase = reglaDesdeJson(datos.reglaHabilitacion);
  materia.reglaExamenBase = reglaDesdeJson(datos.reglaExamen);
  materia.previas2025 = datos.previas2025 ? {
    curso: reglaDesdeJson(datos.previas2025.curso),
    examen: reglaDesdeJson(datos.previas2025.examen),
  } : null;
  materia.previasPublicadas2025 = datos.previasPublicadas2025 === true;
  materia.reglaParaIniciarCurso = reglaDesdeJson(datos.reglaParaIniciarCurso);
}

function guardarMateriasNecesarias() {
  IC = materiasPorNombre.get("IC");
  MD1 = materiasPorNombre.get("MD1");
  FC = materiasPorNombre.get("FC");
  P1 = materiasPorNombre.get("P1");
  PI = materiasPorNombre.get("PI");
  MI = materiasPorNombre.get("MI");
  TRE = materiasPorNombre.get("TRE");
  AGI = materiasPorNombre.get("AGI");
  Pasan = materiasPorNombre.get("Pasan");
  PG = materiasPorNombre.get("PG");
}

async function cargarMateriasDesdeJson() {
  const response = await fetch("./materias.json?v=22");
  const materiasJson = await response.json();
  materiasPorNombre.clear();
  materiasJson.forEach((datos) => {
    const area = datos.creditosPorArea?.[0]?.area;
    const materia = new Materia(
      datos.id,
      datos.creditos,
      datos.nombreCompleto,
      datos.semestre,
      datos.esLibre,
      area,
      datos.informacion ?? []
    );
    actualizarMateriaDesdeJson(materia, datos);
    materiasPorNombre.set(datos.id, materia);
  });
  materiasJson.forEach((datos) => {
    actualizarPreviasDesdeJson(materiasPorNombre.get(datos.id), datos);
  });
  guardarMateriasNecesarias();
  Materias = materiasJson.map((datos) => materiasPorNombre.get(datos.id)).filter((materia) => !nombresMateriasExcluidasInicialmente.has(materia.nombre));
}

function displayNone(elemento){
  document.getElementById(elemento).style.display = "none";
}

function displayFlex(elemento){
  document.getElementById(elemento).style.display = "flex";
}

function openPopup(proximoPopup) {
  displayNone(popUpActual);
  popUpActual = proximoPopup;
  displayFlex(proximoPopup);
  closeNavIfMobile();
  displayFlex(idPopUp);
  document.getElementById(idButtonCloseInPopup).focus();
}

function closePopup() {
  displayNone(idPopUp);
}

function activarBarraPopup(nombreMateria, valor) {
  displayFlex("popup-materia-barra-superior");
  document.getElementById(valorBarra).classList.remove("activo");
  valorBarra = valor;
  document.getElementById(valor).classList.add("activo");
  document.getElementById(BarraPopup.Previas).onclick = () => { popUpGeneral(nombreMateria,"previas") };
  document.getElementById(BarraPopup.PreviaDe).onclick = () => { popUpGeneral(nombreMateria,"previaDe") };
  document.getElementById(BarraPopup.Informacion).onclick = () => { popUpGeneral(nombreMateria,"informacion") };
}

function popUpGeneral(nombreMateria, valor) {
  const containerPrincipal = document.createElement("div");
  activarBarraPopup(nombreMateria, valor);
  const contenidoInferior = document.createElement("div");
  switch (valor) {
    case BarraPopup.Previas:
      contenidoInferior.append(indicarPrevias(nombreMateria));
      break;
    case BarraPopup.PreviaDe:
      contenidoInferior.append(mostrarDeQueEsPrevia(nombreMateria));
      break;
    case BarraPopup.Informacion:
      contenidoInferior.append(indicarInformacion(nombreMateria));
      break;
  }
  containerPrincipal.append(contenidoInferior);
  document.getElementById(idTextInPopup).innerHTML = "";
  document.getElementById(idTextInPopup).append(containerPrincipal);
  openPopup(idPopupMateria);
}

function isMobileDevice(){
  return !window.matchMedia("(min-width: 676px)").matches;
}

function isNavbarOpen() {
  return document.getElementById(idCheckbox).checked;
}

function closeNavIfMobile(){
  if (isMobileDevice()&&isNavbarOpen()) {
    document.getElementById(idCheckbox).click();
  }
}

function aplicarModoOscuro() {
  document.body.classList.toggle("modo-oscuro", modoOscuro);
  const toggle = document.getElementById(idToggleModoOscuro);
  if (toggle) {
    toggle.checked = modoOscuro;
  }
}

function toggleModoOscuro() {
  const toggle = document.getElementById(idToggleModoOscuro);
  modoOscuro = toggle ? toggle.checked : !modoOscuro;
  aplicarModoOscuro();
  guardarLocalStorage(LocalStorageNombres.modoOscuro, JSON.stringify(modoOscuro));
}

window.onclick = function (event) {
  var modal = document.getElementById(idPopUp);
  if (event.target == modal) {
    closePopup();
  }
};

function toggleMI() {
  if (Materias.includes(MI)) {
    Materias = Materias.filter(materia => materia !== MI)
    historialAprobadas.delete(MI.nombre);
    historialExoneradas.delete(MI.nombre);
  } else {
    Materias.push(MI)
  }
  rehacerPaginaSinEstado();
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
  guardarLocalStorage(MI.nombre, Materias.includes(MI));
  reconstruirEstadoPagina();
  actualizarPlanificacionTrasCambioConfiguracion();
}

function togglePlan() {
  if (Materias.includes(IC)) {
    Materias = Materias.filter(materia => materia !== IC)
    historialAprobadas.delete(IC.nombre);
    historialExoneradas.delete(IC.nombre);
    Materias.push(MD1)
  } else {
    Materias = Materias.filter(materia => materia !== MD1)
    historialAprobadas.delete(MD1.nombre);
    historialExoneradas.delete(MD1.nombre);
    Materias.push(IC);
  }
  rehacerPaginaSinEstado();
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
  guardarLocalStorage(FC.nombre, Materias.includes(IC));
  reconstruirEstadoPagina();
  actualizarPlanificacionTrasCambioConfiguracion();
}

function toggleOpcionales() {
  seleccionOpcionales = document.getElementById("mi-toggle-opcionales").checked;
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
  guardarLocalStorage(LocalStorageNombres.seleccionOpcionales, JSON.stringify(seleccionOpcionales));
}

function encontrarMateriaPorNombre(nombre) {
  return Materias.find((materia) => materia.nombre == nombre);
}

function obtenerNombreMateriaEquivalente(nombreMateria) {
  return MateriaEquivalentePorNombre[nombreMateria] ?? null;
}

function tieneCreditosDeAlternativaCurricular(nombre, exoneradas) {
  return exoneradas.has(AlternativaCurricularPorNombre[nombre]);
}

function toggleMateria(nombre) {
  const materiaActual = encontrarMateriaPorNombre(nombre);
  switch (materiaActual.estado) {
    case Estado.DESHABILITADA:
      popUpGeneral(nombre, "previas");
      return;
    case Estado.HABILITADA:
    case Estado.APROBADA:
      historialAprobadas.add(nombre);
      if (materiaActual.estado === Estado.HABILITADA && materiaActual.admiteCursoGanado) break;
      const nombreEquivalente = obtenerNombreMateriaEquivalente(materiaActual.nombre);
      if (nombreEquivalente) {
        historialAprobadas.delete(nombreEquivalente);
        historialExoneradas.delete(nombreEquivalente);
      }
      historialExoneradas.add(materiaActual.nombre);
      break;
    case Estado.EXONERADA:
      historialAprobadas.delete(materiaActual.nombre);
      historialExoneradas.delete(materiaActual.nombre);
      break;
    default:
      break;
  }
  reconstruirEstadoPagina();
  actualizarPlanificacionTrasCambioConfiguracion();
}

function obtenerIdNavbarValido(idBoton) {
  if (Object.values(Semestre).includes(idBoton)) return idBotonMaterias;
  const idsValidos = [idBotonMaterias, idBotonPlanificacion, idBotonAvance];
  return idsValidos.includes(idBoton) ? idBoton : idBotonMaterias;
}

function obtenerIdSemestreValido(idBoton) {
  return Object.values(Semestre).includes(idBoton) ? idBoton : Semestre.AMBOS;
}

function cambiarClaseActivaEnNav(idBoton) {
  const idBotonValido = obtenerIdNavbarValido(idBoton);
  document.getElementById(seleccionNavbar)?.classList.remove(claseResaltarBotonEnNav);
  seleccionNavbar = idBotonValido;
  document.getElementById(seleccionNavbar).classList.add(claseResaltarBotonEnNav);
}

function mostrarItemConfiguracion(id, mostrar) {
  const item = document.getElementById(id);
  if (item) {
    item.style.display = mostrar ? "flex" : "none";
  }
}

function configurarTogglesConfiguracion({ planificacionActiva = false, avanceActiva = false } = {}) {
  mostrarItemConfiguracion(idConfigMatematicaInicial, !avanceActiva);
  mostrarItemConfiguracion(idConfigPlan2025, true);
  mostrarItemConfiguracion(idConfigOpcionales, !avanceActiva && !planificacionActiva);
  mostrarItemConfiguracion(idConfigTituloAvance, true);
  mostrarItemConfiguracion(idConfigAvanceFaltantes, avanceActiva);
}

function mostrarVistaPlanificacion(activar) {
  vistaPlanificacionActiva = activar;
  if (activar) vistaAvanceActiva = false;
  const vistaPlanificacion = document.getElementById(idVistaPlanificacion);
  const vistaAvance = document.getElementById(idVistaAvance);
  const seccionesVisiblesEnPlanificacion = new Set([idVistaPlanificacion, idSeccionInformacion, idSeccionConfiguracion]);
  vistaPlanificacion.style.display = activar ? "flex" : "none";
  if (vistaAvance) vistaAvance.style.display = "none";
  configurarTogglesConfiguracion({ planificacionActiva: activar });
  document.querySelectorAll(`#${idSecciones} > .container-seccion, #${idSecciones} > .container-seccion-estatico`).forEach((seccion) => {
    if (seccionesVisiblesEnPlanificacion.has(seccion.id)) {
      seccion.style.display = activar ? "flex" : "";
    } else {
      seccion.style.display = activar ? "none" : "";
    }
  });
  if (!activar) {
    mostrarSeccionesQueCorrespondan();
  }
}

function mostrarVistaAvance(activar) {
  vistaAvanceActiva = activar;
  if (activar) vistaPlanificacionActiva = false;
  const vistaAvance = document.getElementById(idVistaAvance);
  const vistaPlanificacion = document.getElementById(idVistaPlanificacion);
  const seccionAvisoAvance = document.getElementById(idSeccionAvisoAvance);
  const seccionesVisiblesEnAvance = new Set([idSeccionAvisoAvance, idVistaAvance, idSeccionConfiguracion]);
  vistaAvance.style.display = activar ? "flex" : "none";
  if (seccionAvisoAvance) seccionAvisoAvance.style.display = activar ? "flex" : "none";
  if (vistaPlanificacion) vistaPlanificacion.style.display = "none";
  configurarTogglesConfiguracion({ avanceActiva: activar });
  document.querySelectorAll(`#${idSecciones} > .container-seccion, #${idSecciones} > .container-seccion-estatico`).forEach((seccion) => {
    if (!seccionesVisiblesEnAvance.has(seccion.id)) {
      seccion.style.display = activar ? "none" : "";
    }
  });
  if (!activar) {
    mostrarSeccionesQueCorrespondan();
  }
}

function seleccionarSemestre(idSemestre) {
  seleccionSemestre = obtenerIdSemestreValido(idSemestre);
  const selectSemestre = document.getElementById(idSelectFiltrarSemestre);
  if (selectSemestre) {
    selectSemestre.value = seleccionSemestre;
  }
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
  guardarLocalStorage(LocalStorageNombres.semestre, seleccionSemestre);
}

function actualizarFiltroSemestre() {
  seleccionarSemestre(document.getElementById(idSelectFiltrarSemestre).value);
}

function verMaterias() {
  cambiarClaseActivaEnNav(idBotonMaterias);
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarVistaPlanificacion(false);
  mostrarVistaAvance(false);
  guardarLocalStorage(LocalStorageNombres.vistaSeleccionada, idBotonMaterias);
  closeNavIfMobile();
}

function normalizarTexto(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function materiaCumpleFiltroTexto(materia) {
  if (!filtroTextoMateria) return true;
  const textoMateria = normalizarTexto(`${materia.nombre} ${materia.nombreCompleto} ${materia.aliasBusqueda}`);
  return textoMateria.includes(filtroTextoMateria);
}

function materiaCumpleFiltroArea(materia) {
  return !filtroAreaMateria || materiaAportaEnArea(materia, filtroAreaMateria);
}

function actualizarFiltroMaterias() {
  filtroTextoMateria = normalizarTexto(document.getElementById(idInputBuscarMateria).value.trim());
  filtroAreaMateria = document.getElementById(idSelectFiltrarArea).value;
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
}

function cargarOpcionesFiltroAreas() {
  const select = document.getElementById(idSelectFiltrarArea);
  select.innerHTML = "";
  const opcionTodas = document.createElement("option");
  opcionTodas.value = "";
  opcionTodas.textContent = "Todas";
  select.appendChild(opcionTodas);
  const areas = areasDelPlanSeleccionado();
  Object.keys(areas).forEach((area) => {
    const option = document.createElement("option");
    option.value = area;
    option.textContent = TraduccionBloqueCreditos[area] ?? area;
    select.appendChild(option);
  });
  if (!Object.hasOwn(areas, filtroAreaMateria)) filtroAreaMateria = "";
  select.value = filtroAreaMateria;
}

function isMateriaValid(materia) {
  let semestreLibre = (seleccionSemestre==Semestre.LIBRE && materia.esLibre);
  let semestreAmbos = (seleccionSemestre==Semestre.AMBOS);
  let semestrePrimero = (seleccionSemestre==Semestre.PRIMERO && (materia.semestre==Semestre.PRIMERO || materia.semestre==Semestre.AMBOS))
  let semestreSegundo = (seleccionSemestre==Semestre.SEGUNDO && (materia.semestre==Semestre.SEGUNDO || materia.semestre==Semestre.AMBOS))
  let opcionales = (seleccionOpcionales || !materiaEsOpcional(materia));
  return (semestreLibre || semestreAmbos || semestrePrimero || semestreSegundo) && opcionales && materiaCumpleFiltroTexto(materia) && materiaCumpleFiltroArea(materia);
}

function evaluarMostrarMateria(materia) {
  isMateriaValid(materia) ? displayFlex(materia.nombre) : displayNone(materia.nombre);
}

function mostrarBotonesDeMateriasQueCorresponda() {
  Materias.forEach( (materia) => { evaluarMostrarMateria(materia) });
}

function toggleMenu() {
  isNavbarOpen() ? displayFlex(idNavbar) : displayNone(idNavbar);
  document.getElementById(idHam).classList.toggle("abierto");
  seleccionMenu = !seleccionMenu;
}

function resetCreditos() {
  for (const area of Object.keys(creditosBloque)) creditosBloque[area] = 0;
}

function establecerEstadoBotonMateria(materia){
  const boton = document.getElementById(materia.nombre);
  const { cumple } = evaluarRegla(materia.reglaHabilitacion);
  const sinCurso = !historialAprobadas.has(materia.nombre);
  if (!cumple || (sinCurso && (materia.dictadoPrevisto || !evaluarRegla(materia.reglaParaIniciarCurso).cumple)) || tieneCreditosDeAlternativaCurricular(materia.nombre, historialExoneradas)) {
    materia.estado = Estado.DESHABILITADA;
    boton.style.background = colorDeshabilitada;
    boton.setAttribute("aria-description", "Materia no habilitada.");
    return;
  }
  if (historialExoneradas.has(materia.nombre)) {
    materia.estado = Estado.EXONERADA;
    boton.style.background = colorExonerada;
    boton.setAttribute("aria-description", "Materia exonerada.");
    return;
  }
  if (historialAprobadas.has(materia.nombre)) {
    materia.estado = Estado.APROBADA;
    boton.style.background = colorAprobada;
    boton.setAttribute("aria-description", "Curso aprobado, sin créditos.");
    return;
  }
  materia.estado = Estado.HABILITADA;
  boton.style.background = colorHabilitada;
  boton.setAttribute("aria-description", "Materia habilitada.");
}

function actualizarCreditosTitulo() {
  const etiqueta = contarMateriasSinCreditosPublicados(historialExoneradas) ? "Créditos confirmados" : "Créditos";
  document.getElementById(idTitulo).textContent = `Materias | ${etiqueta}: ${creditosBloque.Total}`;
}

function mostrarErrorLocalStorage(error) {
  localStorageBloqueado = true;
  console.error("No se pudo acceder a localStorage", error);
  if (avisoLocalStorageMostrado) return;
  avisoLocalStorageMostrado = true;
  mostrarMensajeUsuario("Tu navegador está bloqueando el almacenamiento local. Permití datos del sitio o abrí la página en otro navegador.");
}

function crearErrorLocalStorageBloqueado() {
  const error = new Error("El navegador está bloqueando el almacenamiento local. No se puede guardar el estado local en Firebase.");
  error.code = "localStorage/bloqueado";
  return error;
}

function leerLocalStorage(clave) {
  try {
    return window.localStorage.getItem(clave);
  } catch (error) {
    mostrarErrorLocalStorage(error);
    return null;
  }
}

function guardarLocalStorage(clave, valor) {
  if (leyendoOtraPestana) return true;
  try {
    window.localStorage.setItem(clave, String(valor));
    return true;
  } catch (error) {
    mostrarErrorLocalStorage(error);
    return false;
  }
}

function eliminarLocalStorage(clave) {
  try {
    window.localStorage.removeItem(clave);
    return true;
  } catch (error) {
    mostrarErrorLocalStorage(error);
    return false;
  }
}

function leerJsonLocalStorage(nombre, valorPorDefecto) {
  const guardado = leerLocalStorage(nombre);
  if (!guardado) return valorPorDefecto;
  try {
    return JSON.parse(guardado);
  } catch (error) {
    return valorPorDefecto;
  }
}

function obtenerClavesLocalStorageRelevantes() {
  return [
    ...Object.values(LocalStorageNombres),
    "registros",
    "creditosPorArea",
    MI?.nombre ?? "MI",
    FC?.nombre ?? "FC",
  ];
}

function crearBackupLocalStorage() {
  const datos = {};
  obtenerClavesLocalStorageRelevantes().forEach((clave) => {
    const valor = leerLocalStorage(clave);
    if (valor !== null) {
      datos[clave] = valor;
    }
  });
  return {
    aplicacion: "materias-app",
    version: 1,
    exportadoEn: new Date().toISOString(),
    datos,
  };
}

function copiarTextoAlClipboard(texto) {
  const copiarConTextarea = () => {
    const textarea = document.createElement("textarea");
    textarea.value = texto;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.append(textarea);
    textarea.select();
    const copiado = document.execCommand("copy");
    textarea.remove();
    return copiado ? Promise.resolve() : Promise.reject(new Error("No se pudo copiar."));
  };

  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(texto).catch(copiarConTextarea);
  }

  return copiarConTextarea();
}

function mostrarMensajeUsuario(texto) {
  let mensaje = document.getElementById("mensaje-usuario");
  if (!mensaje) {
    mensaje = document.createElement("div");
    mensaje.id = "mensaje-usuario";
    mensaje.classList.add("mensaje-usuario");
    mensaje.setAttribute("role", "status");
    mensaje.setAttribute("aria-live", "polite");
    document.body.append(mensaje);
  }

  mensaje.textContent = texto;
  mensaje.classList.add("visible");
  clearTimeout(timeoutMensajeUsuario);
  timeoutMensajeUsuario = setTimeout(() => {
    mensaje.classList.remove("visible");
  }, 3000);
}

function firebaseConfigEsValida() {
  const config = window.firebaseConfig;
  return Boolean(
    config &&
    typeof config === "object" &&
    config.apiKey &&
    config.authDomain &&
    config.projectId &&
    !config.apiKey.includes("TU_")
  );
}

function actualizarVistaCuentaFirebase(textoEstado = "", esError = false) {
  const estado = document.getElementById(idFirebaseEstado);
  const form = document.getElementById(idFirebaseAuthForm);
  const botonLogout = document.getElementById(idBotonFirebaseLogout);
  const decisionDatos = document.getElementById(idFirebaseDecisionDatos);

  if (!estado || !form || !botonLogout) return;

  estado.classList.toggle("error", esError);
  if (decisionDatos) {
    decisionDatos.style.display = firebaseResolucionDatosPendiente ? "flex" : "none";
  }

  if (!firebaseConfigEsValida()) {
    estado.textContent = "Firebase no configurado. Completá firebase-config.js para habilitar cuentas.";
    estado.classList.add("error");
    form.style.display = "none";
    botonLogout.style.display = "none";
    if (decisionDatos) decisionDatos.style.display = "none";
    return;
  }

  if (firebaseUsuario) {
    estado.textContent = textoEstado || (firebaseResolucionDatosPendiente
      ? describirConflictoFirebase()
      : `Sesión iniciada como ${firebaseUsuario.email}.`);
    form.style.display = "none";
    botonLogout.style.display = "block";
    return;
  }

  estado.textContent = textoEstado || "Ingresá con tu email para sincronizar el avance entre dispositivos.";
  form.style.display = "flex";
  botonLogout.style.display = "none";
}

function normalizarDatosStorage(datos) {
  const datosNormalizados = {};
  obtenerClavesLocalStorageRelevantes().forEach((clave) => {
    if (!Object.prototype.hasOwnProperty.call(datos, clave)) {
      datosNormalizados[clave] = null;
      return;
    }

    const valor = datos[clave];
    datosNormalizados[clave] = valor === null || typeof valor === "string"
      ? valor
      : JSON.stringify(valor);
  });
  return datosNormalizados;
}

function datosStorageSonIguales(datosA, datosB) {
  return JSON.stringify(normalizarDatosStorage(datosA)) === JSON.stringify(normalizarDatosStorage(datosB));
}

// Firebase guarda la trayectoria académica. Los respaldos JSON conservan también la interfaz.
function obtenerDatosAcademicos(datos) {
  const aprobadas = new Set(obtenerCampoJsonImportado(datos, "materiasAprobadas", []));
  const exoneradas = new Set(obtenerCampoJsonImportado(datos, "materiasExoneradas", []));
  normalizarCursosGanadosAnteriores(aprobadas, exoneradas);
  const listaOrdenada = (materias) => JSON.stringify([...materias].sort());
  const periodos = obtenerCampoJsonImportado(datos, "planificacionSemestres", []).map(periodo => ({
    semestre: periodo.semestre,
    nombrePersonalizado: normalizarNombrePeriodoPlanificado(periodo.nombrePersonalizado),
    materias: periodo.materias.map(materia => ({
      nombre: obtenerNombreMateriaPlanificada(materia),
      resultado: obtenerResultadoMateriaPlanificada(materia, periodo.semestre),
    })),
  }));
  const ajustes = obtenerCampoJsonImportado(datos, "registros", []).map(({ area, creditos }) => ({ area, creditos }));
  const sumas = new Map();
  ajustes.forEach(({ area, creditos }) => sumas.set(area, (sumas.get(area) ?? 0) + creditos));
  return {
    materiasAprobadas: listaOrdenada(aprobadas),
    materiasExoneradas: listaOrdenada(exoneradas),
    planificacionSemestres: JSON.stringify(periodos),
    planificacionUsaEstadoActual: JSON.stringify(obtenerCampoJsonImportado(datos, "planificacionUsaEstadoActual", true)),
    planificacionExoneradasBase: listaOrdenada(obtenerCampoJsonImportado(datos, "planificacionExoneradasBase", [])),
    MI: String(obtenerCampoBooleanoTextoImportado(datos, "MI")),
    FC: String(obtenerCampoBooleanoTextoImportado(datos, "FC")),
    registros: JSON.stringify(ajustes),
    creditosPorArea: JSON.stringify([...sumas]),
  };
}

function combinarConPreferenciasLocales(academicos, locales) {
  const datos = { ...locales, ...academicos };
  const periodosLocales = obtenerCampoJsonImportado(locales, "planificacionSemestres", []);
  const periodos = JSON.parse(academicos.planificacionSemestres);
  periodos.forEach((periodo, indice) => {
    const anterior = periodosLocales[indice];
    if (anterior?.semestre !== periodo.semestre) return;
    for (const clave of ["abierto", "elegirMateriasAbierto", "mostrarOpcionales", "mostrarMateriasNoDictadas"]) {
      if (typeof anterior[clave] === "boolean") periodo[clave] = anterior[clave];
    }
  });
  datos.planificacionSemestres = JSON.stringify(periodos);
  const indice = obtenerIndiceAvancePlanificacion(datos.avancePlanificacion);
  if (indice !== null && indice >= periodos.length) datos.avancePlanificacion = AvancePlanificacion.ACTUAL;
  return datos;
}

function accionSincronizacion(base, local, remoto) {
  if (remoto === null) return "subir";
  if (local === remoto) return "igual";
  // En el primer ingreso, un dispositivo sin progreso puede adoptar la otra copia.
  const referencia = base ?? JSON.stringify(obtenerDatosAcademicos({}));
  if (local === referencia) return "bajar";
  if (remoto === referencia) return "subir";
  return "elegir";
}

function describirConflictoFirebase() {
  const locales = obtenerDatosAcademicos(crearBackupLocalStorage().datos);
  const grupos = [
    ["los cursos aprobados y las materias exoneradas", ["materiasAprobadas", "materiasExoneradas"]],
    ["la planificación", ["planificacionSemestres", "planificacionExoneradasBase", "planificacionUsaEstadoActual"]],
    ["los ajustes de créditos", ["registros"]],
    ["la configuración del plan de estudios", ["FC", "MI"]],
  ];
  const diferencias = grupos.filter(([, claves]) => claves.some(clave => locales[clave] !== firebaseDatosRemotosPendientes[clave]));
  const detalle = diferencias.map(([nombre]) => nombre).join(", ");
  return detalle
    ? `Tu dispositivo y tu cuenta tienen diferencias en ${detalle}. Elegí la copia que querés conservar.`
    : "Elegí la copia que querés conservar.";
}

function mostrarDecisionDatosFirebase(datosRemotos) {
  firebaseDatosRemotosPendientes = datosRemotos;
  firebaseResolucionDatosPendiente = true;
  actualizarVistaCuentaFirebase();
  openPopup(idPopupCuentaFirebase);
}

function obtenerMensajeErrorFirebase(error, accion) {
  const mensajes = {
    "auth/email-already-in-use": "Ese email ya tiene una cuenta. Probá ingresar en vez de crearla.",
    "auth/invalid-credential": "Email o contraseña incorrectos.",
    "auth/invalid-email": "El email ingresado no es válido.",
    "auth/missing-password": "Ingresá la contraseña.",
    "auth/network-request-failed": "No se pudo conectar con Firebase. Revisá tu conexión.",
    "auth/operation-not-allowed": "El ingreso con email y contraseña no está habilitado en Firebase.",
    "auth/too-many-requests": "Demasiados intentos. Esperá un momento y probá de nuevo.",
    "auth/user-disabled": "Esta cuenta está deshabilitada.",
    "auth/user-not-found": "No existe una cuenta con ese email.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/wrong-password": "La contraseña es incorrecta.",
  };

  return mensajes[error?.code] ?? `No se pudo ${accion}.`;
}

function obtenerDetalleError(error) {
  if (!error) return "Sin detalle.";
  const partes = [];
  if (error.code) partes.push(`Código: ${error.code}`);
  if (error.name) partes.push(`Nombre: ${error.name}`);
  if (error.message) partes.push(`Mensaje: ${error.message}`);
  return partes.length ? partes.join(" | ") : String(error);
}

function obtenerMensajeErrorConDetalle(mensaje, error) {
  return `${mensaje} ${obtenerDetalleError(error)}`;
}

async function inicializarFirebase() {
  if (!firebaseConfigEsValida()) {
    actualizarVistaCuentaFirebase();
    return false;
  }

  if (firebaseInicializacionPromesa) {
    return firebaseInicializacionPromesa;
  }

  firebaseInicializacionPromesa = Promise.all([
    import(`https://www.gstatic.com/firebasejs/${FirebaseConfig.versionCdn}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${FirebaseConfig.versionCdn}/firebase-auth.js`),
    import(`https://www.gstatic.com/firebasejs/${FirebaseConfig.versionCdn}/firebase-firestore.js`),
  ]).then(([appModule, authModule, firestoreModule]) => {
    const app = appModule.initializeApp(window.firebaseConfig);
    firebaseAuth = authModule.getAuth(app);
    firebaseDb = firestoreModule.getFirestore(app);
    firebaseApi = {
      createUserWithEmailAndPassword: authModule.createUserWithEmailAndPassword,
      doc: firestoreModule.doc,
      runTransaction: firestoreModule.runTransaction,
      onAuthStateChanged: authModule.onAuthStateChanged,
      sendPasswordResetEmail: authModule.sendPasswordResetEmail,
      serverTimestamp: firestoreModule.serverTimestamp,
      signInWithEmailAndPassword: authModule.signInWithEmailAndPassword,
      signOut: authModule.signOut,
    };
    firebaseApi.onAuthStateChanged(firebaseAuth, manejarCambioSesionFirebase);
    actualizarVistaCuentaFirebase();
    return true;
  }).catch((error) => {
    firebaseInicializacionPromesa = null;
    console.error("No se pudo inicializar Firebase", error);
    actualizarVistaCuentaFirebase(obtenerMensajeErrorConDetalle("No se pudo inicializar Firebase.", error), true);
    return false;
  });

  return firebaseInicializacionPromesa;
}

function leerUltimaCopiaFirebase() {
  const copia = leerJsonLocalStorage("firebaseUltimaCopia", null);
  if (!copia) return null;
  try {
    // Una firma de una versión anterior puede incluir campos que ya no se sincronizan.
    return { ...copia, firma: JSON.stringify(obtenerDatosAcademicos(JSON.parse(copia.firma))) };
  } catch {
    return { uid: copia.uid, firma: null };
  }
}

async function manejarCambioSesionFirebase(usuario) {
  clearTimeout(firebaseGuardadoProgramado);
  firebaseUsuario = usuario;
  firebaseDatosRemotosPendientes = null;
  firebaseResolucionDatosPendiente = false;
  firebaseBaseAcademica = usuario ? leerUltimaCopiaFirebase() : null;
  actualizarVistaCuentaFirebase();
  if (usuario) await solicitarSincronizacionFirebase("consultar");
}

function abrirCuentaFirebase() {
  actualizarVistaCuentaFirebase();
  openPopup(idPopupCuentaFirebase);
  inicializarFirebase();
}

function obtenerEmailFirebase() {
  const email = document.getElementById(idFirebaseEmail).value.trim();

  if (!email) {
    actualizarVistaCuentaFirebase("Ingresá el email.", true);
    return "";
  }

  return email;
}

function obtenerCredencialesFirebase() {
  const email = obtenerEmailFirebase();
  const password = document.getElementById(idFirebasePassword).value;

  if (!email) return null;

  if (!password) {
    actualizarVistaCuentaFirebase("Ingresá la contraseña.", true);
    return null;
  }

  return { email, password };
}

function limpiarPasswordFirebase() {
  const inputPassword = document.getElementById(idFirebasePassword);
  if (inputPassword) {
    inputPassword.value = "";
  }
}

async function iniciarSesionFirebase(event) {
  event?.preventDefault();
  const inicializado = await inicializarFirebase();
  if (!inicializado) return;

  const credenciales = obtenerCredencialesFirebase();
  if (!credenciales) return;

  try {
    await firebaseApi.signInWithEmailAndPassword(firebaseAuth, credenciales.email, credenciales.password);
    limpiarPasswordFirebase();
  } catch (error) {
    console.error("No se pudo iniciar sesión", error);
    actualizarVistaCuentaFirebase(obtenerMensajeErrorFirebase(error, "iniciar sesión"), true);
  }
}

async function crearCuentaFirebase() {
  const inicializado = await inicializarFirebase();
  if (!inicializado) return;

  const credenciales = obtenerCredencialesFirebase();
  if (!credenciales) return;

  try {
    await firebaseApi.createUserWithEmailAndPassword(firebaseAuth, credenciales.email, credenciales.password);
    limpiarPasswordFirebase();
  } catch (error) {
    console.error("No se pudo crear la cuenta", error);
    actualizarVistaCuentaFirebase(obtenerMensajeErrorFirebase(error, "crear la cuenta"), true);
  }
}

async function enviarCambioContrasenaFirebase() {
  const inicializado = await inicializarFirebase();
  if (!inicializado) return;

  const email = obtenerEmailFirebase();
  if (!email) return;

  try {
    await firebaseApi.sendPasswordResetEmail(firebaseAuth, email);
    actualizarVistaCuentaFirebase("Te enviamos un email para cambiar la contraseña. Revisar la carpeta de spam.");
  } catch (error) {
    console.error("No se pudo enviar el email para cambiar la contraseña", error);
    actualizarVistaCuentaFirebase(obtenerMensajeErrorFirebase(error, "enviar el email para cambiar la contraseña"), true);
  }
}

async function cerrarSesionFirebase() {
  const inicializado = await inicializarFirebase();
  if (!inicializado || !firebaseAuth) return;

  try {
    // Confirma las ediciones recientes antes de cerrar la sesión y cancelar su guardado diferido.
    clearTimeout(firebaseGuardadoProgramado);
    await solicitarSincronizacionFirebase("guardar");
    await firebaseApi.signOut(firebaseAuth);
    firebaseUsuario = null;
    actualizarVistaCuentaFirebase("Sesión cerrada.");
  } catch (error) {
    console.error("No se pudo cerrar sesión", error);
    actualizarVistaCuentaFirebase("No se pudo cerrar sesión.", true);
  }
}

function usarDatosLocalesFirebase() {
  return solicitarSincronizacionFirebase("local");
}

function usarDatosRemotosFirebase() {
  return solicitarSincronizacionFirebase("remoto");
}

async function sincronizarDatosFirebase(usuario, motivo) {
  if (usuario !== firebaseUsuario || !firebaseDb || importacionDatosEnCurso) return;
  const esEleccion = motivo === "local" || motivo === "remoto";
  if (esEleccion !== firebaseResolucionDatosPendiente) return;

  const locales = obtenerDatosAcademicos(crearBackupLocalStorage().datos);
  if (localStorageBloqueado) throw crearErrorLocalStorageBloqueado();
  const firmaLocal = JSON.stringify(locales);
  const mismaCuenta = firebaseBaseAcademica?.uid === usuario.uid;
  const base = mismaCuenta ? firebaseBaseAcademica.firma : null;
  if (motivo === "guardar" && firmaLocal === base) return;
  const referencia = firebaseApi.doc(firebaseDb, FirebaseConfig.coleccionUsuarios, usuario.uid);
  const resultado = await firebaseApi.runTransaction(firebaseDb, async transaccion => {
    const snapshot = await transaccion.get(referencia);
    if (usuario !== firebaseUsuario || importacionDatosEnCurso) return null;
    // En un dispositivo compartido, elegí la copia antes de pasar datos de una cuenta a otra.
    const cambioDeCuenta = firebaseBaseAcademica && !mismaCuenta;
    let remotos = cambioDeCuenta || esEleccion ? obtenerDatosAcademicos({}) : null;
    if (snapshot.exists()) {
      const guardados = obtenerDatosImportados(snapshot.data().datos);
      if (!guardados || !datosImportadosTieneClavesReconocidas(guardados)) {
        throw new Error("La cuenta contiene un respaldo con un formato desconocido.");
      }
      remotos = obtenerDatosAcademicos(guardados);
    }
    const firmaRemota = remotos && JSON.stringify(remotos);
    let accion = accionSincronizacion(base, firmaLocal, firmaRemota);
    if (cambioDeCuenta && accion === "subir") accion = "elegir";
    if (esEleccion && accion !== "igual") {
      accion = motivo === "local" ? "subir" : "bajar";
      if (firmaRemota !== JSON.stringify(firebaseDatosRemotosPendientes)) accion = "elegir";
    }
    if (accion === "subir") {
      transaccion.set(referencia, {
        aplicacion: "materias-app",
        version: 1,
        datos: locales,
        actualizadoEn: firebaseApi.serverTimestamp(),
      }, { mergeFields: ["aplicacion", "version", "datos", "actualizadoEn"] });
    }
    return { accion, remotos };
  });
  if (!resultado || usuario !== firebaseUsuario) return;
  const { accion, remotos } = resultado;
  if (accion === "elegir" || accion === "bajar") {
    // La lectura pudo tardar mientras el estudiante modificaba su progreso.
    const actuales = crearBackupLocalStorage().datos;
    if (localStorageBloqueado) throw crearErrorLocalStorageBloqueado();
    const firmaActual = JSON.stringify(obtenerDatosAcademicos(actuales));
    if (firmaActual !== JSON.stringify(remotos)) {
      if (accion === "elegir" || firmaActual !== firmaLocal) {
        mostrarDecisionDatosFirebase(remotos);
        return;
      }
      const datos = combinarConPreferenciasLocales(remotos, actuales);
      validarDatosImportados(datos);
      await reemplazarEstadoConDatosImportados(datos);
      if (usuario !== firebaseUsuario) return;
    }
  }
  firebaseDatosRemotosPendientes = null;
  firebaseResolucionDatosPendiente = false;
  firebaseBaseAcademica = { uid: usuario.uid, firma: accion === "subir" ? firmaLocal : JSON.stringify(remotos) };
  guardarLocalStorage("firebaseUltimaCopia", JSON.stringify(firebaseBaseAcademica));
  actualizarVistaCuentaFirebase(`Sesión iniciada como ${usuario.email}. Datos sincronizados.`);
  // Incluye cambios realizados mientras la escritura esperaba la confirmación del servidor.
  programarGuardadoFirebase();
}

function solicitarSincronizacionFirebase(motivo) {
  const usuario = firebaseUsuario;
  if (!usuario) return Promise.resolve();
  firebaseCola = firebaseCola.then(() => sincronizarDatosFirebase(usuario, motivo)).catch(error => {
    if (usuario !== firebaseUsuario) return;
    console.error("No se pudo sincronizar el progreso", error);
    actualizarVistaCuentaFirebase(obtenerMensajeErrorConDetalle("No se pudo sincronizar tu progreso.", error), true);
    mostrarMensajeUsuario("No se pudo sincronizar tu progreso. Tu copia local sigue disponible.");
  });
  return firebaseCola;
}

function programarGuardadoFirebase() {
  if (!firebaseUsuario || firebaseResolucionDatosPendiente || importacionDatosEnCurso || leyendoOtraPestana) return;
  clearTimeout(firebaseGuardadoProgramado);
  firebaseGuardadoProgramado = setTimeout(() => solicitarSincronizacionFirebase("guardar"), 600);
}

window.addEventListener("online", () => solicitarSincronizacionFirebase("consultar"));
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  refrescarProgresoDeOtraPestana();
  solicitarSincronizacionFirebase("consultar");
});

const clavesAcademicasCompartidas = new Set(Object.keys(obtenerDatosAcademicos({})));
window.addEventListener("storage", evento => {
  if (document.visibilityState !== "visible" || evento.storageArea !== window.localStorage) return;
  if (evento.key === null || evento.key === "firebaseUltimaCopia" || clavesAcademicasCompartidas.has(evento.key)) {
    refrescarProgresoDeOtraPestana();
  }
});

function copiarDatosAlClipboard() {
  const texto = JSON.stringify(crearBackupLocalStorage(), null, 2);
  copiarTextoAlClipboard(texto)
    .then(() => {
      closeNavIfMobile();
      mostrarMensajeUsuario("Datos copiados.");
    })
    .catch(() => {
      mostrarMensajeUsuario("No se pudieron copiar los datos.");
    });
}

function abrirImportarDatos() {
  document.getElementById(idTextareaImportarDatos).value = "";
  openPopup(idPopupImportarDatos);
}

function obtenerDatosImportados(jsonImportado) {
  if (!jsonImportado || typeof jsonImportado !== "object" || Array.isArray(jsonImportado)) {
    return null;
  }
  const datos = jsonImportado.datos ?? jsonImportado.localStorage ?? jsonImportado;
  return datos && typeof datos === "object" && !Array.isArray(datos) ? datos : null;
}

function datosImportadosTieneClavesReconocidas(datosImportados) {
  const clavesRelevantes = obtenerClavesLocalStorageRelevantes();
  return clavesRelevantes.some((clave) => (
    Object.prototype.hasOwnProperty.call(datosImportados, clave)
  ));
}

function crearErrorValidacionImportacion(mensaje) {
  const error = new Error(mensaje);
  error.esErrorValidacionImportacion = true;
  return error;
}

function exigirDatoImportado(condicion, mensaje) {
  if (!condicion) {
    throw crearErrorValidacionImportacion(mensaje);
  }
}

function esObjetoImportado(valor) {
  return valor !== null && typeof valor === "object" && !Array.isArray(valor);
}

function validarContenedorImportado(jsonImportado) {
  if (!esObjetoImportado(jsonImportado)) return;
  const tieneDatos = Object.prototype.hasOwnProperty.call(jsonImportado, "datos");
  const tieneLocalStorage = Object.prototype.hasOwnProperty.call(jsonImportado, "localStorage");
  if (tieneDatos || tieneLocalStorage) {
    exigirDatoImportado(
      !(tieneDatos && tieneLocalStorage),
      "El archivo no puede contener a la vez los campos \"datos\" y \"localStorage\"."
    );
    const clavesContenedorValidas = new Set(["aplicacion", "version", "exportadoEn", "datos", "localStorage"]);
    Object.keys(jsonImportado).forEach((clave) => {
      exigirDatoImportado(
        clavesContenedorValidas.has(clave),
        `El campo "${clave}" no es válido en el contenedor del archivo.`
      );
    });
  }

  if (Object.prototype.hasOwnProperty.call(jsonImportado, "aplicacion")) {
    exigirDatoImportado(
      jsonImportado.aplicacion === "materias-app",
      "El archivo pertenece a otra aplicación."
    );
  }
  if (Object.prototype.hasOwnProperty.call(jsonImportado, "version")) {
    exigirDatoImportado(
      jsonImportado.version === 1,
      "La versión del archivo no es compatible."
    );
  }
  if (Object.prototype.hasOwnProperty.call(jsonImportado, "exportadoEn")) {
    exigirDatoImportado(
      typeof jsonImportado.exportadoEn === "string" && Number.isFinite(Date.parse(jsonImportado.exportadoEn)),
      "La fecha de exportación no tiene un formato válido."
    );
  }
}

function obtenerCampoJsonImportado(datosImportados, clave, valorPorDefecto) {
  if (!Object.prototype.hasOwnProperty.call(datosImportados, clave)) {
    return valorPorDefecto;
  }

  const valorGuardado = datosImportados[clave];
  if (valorGuardado === null) return valorPorDefecto;
  if (typeof valorGuardado !== "string") return valorGuardado;

  try {
    return JSON.parse(valorGuardado);
  } catch (error) {
    throw crearErrorValidacionImportacion(`El campo "${clave}" no contiene JSON válido.`);
  }
}

function obtenerCampoTextoImportado(datosImportados, clave, valorPorDefecto, valoresValidos) {
  if (!Object.prototype.hasOwnProperty.call(datosImportados, clave) || datosImportados[clave] === null) {
    return valorPorDefecto;
  }

  const valor = datosImportados[clave];
  exigirDatoImportado(
    typeof valor === "string" && valoresValidos.includes(valor),
    `El campo "${clave}" tiene un valor no reconocido.`
  );
  return valor;
}

function obtenerCampoBooleanoTextoImportado(datosImportados, clave, valorPorDefecto = false) {
  if (!Object.prototype.hasOwnProperty.call(datosImportados, clave) || datosImportados[clave] === null) {
    return valorPorDefecto;
  }

  const valor = datosImportados[clave];
  exigirDatoImportado(
    typeof valor === "boolean" || valor === "true" || valor === "false",
    `El campo "${clave}" debe ser verdadero o falso.`
  );
  return valor === true || valor === "true";
}

function validarListaMateriasImportada(datosImportados, clave) {
  const materias = obtenerCampoJsonImportado(datosImportados, clave, []);
  exigirDatoImportado(Array.isArray(materias), `El campo "${clave}" debe ser una lista de materias.`);

  const materiasUnicas = new Set();
  materias.forEach((nombreMateria) => {
    exigirDatoImportado(
      typeof nombreMateria === "string" && nombreMateria.length > 0,
      `El campo "${clave}" contiene un nombre de materia inválido.`
    );
    exigirDatoImportado(
      materiasPorNombre.has(nombreMateria),
      `La materia "${nombreMateria}" del campo "${clave}" no existe.`
    );
    exigirDatoImportado(
      !materiasUnicas.has(nombreMateria),
      `La materia "${nombreMateria}" está repetida en el campo "${clave}".`
    );
    materiasUnicas.add(nombreMateria);
  });
  return materias;
}

function validarMateriaPlanificadaImportada(materiaPlanificada, semestre, indicePeriodo, indiceMateria) {
  const ubicacion = `planificacionSemestres[${indicePeriodo}].materias[${indiceMateria}]`;
  let nombreMateria;

  if (typeof materiaPlanificada === "string") {
    nombreMateria = materiaPlanificada;
  } else {
    exigirDatoImportado(esObjetoImportado(materiaPlanificada), `El campo "${ubicacion}" no tiene un formato válido.`);
    const clavesMateriaValidas = new Set(["nombre", "resultado"]);
    Object.keys(materiaPlanificada).forEach((clave) => {
      exigirDatoImportado(
        clavesMateriaValidas.has(clave),
        `El campo "${ubicacion}.${clave}" no es reconocido.`
      );
    });
    nombreMateria = materiaPlanificada.nombre;
    if (Object.prototype.hasOwnProperty.call(materiaPlanificada, "resultado")) {
      const resultadosValidos = Object.values(ResultadoPlanificado);
      exigirDatoImportado(
        resultadosValidos.includes(materiaPlanificada.resultado),
        `El resultado de "${ubicacion}" no es válido.`
      );
      exigirDatoImportado(
        !esPeriodoExamenesPlanificado(semestre) || materiaPlanificada.resultado !== ResultadoPlanificado.CURSO,
        `El resultado "curso" no es válido para el período de exámenes en "${ubicacion}".`
      );
    }
  }

  exigirDatoImportado(
    typeof nombreMateria === "string" && nombreMateria.length > 0,
    `El campo "${ubicacion}" no contiene un nombre de materia válido.`
  );
  exigirDatoImportado(
    materiasPorNombre.has(nombreMateria),
    `La materia "${nombreMateria}" de "${ubicacion}" no existe.`
  );
  return nombreMateria;
}

function validarPlanificacionImportada(datosImportados) {
  const planificacion = obtenerCampoJsonImportado(datosImportados, LocalStorageNombres.planificacionSemestres, []);
  exigirDatoImportado(
    Array.isArray(planificacion),
    `El campo "${LocalStorageNombres.planificacionSemestres}" debe ser una lista de períodos.`
  );

  planificacion.forEach((periodo, indicePeriodo) => {
    const ubicacion = `${LocalStorageNombres.planificacionSemestres}[${indicePeriodo}]`;
    exigirDatoImportado(esObjetoImportado(periodo), `El campo "${ubicacion}" no tiene un formato válido.`);
    const clavesPeriodoValidas = new Set([
      "semestre",
      "nombrePersonalizado",
      "materias",
      "abierto",
      "elegirMateriasAbierto",
      "mostrarMateriasNoDictadas",
      "mostrarOpcionales",
    ]);
    Object.keys(periodo).forEach((clave) => {
      exigirDatoImportado(
        clavesPeriodoValidas.has(clave),
        `El campo "${ubicacion}.${clave}" no es reconocido.`
      );
    });
    exigirDatoImportado(
      [Semestre.PRIMERO, Semestre.SEGUNDO, PeriodoPlanificado.EXAMENES].includes(periodo.semestre),
      `El semestre de "${ubicacion}" no es válido.`
    );
    exigirDatoImportado(Array.isArray(periodo.materias), `El campo "${ubicacion}.materias" debe ser una lista.`);

    if (Object.prototype.hasOwnProperty.call(periodo, "nombrePersonalizado")) {
      exigirDatoImportado(
        typeof periodo.nombrePersonalizado === "string" && periodo.nombrePersonalizado.length <= 80,
        `El nombre personalizado de "${ubicacion}" no es válido.`
      );
    }

    ["abierto", "elegirMateriasAbierto", "mostrarMateriasNoDictadas", "mostrarOpcionales"].forEach((claveBooleana) => {
      if (Object.prototype.hasOwnProperty.call(periodo, claveBooleana)) {
        exigirDatoImportado(
          typeof periodo[claveBooleana] === "boolean",
          `El campo "${ubicacion}.${claveBooleana}" debe ser verdadero o falso.`
        );
      }
    });

    const nombresPeriodo = new Set();
    periodo.materias.forEach((materiaPlanificada, indiceMateria) => {
      const nombreMateria = validarMateriaPlanificadaImportada(
        materiaPlanificada,
        periodo.semestre,
        indicePeriodo,
        indiceMateria
      );
      exigirDatoImportado(
        !nombresPeriodo.has(nombreMateria),
        `La materia "${nombreMateria}" está repetida en "${ubicacion}".`
      );
      nombresPeriodo.add(nombreMateria);
    });
  });

  return planificacion;
}

function validarRegistrosImportados(datosImportados) {
  const areasValidas = new Set(Object.values(BloqueCreditos));
  const registrosImportados = obtenerCampoJsonImportado(datosImportados, "registros", []);
  exigirDatoImportado(Array.isArray(registrosImportados), "El campo \"registros\" debe ser una lista.");
  registrosImportados.forEach((registro, indice) => {
    const clavesRegistroValidas = new Set(["area", "creditos"]);
    exigirDatoImportado(
      esObjetoImportado(registro) && areasValidas.has(registro.area) && Number.isInteger(registro.creditos),
      `El registro de créditos número ${indice + 1} debe tener un área válida y una cantidad entera.`
    );
    Object.keys(registro).forEach((clave) => {
      exigirDatoImportado(
        clavesRegistroValidas.has(clave),
        `El campo "registros[${indice}].${clave}" no es reconocido.`
      );
    });
  });

  const creditosImportados = obtenerCampoJsonImportado(datosImportados, "creditosPorArea", []);
  exigirDatoImportado(Array.isArray(creditosImportados), "El campo \"creditosPorArea\" debe ser una lista.");
  const creditosPorAreaImportados = new Map();
  creditosImportados.forEach((entrada, indice) => {
    exigirDatoImportado(
      Array.isArray(entrada) && entrada.length === 2 && areasValidas.has(entrada[0]) && Number.isInteger(entrada[1]),
      `La entrada de créditos por área número ${indice + 1} debe tener un área válida y una cantidad entera.`
    );
    exigirDatoImportado(
      !creditosPorAreaImportados.has(entrada[0]),
      `El área "${entrada[0]}" está repetida en "creditosPorArea".`
    );
    creditosPorAreaImportados.set(entrada[0], entrada[1]);
  });

  const sumaRegistros = new Map();
  registrosImportados.forEach(({ area, creditos }) => {
    sumaRegistros.set(area, (sumaRegistros.get(area) ?? 0) + creditos);
  });
  const areasConCreditos = new Set([...sumaRegistros.keys(), ...creditosPorAreaImportados.keys()]);
  areasConCreditos.forEach((area) => {
    exigirDatoImportado(
      (sumaRegistros.get(area) ?? 0) === (creditosPorAreaImportados.get(area) ?? 0),
      `Los créditos del área "${area}" no coinciden con los registros importados.`
    );
  });
}

function validarDatosImportados(datosImportados) {
  validarContenedorImportado(datosImportados);
  const clavesValidas = new Set([
    ...obtenerClavesLocalStorageRelevantes(),
    // Los respaldos anteriores pueden contener campos que ya no se guardan.
    "filtroTextoMateria",
    "filtroAreaMateria",
    "inscripcionesVigentes",
    "aplicacion",
    "version",
    "exportadoEn",
  ]);
  Object.keys(datosImportados).forEach((clave) => {
    exigirDatoImportado(
      clavesValidas.has(clave),
      `El campo "${clave}" no es reconocido por la aplicación.`
    );
  });

  const aprobadas = validarListaMateriasImportada(datosImportados, LocalStorageNombres.materiasAprobadas);
  const exoneradas = validarListaMateriasImportada(datosImportados, LocalStorageNombres.materiasExoneradas);
  const aprobadasSet = new Set(aprobadas);
  exoneradas.forEach((nombreMateria) => {
    exigirDatoImportado(
      aprobadasSet.has(nombreMateria),
      `Falta "${nombreMateria}" en la lista materiasAprobadas del respaldo.`
    );
  });

  const exoneradasBase = validarListaMateriasImportada(datosImportados, LocalStorageNombres.planificacionExoneradasBase);
  const planificacion = validarPlanificacionImportada(datosImportados);
  const gruposPlegados = obtenerCampoJsonImportado(datosImportados, LocalStorageNombres.avanceGruposPlegados, []);
  exigirDatoImportado(
    Array.isArray(gruposPlegados) && gruposPlegados.every(grupo => typeof grupo === "string"),
    "El campo avanceGruposPlegados debe ser una lista de grupos."
  );

  [
    LocalStorageNombres.seleccionOpcionales,
    LocalStorageNombres.avanceSoloFaltantes,
    LocalStorageNombres.modoOscuro,
    LocalStorageNombres.planificacionUsaEstadoActual,
  ].forEach((clave) => {
    const valor = obtenerCampoJsonImportado(datosImportados, clave, false);
    exigirDatoImportado(typeof valor === "boolean", `El campo "${clave}" debe ser verdadero o falso.`);
  });

  obtenerCampoTextoImportado(datosImportados, LocalStorageNombres.semestre, Semestre.AMBOS, Object.values(Semestre));
  const vistaImportada = datosImportados[LocalStorageNombres.vistaSeleccionada];
  exigirDatoImportado(
    vistaImportada == null || typeof vistaImportada === "string",
    `El campo "${LocalStorageNombres.vistaSeleccionada}" debe ser un texto.`
  );
  obtenerCampoTextoImportado(
    datosImportados,
    LocalStorageNombres.tituloAvance,
    TituloAvance.INGENIERIA,
    Object.values(TituloAvance)
  );

  const avancePlanificacion = obtenerCampoTextoImportado(
    datosImportados,
    LocalStorageNombres.avancePlanificacion,
    AvancePlanificacion.ACTUAL,
    [
      AvancePlanificacion.ACTUAL,
      ...planificacion.map((_, indice) => valorAvancePlanificacionIndice(indice)),
    ]
  );
  exigirDatoImportado(
    avancePlanificacion === AvancePlanificacion.ACTUAL || obtenerIndiceAvancePlanificacion(avancePlanificacion) !== null,
    `El campo "${LocalStorageNombres.avancePlanificacion}" no corresponde a un período importado.`
  );

  const usarMatematicaInicial = obtenerCampoBooleanoTextoImportado(datosImportados, MI?.nombre ?? "MI");
  const usarPlanAlternativo = obtenerCampoBooleanoTextoImportado(datosImportados, FC?.nombre ?? "FC");
  const planificacionUsaEstadoActualImportada = obtenerCampoJsonImportado(
    datosImportados,
    LocalStorageNombres.planificacionUsaEstadoActual,
    true
  );
  const materiasEnEstadoImportado = new Set([...aprobadas, ...exoneradas]);
  const exoneradasEstadoActual = new Set(exoneradas);
  const exoneradasPlanificacion = new Set(
    planificacionUsaEstadoActualImportada ? exoneradas : exoneradasBase
  );
  if (!planificacionUsaEstadoActualImportada) {
    exoneradasBase.forEach((nombreMateria) => {
      materiasEnEstadoImportado.add(nombreMateria);
    });
  }
  planificacion.forEach((periodo) => {
    const exoneradasPeriodo = new Set();
    periodo.materias.forEach((materiaPlanificada) => {
      const nombreMateria = obtenerNombreMateriaPlanificada(materiaPlanificada);
      materiasEnEstadoImportado.add(nombreMateria);
      if (obtenerResultadoMateriaPlanificada(materiaPlanificada, periodo.semestre) !== EXONERADA) return;
      // Los respaldos anteriores podían acreditar P1/PI o MD1/FC dos veces en un período.
      if (exoneradasPeriodo.has(obtenerNombreMateriaEquivalente(nombreMateria))) return;
      exoneradasPeriodo.add(nombreMateria);
      exoneradasPlanificacion.add(nombreMateria);
    });
  });

  exigirDatoImportado(
    usarMatematicaInicial || !materiasEnEstadoImportado.has(MI.nombre),
    `La materia "${MI.nombre}" requiere que su configuración esté activada.`
  );
  exigirDatoImportado(
    ![exoneradasEstadoActual, exoneradasPlanificacion].some((exoneradasContexto) => (
      exoneradasContexto.has(FC.nombre) && exoneradasContexto.has(MD1.nombre)
    )),
    `Las materias "${FC.nombre}" y "${MD1.nombre}" no pueden figurar juntas como exoneradas.`
  );
  exigirDatoImportado(
    ![exoneradasEstadoActual, exoneradasPlanificacion].some((exoneradasContexto) => (
      exoneradasContexto.has(P1.nombre) && exoneradasContexto.has(PI.nombre)
    )),
    `Las materias "${P1.nombre}" y "${PI.nombre}" no pueden figurar juntas como exoneradas.`
  );
  exigirDatoImportado(
    usarPlanAlternativo || !materiasEnEstadoImportado.has(IC.nombre),
    `La materia "${IC.nombre}" requiere que el plan alternativo esté activado.`
  );
  exigirDatoImportado(
    ![exoneradasEstadoActual, exoneradasPlanificacion].some(exoneradas => exoneradas.has("P2") && exoneradas.has("EDA")),
    "Programación 2 y Estructuras de Datos y Algoritmos no acumulan créditos entre sí."
  );
  exigirDatoImportado(
    !usarPlanAlternativo || !materiasEnEstadoImportado.has(MD1.nombre),
    `La materia "${MD1.nombre}" no pertenece al plan alternativo seleccionado.`
  );

  validarRegistrosImportados(datosImportados);
}

function aplicarDatosImportadosEnLocalStorage(datosImportados) {
  const operaciones = obtenerClavesLocalStorageRelevantes().map((clave) => {
    if (Object.prototype.hasOwnProperty.call(datosImportados, clave)) {
      const valor = datosImportados[clave];
      if (valor === null) return { clave, valor: null };
      const valorSerializado = typeof valor === "string" ? valor : JSON.stringify(valor);
      if (valorSerializado === undefined) {
        throw new Error(`No se pudo preparar el campo "${clave}" para guardar.`);
      }
      return { clave, valor: valorSerializado };
    }
    return { clave, valor: null };
  });

  operaciones.filter(({ valor }) => valor !== null).forEach(({ clave, valor }) => {
    if (!guardarLocalStorage(clave, valor)) {
      throw new Error(`No se pudo guardar el campo "${clave}" en el almacenamiento local.`);
    }
  });
  operaciones.filter(({ valor }) => valor === null).forEach(({ clave }) => {
    if (!eliminarLocalStorage(clave)) {
      throw new Error(`No se pudo borrar el campo "${clave}" del almacenamiento local.`);
    }
  });
}

async function reemplazarEstadoConDatosImportados(datosImportados) {
  if (importacionDatosEnCurso) {
    const error = new Error("Ya hay una importación de datos en curso.");
    error.importacionEnCurso = true;
    throw error;
  }

  importacionDatosEnCurso = true;

  try {
    const localStorageBloqueadoAnterior = localStorageBloqueado;
    const avisoLocalStorageMostradoAnterior = avisoLocalStorageMostrado;
    const datosAnteriores = crearBackupLocalStorage().datos;
    if (localStorageBloqueado) {
      throw crearErrorLocalStorageBloqueado();
    }

    clearTimeout(firebaseGuardadoProgramado);
    firebaseGuardadoProgramado = null;

    try {
      aplicarDatosImportadosEnLocalStorage(datosImportados);
      await recargarEstadoDesdeStorage();
      if (localStorageBloqueado) {
        throw crearErrorLocalStorageBloqueado();
      }
    } catch (errorCarga) {
      try {
        aplicarDatosImportadosEnLocalStorage(datosAnteriores);
        await recargarEstadoDesdeStorage();
        const datosRestaurados = crearBackupLocalStorage().datos;
        if (!datosStorageSonIguales(datosRestaurados, datosAnteriores)) {
          throw new Error("El estado restaurado no coincide con el estado anterior.");
        }
        localStorageBloqueado = localStorageBloqueadoAnterior;
        avisoLocalStorageMostrado = avisoLocalStorageMostradoAnterior;
      } catch (errorRestauracion) {
        const error = new Error("La importación falló y no se pudo restaurar completamente el estado anterior.");
        error.cause = errorRestauracion;
        error.restauracionEstadoFallida = true;
        throw error;
      }
      if (errorCarga && typeof errorCarga === "object") {
        errorCarga.estadoAnteriorRestaurado = true;
      }
      throw errorCarga;
    }
  } finally {
    importacionDatosEnCurso = false;
  }
}

function ocultarPopupActual() {
  [
    idPopupMateria,
    idPopupRespuestas,
    idPopupListaMaterias,
    idPopupAjustarCreditos,
    idPopupImportarDatos,
    idPopupCuentaFirebase,
    idPopupReset
  ].forEach((idPopup) => {
    const popup = document.getElementById(idPopup);
    if (popup) popup.style.display = "none";
  });
  closePopup();
  popUpActual = idPopupMateria;
}

function reiniciarEstadoEnMemoria() {
  registros.splice(0, registros.length);
  creditosPorArea.clear();
  historialAprobadas = new Set();
  historialExoneradas = new Set();
  planificacionSemestres = [];
  planificacionExoneradasBase = new Set();
  planificacionUsaEstadoActual = true;
  seleccionOpcionales = true;
  seleccionMenu = false;
  seleccionSemestre = Semestre.AMBOS;
  seleccionNavbar = idBotonMaterias;
  vistaPlanificacionActiva = false;
  vistaAvanceActiva = false;
  tituloAvanceSeleccionado = TituloAvance.INGENIERIA;
  avanceSoloFaltantes = false;
  avancePlanificacionSeleccionada = AvancePlanificacion.ACTUAL;
  modoOscuro = false;
  valorBarra = BarraPopup.Previas;
  filtroTextoMateria = "";
  filtroAreaMateria = "";

  document.getElementById(idCheckbox).checked = false;
  document.getElementById(idHam).classList.remove("abierto");
  document.getElementById("mi-toggle-MI").checked = false;
  document.getElementById("mi-toggle-plan").checked = false;
  document.getElementById("mi-toggle-opcionales").checked = true;
  document.getElementById(idToggleTituloAvance).checked = false;
  document.getElementById(idToggleAvanceFaltantes).checked = false;
  document.getElementById(idInputBuscarMateria).value = "";
  document.getElementById(idSelectFiltrarArea).value = "";
  document.getElementById(idTextareaImportarDatos).value = "";
  document.getElementById(idBotonMaterias).classList.remove(claseResaltarBotonEnNav);
  document.getElementById(idBotonPlanificacion).classList.remove(claseResaltarBotonEnNav);
  document.getElementById(idBotonAvance).classList.remove(claseResaltarBotonEnNav);
  document.getElementById(BarraPopup.Previas).classList.remove(claseResaltarBotonEnNav);
  document.getElementById(BarraPopup.PreviaDe).classList.remove(claseResaltarBotonEnNav);
  document.getElementById(BarraPopup.Informacion).classList.remove(claseResaltarBotonEnNav);
  document.getElementById(idSeccionInformacion).open = true;
  document.getElementById(idSeccionConfiguracion).open = true;
  document.getElementById(idSeccionFiltros).open = true;
  aplicarModoOscuro();
}

async function recargarEstadoDesdeStorage() {
  document.querySelector("main").inert = true;
  progresoInicializado = false;
  ocultarPopupActual();
  reiniciarEstadoEnMemoria();
  await firstLoad();
}

async function cargarDatosDesdeJson() {
  if (importacionDatosEnCurso) {
    mostrarMensajeUsuario("Ya se están cargando datos. Esperá a que termine la importación actual.");
    return;
  }

  const texto = document.getElementById(idTextareaImportarDatos).value.trim();
  if (!texto) {
    mostrarMensajeUsuario("Ingresá el JSON a cargar.");
    return;
  }

  let jsonImportado;
  try {
    jsonImportado = JSON.parse(texto);
  } catch (error) {
    mostrarMensajeUsuario("El JSON ingresado no es válido.");
    return;
  }

  const datosImportados = obtenerDatosImportados(jsonImportado);
  if (!datosImportados) {
    mostrarMensajeUsuario("El JSON ingresado no tiene el formato esperado.");
    return;
  }

  if (!datosImportadosTieneClavesReconocidas(datosImportados)) {
    mostrarMensajeUsuario("El JSON no contiene datos reconocidos para cargar.");
    return;
  }

  try {
    validarContenedorImportado(jsonImportado);
    validarDatosImportados(datosImportados);
  } catch (error) {
    if (error?.esErrorValidacionImportacion) {
      mostrarMensajeUsuario(error.message);
      return;
    }
    console.error("No se pudieron validar los datos importados", error);
    mostrarMensajeUsuario("No se pudo validar el JSON ingresado.");
    return;
  }

  try {
    await reemplazarEstadoConDatosImportados(datosImportados);
    programarGuardadoFirebase();
    mostrarMensajeUsuario("Datos cargados.");
  } catch (error) {
    console.error("No se pudieron cargar los datos", error);
    if (error?.estadoAnteriorRestaurado && !localStorageBloqueado) {
      programarGuardadoFirebase();
    }
    mostrarMensajeUsuario(
      error?.restauracionEstadoFallida
        ? "La carga falló y no se pudo restaurar completamente el estado anterior. Recargá la página antes de continuar."
        : "No se pudieron cargar los datos. El estado anterior se conservó."
    );
  }
}

function esRegistroCreditoValido(registro) {
  return registro &&
    typeof registro.area === "string" &&
    Object.values(BloqueCreditos).includes(registro.area) &&
    Number.isInteger(registro.creditos);
}

function normalizarEstadosMateriasEquivalentes() {
  if (historialExoneradas.has("P2") && historialExoneradas.has("EDA")) {
    historialExoneradas.delete("EDA");
  }
  const exoneradasOriginales = Array.from(historialExoneradas);
  const exoneradasConservadas = new Set();

  exoneradasOriginales.forEach((nombreMateria) => {
    const nombreEquivalente = obtenerNombreMateriaEquivalente(nombreMateria);
    if (!nombreEquivalente) return;

    if (exoneradasConservadas.has(nombreEquivalente)) {
      historialExoneradas.delete(nombreMateria);
      historialAprobadas.delete(nombreMateria);
      return;
    }

    exoneradasConservadas.add(nombreMateria);
    historialExoneradas.delete(nombreEquivalente);
    historialAprobadas.delete(nombreEquivalente);
  });
}

function aprobarCursoExoneraMateria(materia) {
  return materia?.admiteCursoGanado === false && materia.evaluacion.semestre.includes(EXONERADA);
}

function normalizarCursosGanadosAnteriores(aprobadas, exoneradas) {
  for (const nombre of aprobadas) {
    const materia = materiasPorNombre.get(nombre);
    if (materia?.admiteCursoGanado !== false || exoneradas.has(nombre)) continue;
    if (aprobarCursoExoneraMateria(materia)) exoneradas.add(nombre);
    else aprobadas.delete(nombre);
  }
}

function reconstruyoEstadoValido(incluirCreditosActuales = true){
  normalizarEstadosMateriasEquivalentes();
  let candidatasAprobadas = new Set(historialAprobadas);
  let candidatasExoneradas = new Set(historialExoneradas);
  let huboDepuracion = true;

  while (huboDepuracion) {
    const auxHistorialAprobadas = new Set(candidatasAprobadas);
    const auxHistorialExoneradas = new Set(candidatasExoneradas);
    historialAprobadas = new Set();
    historialExoneradas = new Set();
    let huboCambio = true;

    while (huboCambio) {
      calcularCreditosParaEstado(incluirCreditosActuales);
      huboCambio = false;
      const copiaAprobadas = new Set(auxHistorialAprobadas);
      copiaAprobadas.forEach( (nombreMateria) => {
        let materia = encontrarMateriaPorNombre(nombreMateria);
        if (!materia) {
          auxHistorialAprobadas.delete(nombreMateria);
          auxHistorialExoneradas.delete(nombreMateria);
          huboCambio = true;
        } else {
          let {cumple} = evaluarRegla(materia.reglaHabilitacion);
          if (cumple) {
            huboCambio = true;
            auxHistorialAprobadas.delete(nombreMateria);
            historialAprobadas.add(nombreMateria);
          }
        }
      })
      if (huboCambio) continue;
      const copiaExoneradas = new Set(auxHistorialExoneradas);
      copiaExoneradas.forEach( (nombreMateria) => {
        let materia = encontrarMateriaPorNombre(nombreMateria);
        if (!materia) {
          auxHistorialExoneradas.delete(nombreMateria);
          huboCambio = true;
          return;
        }
        let {cumple} = evaluarRegla(materia.reglaHabilitacion);
        if (cumple) {
          huboCambio = true;
          auxHistorialExoneradas.delete(nombreMateria);
          historialExoneradas.add(nombreMateria);
          sumarCreditos(materia);
        }
      })
    }

    calcularCreditosParaEstado(incluirCreditosActuales);
    const materiasInvalidas = new Set([...historialAprobadas, ...historialExoneradas].filter((nombreMateria) => {
      const materia = encontrarMateriaPorNombre(nombreMateria);
      return !materia || !evaluarRegla(materia.reglaHabilitacion).cumple;
    }));
    materiasInvalidas.forEach((nombreMateria) => {
      historialAprobadas.delete(nombreMateria);
      historialExoneradas.delete(nombreMateria);
    });

    huboDepuracion = historialAprobadas.size < candidatasAprobadas.size ||
      historialExoneradas.size < candidatasExoneradas.size;
    candidatasAprobadas = new Set(historialAprobadas);
    candidatasExoneradas = new Set(historialExoneradas);
  }
}

function calcularCreditos() {
  resetCreditos();
  const areas = areasDelPlanSeleccionado();
  const claveTotal = claveTotalAjustes();
  for (const [area, cantidad] of creditosPorArea) {
    if (area !== claveTotal && !Object.hasOwn(areas, area)) continue;
    creditosBloque.Total += cantidad;
    if (area !== claveTotal) creditosBloque[area] += cantidad;
  }
  historialExoneradas.forEach((nombreMateria) => {
    let materia = encontrarMateriaPorNombre(nombreMateria);
    if (materia) sumarCreditos(materia);
  });
}

function calcularCreditosSinCreditosManuales() {
  resetCreditos();
  historialExoneradas.forEach((nombreMateria) => {
    let materia = encontrarMateriaPorNombre(nombreMateria);
    if (materia) sumarCreditos(materia);
  });
}

function reconstruirEstadoPagina() {
  reconstruyoEstadoValido();
  calcularCreditos();
  Materias.forEach((materia) => { establecerEstadoBotonMateria(materia); });
  actualizarCreditosTitulo();
  guardarLocalStorage(LocalStorageNombres.materiasExoneradas, JSON.stringify(Array.from(historialExoneradas.values())));
  guardarLocalStorage(LocalStorageNombres.materiasAprobadas, JSON.stringify(Array.from(historialAprobadas.values())));
  programarGuardadoFirebase();
  renderizarAvanceSiActivo();
}

function renderizarPlanificacionSiActiva() {
  if (vistaPlanificacionActiva) {
    renderizarPlanificacion();
  }
}

function actualizarPlanificacionTrasCambioConfiguracion() {
  if (vistaPlanificacionActiva) {
    renderizarPlanificacion();
    return;
  }
  normalizarYGuardarPlanificacion();
}

function borrarProgreso() {
  historialAprobadas.clear();
  historialExoneradas.clear();
  registros.splice(0, registros.length);
  creditosPorArea.clear();
  planificacionSemestres = [];
  planificacionExoneradasBase.clear();
  planificacionUsaEstadoActual = true;
  seleccionOpcionales = true;
  avancePlanificacionSeleccionada = AvancePlanificacion.ACTUAL;
  document.getElementById("mi-toggle-opcionales").checked = true;
  guardarPlanificacion();
  guardarLocalStorage(LocalStorageNombres.seleccionOpcionales, JSON.stringify(seleccionOpcionales));
  guardarLocalStorage(LocalStorageNombres.avancePlanificacion, avancePlanificacionSeleccionada);
  actualizarRegistros();
  reconstruirEstadoPagina();
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
  renderizarPlanificacionSiActiva();
  closePopup();
}

function reset() {
  openPopup(idPopupReset);
}

function sumarCreditos(materia) {
  if (!historialExoneradas.has(materia.nombre)) return;
  const incluidaEnLogica = materia.nombre === "HMA" && historialExoneradas.has("LG");
  // En 1997 Lógica ya cubre el aporte de HMA. Se conserva el curso propio para las previaturas.
  if (incluidaEnLogica && !plan2025Seleccionado()) return;
  creditosBloque.Total += calcularCreditosMateria(materia) ?? 0;
  for (const { area, creditos } of obtenerAportesMateria(materia)) {
    creditosBloque[area] += creditos;
  }
  // Algunas previas conservan mínimos de áreas del Plan 1997.
  if (plan2025Seleccionado() && !incluidaEnLogica) {
    for (const { area, creditos } of materia.creditosPorArea) {
      creditosBloque[area] += creditos;
    }
  }
}

function obtenerAportesMateria(materia) {
  if (plan2025Seleccionado()) return materia.creditosPorArea2025;
  return materia.creditosPorArea?.length ? materia.creditosPorArea : [{ area: materia.area, creditos: materia.creditos }];
}

function calcularCreditosMateria(materia) {
  if (plan2025Seleccionado()) return materia.creditos2025;
  return obtenerAportesMateria(materia).reduce((total, { creditos }) => total + creditos, 0);
}

function plan2025Seleccionado() {
  return Materias.includes(IC);
}

function areasDelPlanSeleccionado() {
  return plan2025Seleccionado() ? AreasCreditos2025 : AreasCreditos1997;
}

function claveTotalAjustes() {
  return plan2025Seleccionado() ? "Total2025" : "Total";
}

function materiaEsOpcional(materia) {
  if (materia === MI && Materias.includes(MI)) return false;
  if (plan2025Seleccionado()) {
    return tituloAvanceSeleccionado === TituloAvance.ANALISTA
      ? !materia.obligatoriaAnalista2025
      : !materia.obligatoriaIngenieria2025;
  }
  return tituloAvanceSeleccionado === TituloAvance.ANALISTA
    ? !materia.obligatoriaAnalista1997
    : !materia.obligatoriaIngenieria1997;
}

function textoBotonMateria(materia) {
  const marcaOpcional = materiaEsOpcional(materia) ? "*" : "";
  const creditos = calcularCreditosMateria(materia);
  const textoCreditos = creditos === null ? "" : ` (${creditos})`;
  return `${materia.nombreCompleto}${textoCreditos}${marcaOpcional}`;
}

function calcularCreditosMaterias(nombresMaterias) {
  return nombresMaterias.reduce((total, nombreMateria) => {
    const materia = encontrarMateriaPorNombre(nombreMateria);
    return materia ? total + (calcularCreditosMateria(materia) ?? 0) : total;
  }, 0);
}

function contarMateriasSinCreditosPublicados(nombres) {
  if (!plan2025Seleccionado()) return 0;
  return [...nombres].filter(nombre => materiasPorNombre.get(nombre)?.creditos2025 === null).length;
}

function calcularCreditosDelContextoPlanificado(contexto) {
  return ejecutarConEstadoTemporal(
    contexto.aprobadas,
    contexto.exoneradas,
    planificacionUsaEstadoActual,
    () => creditosBloque.Total
  );
}

function calcularCreditosBasicas() {
  return creditosBloque.creditosEnM + creditosBloque.creditosEnCE;
}

function calcularCreditosBasicoTecnologicas() {
  return creditosBloque.creditosEnProg +
    creditosBloque.creditosEnAC_SO_RC +
    creditosBloque.creditosEnIAYR +
    creditosBloque.creditosEnBD_SI +
    creditosBloque.creditosEnMN +
    creditosBloque.creditosEnIO +
    creditosBloque.creditosEnIS +
    creditosBloque.creditosEnGO +
    creditosBloque.creditosEnTall_Pasa_Proy;
}

function agregarMinimoAreaBasicoTecnologica(requisitos, lista, nombre, area, claveRequisito) {
  if (Number.isFinite(requisitos[claveRequisito])) {
    lista.push({ nombre, area, requerido: requisitos[claveRequisito] });
  }
}

function obtenerMinimosAreasBasicoTecnologicas(requisitos) {
  const minimos = [];
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Programación", BloqueCreditos.creditosEnProg, "programacion");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Arquitectura, Sistemas Operativos y Redes de computadores", BloqueCreditos.creditosEnAC_SO_RC, "arquitecturaSistemasRedes");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Inteligencia Artificial y Robótica", BloqueCreditos.creditosEnIAYR, "inteligenciaRobotica");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Bases de Datos y Sistemas de Información", BloqueCreditos.creditosEnBD_SI, "basesDatos");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Cálculo numérico y Simbólico", BloqueCreditos.creditosEnMN, "calculoNumerico");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Investigación Operativa", BloqueCreditos.creditosEnIO, "investigacionOperativa");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Ingeniería de Software", BloqueCreditos.creditosEnIS, "ingenieriaSoftware");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Gestión de Organizaciones", BloqueCreditos.creditosEnGO, "gestionOrganizaciones");
  agregarMinimoAreaBasicoTecnologica(requisitos, minimos, "Actividades Integradoras, talleres, pasantías y proyectos", BloqueCreditos.creditosEnTall_Pasa_Proy, "actividadesIntegradoras");
  return minimos;
}

function calcularCreditosAdicionalesBasicoTecnologicas(requisitos) {
  if (!Number.isFinite(requisitos.adicionalesBasicoTecnologicas)) return 0;
  const creditosUsadosEnMinimos = obtenerMinimosAreasBasicoTecnologicas(requisitos).reduce((total, requisito) => (
    total + Math.min(creditosBloque[requisito.area], requisito.requerido)
  ), 0);
  return Math.max(0, calcularCreditosBasicoTecnologicas() - creditosUsadosEnMinimos);
}

function calcularCreditosOptativos(requisitos) {
  if (!Number.isFinite(requisitos.optativas)) return 0;
  const creditosUsadosEnGrupos = Math.min(calcularCreditosBasicas(), requisitos.basicas) +
    Math.min(calcularCreditosBasicoTecnologicas(), requisitos.basicoTecnologicas) +
    Math.min(creditosBloque.creditosEnCHS, requisitos.complementarias ?? 0);
  return Math.max(0, creditosBloque.Total - creditosUsadosEnGrupos);
}

function obtenerTituloAvanceValido(titulo) {
  return titulo === TituloAvance.ANALISTA ? TituloAvance.ANALISTA : TituloAvance.INGENIERIA;
}

function obtenerConfiguracionAvance() {
  if (plan2025Seleccionado()) {
    const analista = tituloAvanceSeleccionado === TituloAvance.ANALISTA;
    return {
      nombre: analista ? "Analista en Computación" : "Ingeniería en Computación",
      requisitos: RequisitosCreditos2025[tituloAvanceSeleccionado],
      curriculo: analista ? [] : [
        { opciones: [["IIO"]] },
        { opciones: [["PIS"]] },
        { opciones: [["PG"]] },
        { nombre: "Ingeniería de Software Avanzada", opciones: [] },
      ],
    };
  }
  if (tituloAvanceSeleccionado === TituloAvance.ANALISTA) {
    return {
      nombre: "Analista en Computación",
      requisitos: RequisitosCreditosAnalista,
      curriculo: RequisitosCurriculoAnalista,
    };
  }

  return {
    nombre: "Ingeniería en Computación",
    requisitos: RequisitosCreditosIngenieria,
    curriculo: RequisitosCurriculoIngenieria,
  };
}

function cambiarTituloAvance(titulo) {
  tituloAvanceSeleccionado = obtenerTituloAvanceValido(titulo);
  const toggleTituloAvance = document.getElementById(idToggleTituloAvance);
  if (toggleTituloAvance) {
    toggleTituloAvance.checked = tituloAvanceSeleccionado === TituloAvance.ANALISTA;
  }
  guardarLocalStorage(LocalStorageNombres.tituloAvance, tituloAvanceSeleccionado);
  rehacerPaginaSinEstado();
  Materias.forEach(establecerEstadoBotonMateria);
  mostrarBotonesDeMateriasQueCorresponda();
  mostrarSeccionesQueCorrespondan();
  renderizarPlanificacionSiActiva();
}

function toggleTituloAvance() {
  const toggle = document.getElementById(idToggleTituloAvance);
  cambiarTituloAvance(toggle?.checked ? TituloAvance.ANALISTA : TituloAvance.INGENIERIA);
}

function toggleAvanceSoloFaltantes() {
  avanceSoloFaltantes = document.getElementById(idToggleAvanceFaltantes).checked;
  guardarLocalStorage(LocalStorageNombres.avanceSoloFaltantes, JSON.stringify(avanceSoloFaltantes));
  renderizarAvanceSiActivo();
}

function valorAvancePlanificacionIndice(indiceSemestre) {
  return `planificacion-${indiceSemestre}`;
}

function obtenerIndiceAvancePlanificacion(valor) {
  const match = typeof valor === "string" ? valor.match(/^planificacion-(\d+)$/) : null;
  if (!match) return null;
  const indice = Number(match[1]);
  return Number.isInteger(indice) ? indice : null;
}

function obtenerAvancePlanificacionValido(valor) {
  const indice = obtenerIndiceAvancePlanificacion(valor);
  if (indice !== null && indice >= 0 && indice < planificacionSemestres.length) {
    return valorAvancePlanificacionIndice(indice);
  }
  return AvancePlanificacion.ACTUAL;
}

function guardarAvancePlanificacionSeleccionada() {
  guardarLocalStorage(LocalStorageNombres.avancePlanificacion, avancePlanificacionSeleccionada);
}

function asegurarAvancePlanificacionValida() {
  const valorValido = obtenerAvancePlanificacionValido(avancePlanificacionSeleccionada);
  if (valorValido !== avancePlanificacionSeleccionada) {
    avancePlanificacionSeleccionada = valorValido;
    guardarAvancePlanificacionSeleccionada();
  }
}

function cambiarAvancePlanificacion(valor) {
  avancePlanificacionSeleccionada = obtenerAvancePlanificacionValido(valor);
  guardarAvancePlanificacionSeleccionada();
  renderizarAvanceSiActivo();
}

function actualizarAvancePlanificacionAlEliminarPeriodo(indiceEliminado) {
  const indiceSeleccionado = obtenerIndiceAvancePlanificacion(avancePlanificacionSeleccionada);
  if (indiceSeleccionado === null) return;

  if (indiceSeleccionado === indiceEliminado) {
    avancePlanificacionSeleccionada = AvancePlanificacion.ACTUAL;
    guardarAvancePlanificacionSeleccionada();
    return;
  }

  if (indiceSeleccionado > indiceEliminado) {
    avancePlanificacionSeleccionada = valorAvancePlanificacionIndice(indiceSeleccionado - 1);
    guardarAvancePlanificacionSeleccionada();
  }
}

function crearRadioAvancePlanificacion(nombreGrupo, valor, texto) {
  const label = document.createElement("label");
  label.classList.add("avance-radio-opcion");

  const input = document.createElement("input");
  input.type = "radio";
  input.name = nombreGrupo;
  input.value = valor;
  input.checked = avancePlanificacionSeleccionada === valor;
  input.onchange = () => cambiarAvancePlanificacion(input.value);

  const span = document.createElement("span");
  span.textContent = texto;

  label.append(input);
  label.append(span);
  return label;
}

function renderizarSelectorAvancePlanificacion() {
  if (!planificacionSemestres.length) return null;

  const fieldset = document.createElement("fieldset");
  fieldset.classList.add("avance-selector-planificacion");

  const legend = document.createElement("legend");
  legend.textContent = "Ver avance";
  fieldset.append(legend);

  const opciones = document.createElement("div");
  opciones.classList.add("avance-radio-opciones");
  const nombreGrupo = "avance-planificacion";
  opciones.append(crearRadioAvancePlanificacion(nombreGrupo, AvancePlanificacion.ACTUAL, "Actual"));
  planificacionSemestres.forEach((semestrePlanificado, indiceSemestre) => {
    opciones.append(crearRadioAvancePlanificacion(
      nombreGrupo,
      valorAvancePlanificacionIndice(indiceSemestre),
      `Hasta "${textoResumenPeriodoPlanificado(semestrePlanificado, indiceSemestre)}"`
    ));
  });

  fieldset.append(opciones);
  return fieldset;
}

function limitarPorcentajeAvance(actual, requerido) {
  if (requerido <= 0) return 100;
  return Math.min(100, Math.max(0, (actual / requerido) * 100));
}

function crearBarraProgresoAvance(actual, requerido) {
  const barra = document.createElement("span");
  barra.classList.add("avance-barra");
  barra.setAttribute("aria-hidden", "true");

  const valor = document.createElement("span");
  valor.classList.add("avance-barra-valor");
  valor.style.width = `${limitarPorcentajeAvance(actual, requerido)}%`;
  barra.append(valor);

  return barra;
}

function obtenerMateriasDeArea(area, hechas) {
  return Materias.filter(materia =>
    materiaAportaEnArea(materia, area) && historialExoneradas.has(materia.nombre) === hechas &&
    (hechas || !tieneCreditosDeAlternativaCurricular(materia.nombre, historialExoneradas))
  );
}

function crearListaMateriasAreaAvance(area, hechas) {
  const lista = document.createElement("div");
  lista.classList.add("avance-materias-area-lista");

  const materias = obtenerMateriasDeArea(area, hechas).sort((a, b) => a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
  if (!materias.length) {
    lista.append(crearLinea("Sin materias."));
    return lista;
  }

  materias.forEach((materia) => {
    const linea = crearLinea(`-${materia.nombreCompleto}`);
    linea.classList.add("avance-materia-area-linea");
    lista.append(linea);
  });

  return lista;
}

function crearDetalleMateriasAreaAvance(area) {
  const detalle = document.createElement("details");
  detalle.classList.add("avance-materias-area");

  const summary = document.createElement("summary");
  summary.textContent = `Materias de ${TraduccionBloqueCreditos[area] ?? "esta área"}`;
  detalle.append(summary);

  const contenido = document.createElement("div");
  contenido.classList.add("avance-materias-area-contenido");
  if (!avanceSoloFaltantes) {
    contenido.append(crearLineaAreaSubrayada("Materias ya hechas"));
    contenido.append(crearListaMateriasAreaAvance(area, true));
  }
  contenido.append(crearLineaAreaSubrayada("Materias pendientes del área"));
  contenido.append(crearListaMateriasAreaAvance(area, false));
  detalle.append(contenido);

  return detalle;
}

function crearFilaRequisitoAvance(nombre, actual, requerido, area = null, desplegable = false) {
  const fila = document.createElement(desplegable ? "button" : "div");
  if (desplegable) fila.type = "button";
  fila.classList.add("avance-requisito");
  const tieneMinimo = Number.isFinite(requerido);
  if (!tieneMinimo) {
    fila.classList.add("sin-minimo");
  } else if (actual >= requerido) {
    fila.classList.add("cumplido");
  }

  const cabecera = document.createElement("span");
  cabecera.classList.add("avance-requisito-cabecera");

  const titulo = document.createElement("span");
  titulo.textContent = nombre;

  const creditos = document.createElement("span");
  creditos.classList.add("avance-requisito-creditos");
  creditos.textContent = tieneMinimo ? `${actual}/${requerido}` : `${actual} créditos`;

  cabecera.append(titulo);
  cabecera.append(creditos);
  fila.append(cabecera);
  if (tieneMinimo) {
    fila.append(crearBarraProgresoAvance(actual, requerido));
    const detalle = document.createElement("span");
    detalle.classList.add("avance-requisito-detalle");
    detalle.textContent = actual >= requerido ? "Cumplido" : `Faltan ${requerido - actual} créditos`;
    fila.append(detalle);
  }
  if (area) {
    fila.append(crearDetalleMateriasAreaAvance(area));
  }

  return fila;
}

function filtrarFilasFaltantesAvance(filas) {
  return avanceSoloFaltantes ? filas.filter((fila) => !fila.matches(".cumplido, .sin-minimo")) : filas;
}

function crearBloqueAvance(titulo, filas) {
  const bloque = document.createElement("section");
  bloque.classList.add("avance-bloque");

  const encabezado = document.createElement("h3");
  encabezado.textContent = titulo;
  bloque.append(encabezado);

  const filasVisibles = filas.filter(Boolean);
  if (filasVisibles.length) {
    filasVisibles.forEach((fila) => bloque.append(fila));
  } else {
    bloque.append(crearLinea("Sin faltantes."));
  }
  return bloque;
}

function crearGrupoRequisitosAvance(idGrupo, nombre, actual, requerido, filasMateria) {
  const filasMateriaVisibles = filtrarFilasFaltantesAvance(filasMateria);
  if (avanceSoloFaltantes && (!Number.isFinite(requerido) || actual >= requerido) && !filasMateriaVisibles.length) return null;

  const grupo = document.createElement("div");
  grupo.classList.add("avance-grupo");
  const filaGrupo = crearFilaRequisitoAvance(nombre, actual, requerido, null, filasMateriaVisibles.length > 0);
  filaGrupo.classList.add("avance-requisito-grupo");
  grupo.append(filaGrupo);

  if (filasMateriaVisibles.length) {
    const materias = document.createElement("div");
    materias.id = `avance-subareas-${idGrupo}`;
    materias.classList.add("avance-subrequisitos");
    filasMateriaVisibles.forEach((fila) => materias.append(fila));
    grupo.append(materias);

    filaGrupo.setAttribute("aria-controls", materias.id);
    const actualizarDespliegue = () => {
      materias.hidden = avanceGruposPlegados.has(idGrupo);
      filaGrupo.setAttribute("aria-expanded", String(!materias.hidden));
    };
    actualizarDespliegue();
    filaGrupo.addEventListener("click", () => {
      if (materias.hidden) avanceGruposPlegados.delete(idGrupo);
      else avanceGruposPlegados.add(idGrupo);
      actualizarDespliegue();
      guardarLocalStorage(LocalStorageNombres.avanceGruposPlegados, JSON.stringify([...avanceGruposPlegados]));
    });
  }

  return grupo;
}

function obtenerNombreMateriaCurriculo(codigoMateria) {
  return materiasPorNombre.get(codigoMateria)?.nombreCompleto ?? codigoMateria;
}

function requisitoCurriculoCumplido(requisito) {
  return requisito.opciones.some((opcion) => (
    opcion.every((codigoMateria) => historialExoneradas.has(codigoMateria))
  ));
}

function describirOpcionCurriculo(opcion) {
  return opcion.map(obtenerNombreMateriaCurriculo).join(" + ");
}

function describirRequisitoCurriculo(requisito) {
  return requisito.opciones.map(describirOpcionCurriculo).join(" o ") || requisito.nombre;
}

function crearFilaCurriculoAvance(requisito) {
  const cumplido = requisitoCurriculoCumplido(requisito);
  const fila = document.createElement("div");
  fila.classList.add("avance-curriculo-item");
  if (cumplido) {
    fila.classList.add("cumplido");
  }

  const estado = document.createElement("span");
  estado.classList.add("avance-curriculo-estado");
  estado.textContent = requisito.opciones.length ? (cumplido ? "OK" : "Pendiente") : "Sin ficha";

  const contenido = document.createElement("div");
  contenido.classList.add("avance-curriculo-contenido");

  contenido.textContent = describirRequisitoCurriculo(requisito);
  fila.append(estado);
  fila.append(contenido);
  return fila;
}

function crearGruposCreditos1997(requisitos) {
  const filasBasicas = [];
  if (Number.isFinite(requisitos.matematica)) {
    filasBasicas.push(crearFilaRequisitoAvance("Matemática", creditosBloque.creditosEnM, requisitos.matematica, BloqueCreditos.creditosEnM));
  }
  if (Number.isFinite(requisitos.cienciasExperimentales)) {
    filasBasicas.push(crearFilaRequisitoAvance("Ciencias Experimentales", creditosBloque.creditosEnCE, requisitos.cienciasExperimentales, BloqueCreditos.creditosEnCE));
  }

  const filasBasicoTecnologicas = obtenerMinimosAreasBasicoTecnologicas(requisitos).map((requisito) => (
    crearFilaRequisitoAvance(requisito.nombre, creditosBloque[requisito.area], requisito.requerido, requisito.area)
  ));
  if (Number.isFinite(requisitos.adicionalesBasicoTecnologicas)) {
    filasBasicoTecnologicas.push(crearFilaRequisitoAvance(
      "Asignaturas del grupo: optativas o necesarias",
      calcularCreditosAdicionalesBasicoTecnologicas(requisitos),
      requisitos.adicionalesBasicoTecnologicas
    ));
  }

  const gruposCreditos = [
    crearGrupoRequisitosAvance(
      "basicas",
      "Grupo de materias básicas",
      calcularCreditosBasicas(),
      requisitos.basicas,
      filasBasicas
    ),
    crearGrupoRequisitosAvance(
      "basicoTecnologicas",
      "Grupo básico tecnológicas, técnicas y actividades integradoras",
      calcularCreditosBasicoTecnologicas(),
      requisitos.basicoTecnologicas,
      filasBasicoTecnologicas
    ),
  ];

  if (Number.isFinite(requisitos.complementarias)) {
    gruposCreditos.push(crearGrupoRequisitosAvance(
      "complementarias",
      "Grupo de materias complementarias",
      creditosBloque.creditosEnCHS,
      requisitos.complementarias,
      Number.isFinite(requisitos.humanasSociales)
        ? [crearFilaRequisitoAvance("Ciencias Humanas y Sociales", creditosBloque.creditosEnCHS, requisitos.humanasSociales, BloqueCreditos.creditosEnCHS)]
        : []
    ));
  }

  return gruposCreditos;
}

function crearGruposCreditos2025(requisitos) {
  return GruposCreditos2025.map(({ id, nombre, areas }) => {
    const totalGrupo = areas.reduce((total, area) => total + creditosBloque[area], 0);
    const filas = areas.map(area => crearFilaRequisitoAvance(
      TraduccionBloqueCreditos[area], creditosBloque[area], requisitos[area], area
    ));
    return crearGrupoRequisitosAvance(id, nombre, totalGrupo, requisitos[id], filas);
  });
}

function renderizarContenidoAvance(contenedor) {
  const configuracion = obtenerConfiguracionAvance();
  const { requisitos, curriculo } = configuracion;
  const plan2025 = plan2025Seleccionado();
  const totalCreditos = creditosBloque.Total;
  const totalRequerido = requisitos.total;

  const titulo = document.createElement("div");
  titulo.classList.add("titulo-popup");
  titulo.textContent = `Avance para ${configuracion.nombre} (Plan ${plan2025 ? "2025" : "1997"})`;
  contenedor.append(titulo);

  const resumen = document.createElement("section");
  resumen.classList.add("avance-resumen");
  const porcentaje = Math.floor(limitarPorcentajeAvance(totalCreditos, totalRequerido));
  const faltanCreditos = Math.max(0, totalRequerido - totalCreditos);
  const barraTotalCreditos = crearBarraProgresoAvance(totalCreditos, totalRequerido);
  barraTotalCreditos.classList.add("avance-barra-total");
  resumen.append(crearLinea(`Créditos totales: ${totalCreditos}/${totalRequerido} (${porcentaje}%)`));
  resumen.append(barraTotalCreditos);
  resumen.append(crearLinea(faltanCreditos ? `Faltan ${faltanCreditos} créditos para el mínimo total.` : "Ya alcanzaste los créditos totales mínimos."));
  if (plan2025) {
    const sinCreditos = contarMateriasSinCreditosPublicados(historialExoneradas);
    if (sinCreditos) resumen.append(crearLinea(sinCreditos === 1
      ? "Falta confirmar el aporte de 1 materia exonerada al Plan 2025."
      : `Falta confirmar el aporte de ${sinCreditos} materias exoneradas al Plan 2025.`));
  }
  const tituloCurricular = plan2025 ? "Requisitos curriculares confirmados" : "Unidades curriculares necesarias";
  if (curriculo.length) {
    const cumplidos = curriculo.filter(requisitoCurriculoCumplido).length;
    const conFicha = curriculo.filter(requisito => requisito.opciones.length).length;
    const etiqueta = plan2025 ? "Unidades requeridas exoneradas" : "Unidades curriculares necesarias cumplidas";
    resumen.append(crearLinea(`${etiqueta}: ${cumplidos}/${conFicha}${plan2025 ? " con ficha" : ""}`));
  }
  contenedor.append(resumen);
  const gruposCreditos = plan2025 ? crearGruposCreditos2025(requisitos) : crearGruposCreditos1997(requisitos);
  contenedor.append(crearBloqueAvance("Créditos requeridos", gruposCreditos));
  if (!curriculo.length) return;

  const filasCurriculo = curriculo.map(crearFilaCurriculoAvance);
  contenedor.append(crearBloqueAvance(tituloCurricular, filtrarFilasFaltantesAvance(filasCurriculo)));
}

function renderizarAvance() {
  normalizarYGuardarPlanificacion();
  asegurarAvancePlanificacionValida();
  const contenedor = document.getElementById(idVistaAvance);
  contenedor.innerHTML = "";

  const selectorPlanificacion = renderizarSelectorAvancePlanificacion();
  if (selectorPlanificacion) {
    contenedor.append(selectorPlanificacion);
  }

  const indicePlanificacion = obtenerIndiceAvancePlanificacion(avancePlanificacionSeleccionada);
  if (indicePlanificacion === null) {
    renderizarContenidoAvance(contenedor);
    return;
  }

  const contexto = obtenerContextoPlanificacion(indicePlanificacion + 1);
  ejecutarConEstadoTemporal(
    contexto.aprobadas,
    contexto.exoneradas,
    planificacionUsaEstadoActual,
    () => renderizarContenidoAvance(contenedor)
  );
}

function renderizarAvanceSiActivo() {
  if (vistaAvanceActiva) {
    renderizarAvance();
  }
}

function materiaAportaEnArea(materia, areaBuscada) {
  return obtenerAportesMateria(materia).some(({ area }) => area === areaBuscada);
}

function calcularHTMLIndicarPrevias(regla) {
  if (!regla) return;
  let elementoSalida = document.createElement("div");
  elementoSalida.classList.add("rectangulo");
  if (regla.tipo === "predicado") {
    if (evaluarRegla(regla).cumple){
      elementoSalida.classList.add("tachado");
    }
    elementoSalida.textContent = regla.mensajeFalta;
  }
  if (regla.tipo === "todas") {
    let tituloSalida = document.createElement("div");
    tituloSalida.innerText = "Debe cumplir todo lo siguiente";
    tituloSalida.classList.add("titulo-popup");
    elementoSalida.append(tituloSalida);
    regla.reglas.forEach( (reglaActual) => { 
      elementoSalida.append(calcularHTMLIndicarPrevias(reglaActual)); 
    } );
  }
  if (regla.tipo === "alguna") {
    let tituloSalida = document.createElement("div");
    tituloSalida.innerText = "Debe cumplir alguna de las siguientes opciones";
    tituloSalida.classList.add("titulo-popup");
    elementoSalida.append(tituloSalida)
    let opcionNumero = 1;
    regla.reglas.forEach( (reglaActual) => { 
      let tituloOpcion = document.createElement("div");
      tituloOpcion.innerText = `Opción ${opcionNumero}`;
      opcionNumero++;
      tituloOpcion.classList.add("subrayado");
      elementoSalida.append(tituloOpcion);
      elementoSalida.append(calcularHTMLIndicarPrevias(reglaActual)); 
    } );
  }
  if (regla.tipo === "negar") {
    let tituloSalida = document.createElement("div");
    tituloSalida.innerText = "No cumplir lo siguiente";
    tituloSalida.classList.add("titulo-popup");
    elementoSalida.append(tituloSalida);
    elementoSalida.append(calcularHTMLIndicarPrevias(regla.regla)); 
  }
  return elementoSalida;
}

function verRespuestas() {  
  openPopup(idPopupRespuestas);
}

function guardarPlanificacion() {
  guardarLocalStorage(LocalStorageNombres.planificacionSemestres, JSON.stringify(planificacionSemestres));
  guardarLocalStorage(LocalStorageNombres.planificacionUsaEstadoActual, JSON.stringify(planificacionUsaEstadoActual));
  guardarLocalStorage(LocalStorageNombres.planificacionExoneradasBase, JSON.stringify(Array.from(planificacionExoneradasBase.values())));
  programarGuardadoFirebase();
}

function cargarPlanificacionDesdeStorage() {
  const planificacion = leerJsonLocalStorage(LocalStorageNombres.planificacionSemestres, []);
  const exoneradasBase = leerJsonLocalStorage(LocalStorageNombres.planificacionExoneradasBase, []);
  planificacionSemestres = Array.isArray(planificacion) ? planificacion : [];
  planificacionUsaEstadoActual = leerJsonLocalStorage(LocalStorageNombres.planificacionUsaEstadoActual, true) !== false;
  planificacionExoneradasBase = new Set(Array.isArray(exoneradasBase) ? exoneradasBase : []);
}

function esPeriodoExamenesPlanificado(periodo) {
  return periodo === PeriodoPlanificado.EXAMENES;
}

function normalizarSemestrePlanificado(semestre) {
  if (esPeriodoExamenesPlanificado(semestre)) return PeriodoPlanificado.EXAMENES;
  return semestre === Semestre.SEGUNDO ? Semestre.SEGUNDO : Semestre.PRIMERO;
}

function textoSemestrePlanificado(semestre) {
  if (esPeriodoExamenesPlanificado(semestre)) return "Período de exámenes";
  return semestre === Semestre.SEGUNDO ? "Semestre Par" : "Semestre Impar";
}

function tituloPeriodoPlanificado(semestre) {
  if (esPeriodoExamenesPlanificado(semestre)) return "Período de exámenes";
  return "Semestre";
}

function normalizarNombrePeriodoPlanificado(nombre) {
  return typeof nombre === "string" ? nombre.trim().slice(0, 80) : "";
}

function nombrePeriodoPlanificado(semestrePlanificado) {
  return semestrePlanificado.nombrePersonalizado || tituloPeriodoPlanificado(semestrePlanificado.semestre);
}

function textoResumenPeriodoPlanificado(semestrePlanificado, indiceSemestre) {
  const materiasPlanificadas = Array.isArray(semestrePlanificado.materias) ? semestrePlanificado.materias : [];
  const cantidadMaterias = materiasPlanificadas.length;
  const exoneradasPeriodo = obtenerNombresExoneradasPlanificadas(materiasPlanificadas, semestrePlanificado.semestre);
  const contexto = obtenerContextoPlanificacion(indiceSemestre + 1);
  let cantidadCreditos = calcularCreditosMaterias(exoneradasPeriodo);
  if (!plan2025Seleccionado() && contexto.exoneradas.has("HMA") && contexto.exoneradas.has("LG") &&
      exoneradasPeriodo.some(nombre => nombre === "HMA" || nombre === "LG")) {
    cantidadCreditos -= calcularCreditosMateria(materiasPorNombre.get("HMA"));
  }
  const totalCreditos = calcularCreditosDelContextoPlanificado(contexto);
  const unidad = cantidadMaterias === 1 ? "materia" : "materias";
  const etiqueta = contarMateriasSinCreditosPublicados(exoneradasPeriodo) ? "créditos confirmados" : "créditos";
  const total = contarMateriasSinCreditosPublicados(contexto.exoneradas) ? "total confirmado" : "total";
  return `${nombrePeriodoPlanificado(semestrePlanificado)} (${cantidadMaterias} ${unidad}, ${cantidadCreditos} ${etiqueta}, ${total} ${totalCreditos})`;
}

function materiaSeDictaEnSemestrePlanificado(materia, semestre) {
  if (!materia) return false;
  if (esPeriodoExamenesPlanificado(semestre)) return true;
  return !materia.dejoDeDictarse && (materia.semestre === Semestre.AMBOS || materia.semestre === semestre);
}

function indicarMateriaFueraDeSemestre(boton, materia, semestre) {
  if (materiaSeDictaEnSemestrePlanificado(materia, semestre)) return;
  boton.classList.add("materia-fuera-semestre");
  boton.title = materia.dejoDeDictarse ? "Esta materia dejó de dictarse." : "Fuera del semestre seleccionado.";
}

function obtenerNombreMateriaPlanificada(materiaPlanificada) {
  return typeof materiaPlanificada === "string" ? materiaPlanificada : materiaPlanificada?.nombre;
}

function resultadosDisponibles(materia, semestre) {
  if (!materia) return [HABILITADA];
  if (esPeriodoExamenesPlanificado(semestre)) {
    return materia.evaluacion.examenEnPeriodo ? [HABILITADA, EXONERADA] : [HABILITADA];
  }
  return materia.evaluacion.semestre;
}

function resultadosSeleccionablesEnPlan(materia, semestre) {
  const opciones = resultadosDisponibles(materia, semestre);
  const alternativa = AlternativaCurricularPorNombre[materia.nombre];
  if (!alternativa) return opciones;
  const creditosAsignados = obtenerExoneradasBasePlanificacion().has(alternativa) ||
    planificacionSemestres.some(periodo => obtenerNombresExoneradasPlanificadas(periodo.materias, periodo.semestre).includes(alternativa));
  return creditosAsignados ? opciones.filter(resultado => resultado !== EXONERADA) : opciones;
}

function obtenerResultadoMateriaPlanificada(materiaPlanificada, semestre) {
  const materia = materiasPorNombre.get(obtenerNombreMateriaPlanificada(materiaPlanificada));
  const opciones = resultadosDisponibles(materia, semestre);
  const resultado = typeof materiaPlanificada === "string" ? EXONERADA : materiaPlanificada?.resultado;
  if (opciones.includes(resultado)) return resultado;
  if (resultado === CURSO && !esPeriodoExamenesPlanificado(semestre) && aprobarCursoExoneraMateria(materia)) return EXONERADA;
  // Un semestre antiguo podía marcar como completa una materia que exige examen posterior.
  if (resultado === EXONERADA && opciones.includes(CURSO)) return CURSO;
  return HABILITADA;
}

function crearMateriaPlanificada(nombreMateria, semestre, resultado = ResultadoPlanificado.HABILITADA) {
  return {
    nombre: nombreMateria,
    resultado: obtenerResultadoMateriaPlanificada({ nombre: nombreMateria, resultado }, semestre)
  };
}

function normalizarMateriaPlanificada(materiaPlanificada, semestre) {
  const nombre = obtenerNombreMateriaPlanificada(materiaPlanificada);
  if (!nombre) return null;
  return crearMateriaPlanificada(nombre, semestre, obtenerResultadoMateriaPlanificada(materiaPlanificada, semestre));
}

function obtenerEquivalenciasExoneradasPlanificadas() {
  const equivalentesExoneradas = new Set();
  const equivalentesAExcluir = new Set();
  const aprobadasBase = obtenerAprobadasBasePlanificacion();
  const exoneradasBase = obtenerExoneradasBasePlanificacion();

  for (let indicePeriodo = planificacionSemestres.length - 1; indicePeriodo >= 0; indicePeriodo--) {
    const periodo = planificacionSemestres[indicePeriodo];
    const materias = Array.isArray(periodo?.materias) ? periodo.materias : [];
    for (let indiceMateria = materias.length - 1; indiceMateria >= 0; indiceMateria--) {
      const materiaPlanificada = materias[indiceMateria];
      const nombreMateria = obtenerNombreMateriaPlanificada(materiaPlanificada);
      const nombreEquivalente = obtenerNombreMateriaEquivalente(nombreMateria);
      const materia = encontrarMateriaPorNombre(nombreMateria);
      if (
        !nombreEquivalente ||
        !materia ||
        equivalentesAExcluir.has(nombreMateria) ||
        obtenerResultadoMateriaPlanificada(materiaPlanificada, periodo?.semestre) !== ResultadoPlanificado.EXONERADA
      ) {
        continue;
      }
      if (esPeriodoExamenesPlanificado(periodo?.semestre)) {
        const tieneCursoPrevio = aprobadasBase.has(nombreMateria) || planificacionSemestres
          .slice(0, indicePeriodo)
          .some((periodoPrevio) => (
            Array.isArray(periodoPrevio?.materias) && periodoPrevio.materias.some((materiaPrevia) => (
              obtenerNombreMateriaPlanificada(materiaPrevia) === nombreMateria &&
              obtenerResultadoMateriaPlanificada(materiaPrevia, periodoPrevio?.semestre) === ResultadoPlanificado.CURSO
            ))
          ));
        if (exoneradasBase.has(nombreMateria) || (!materia.esLibre && !tieneCursoPrevio)) {
          continue;
        }
      }
      equivalentesExoneradas.add(nombreMateria);
      equivalentesAExcluir.add(nombreEquivalente);
    }
  }

  return { equivalentesExoneradas, equivalentesAExcluir };
}

function filtrarMateriasEquivalentesPorExoneracion(materias = [], equivalentesAExcluir = new Set()) {
  return materias.filter((materiaPlanificada) => (
    !equivalentesAExcluir.has(obtenerNombreMateriaPlanificada(materiaPlanificada))
  ));
}

function obtenerNombresMateriasPlanificadas(materias = []) {
  return materias.map(obtenerNombreMateriaPlanificada).filter(Boolean);
}

function obtenerNombresExoneradasPlanificadas(materias = [], semestre) {
  return materias
    .filter((materiaPlanificada) => obtenerResultadoMateriaPlanificada(materiaPlanificada, semestre) === ResultadoPlanificado.EXONERADA)
    .map(obtenerNombreMateriaPlanificada)
    .filter(Boolean);
}

function aplicarMateriaAlContextoPlanificacion(materiaPlanificada, semestre, aprobadas, exoneradas, yaConsideradas) {
  const nombreMateria = obtenerNombreMateriaPlanificada(materiaPlanificada);
  if (!nombreMateria) return;
  const resultado = obtenerResultadoMateriaPlanificada(materiaPlanificada, semestre);
  if (resultado === ResultadoPlanificado.CURSO || resultado === ResultadoPlanificado.EXONERADA) {
    aprobadas.add(nombreMateria);
  }
  if (resultado === ResultadoPlanificado.EXONERADA) {
    const nombreEquivalente = obtenerNombreMateriaEquivalente(nombreMateria);
    if (nombreEquivalente) {
      aprobadas.delete(nombreEquivalente);
      exoneradas.delete(nombreEquivalente);
    }
    exoneradas.add(nombreMateria);
  }
  yaConsideradas?.add(nombreMateria);
}

function ejecutarConEstadoTemporal(aprobadas, exoneradas, incluirCreditosActuales, callback) {
  const historialAprobadasAnterior = historialAprobadas;
  const historialExoneradasAnterior = historialExoneradas;
  const creditosBloqueAnterior = { ...creditosBloque };
  historialAprobadas = new Set(aprobadas);
  historialExoneradas = new Set(exoneradas);
  if (incluirCreditosActuales) {
    calcularCreditos();
  } else {
    calcularCreditosSinCreditosManuales();
  }
  try {
    return callback();
  } finally {
    historialAprobadas = historialAprobadasAnterior;
    historialExoneradas = historialExoneradasAnterior;
    creditosBloque = creditosBloqueAnterior;
  }
}

function obtenerEstadoTemporalValido(aprobadas, exoneradas, incluirCreditosActuales) {
  return ejecutarConEstadoTemporal(aprobadas, exoneradas, incluirCreditosActuales, () => {
    reconstruyoEstadoValido(incluirCreditosActuales);
    return {
      aprobadas: new Set(historialAprobadas),
      exoneradas: new Set(historialExoneradas),
    };
  });
}

function materiaHabilitadaParaPlan(materia, aprobadas, exoneradas, incluirCreditosActuales = true) {
  if (!materia || tieneCreditosDeAlternativaCurricular(materia.nombre, exoneradas)) return false;
  return ejecutarConEstadoTemporal(aprobadas, exoneradas, incluirCreditosActuales, () =>
    evaluarRegla(materia.reglaHabilitacion).cumple && evaluarRegla(materia.reglaParaIniciarCurso).cumple
  );
}

function materiaHabilitadaParaExamen(materia, aprobadas, exoneradas, incluirCreditosActuales = true) {
  if (!materia?.evaluacion.examenEnPeriodo || tieneCreditosDeAlternativaCurricular(materia.nombre, exoneradas)) return false;
  const tieneCurso = aprobadas.has(materia.nombre) || exoneradas.has(materia.nombre);
  if (!materia.esLibre && !tieneCurso) return false;
  // Si se omite la regla de examen, se hereda la del curso. Un null explícito indica que no hay previas adicionales.
  const regla = materia.reglaExamen === undefined ? materia.reglaHabilitacion : materia.reglaExamen;
  return ejecutarConEstadoTemporal(aprobadas, exoneradas, incluirCreditosActuales, () =>
    evaluarRegla(regla).cumple
  );
}

function obtenerAprobadasBasePlanificacion() {
  if (planificacionUsaEstadoActual) return new Set(historialAprobadas);
  return new Set(planificacionExoneradasBase);
}

function obtenerExoneradasBasePlanificacion() {
  if (planificacionUsaEstadoActual) return new Set(historialExoneradas);
  return new Set(planificacionExoneradasBase);
}

function normalizarExoneradasBasePlanificacion() {
  if (planificacionUsaEstadoActual) return;
  const estadoValido = obtenerEstadoTemporalValido(
    planificacionExoneradasBase,
    planificacionExoneradasBase,
    false
  );
  planificacionExoneradasBase = estadoValido.exoneradas;
}

function obtenerContextoPlanificacion(indiceSemestre, incluirEquivalenciasFuturas = false) {
  let aprobadas = obtenerAprobadasBasePlanificacion();
  let exoneradas = obtenerExoneradasBasePlanificacion();
  exoneradas.forEach((nombreMateria) => aprobadas.add(nombreMateria));
  const yaConsideradas = new Set([...aprobadas, ...exoneradas]);
  if (incluirEquivalenciasFuturas) {
    const { equivalentesExoneradas } = obtenerEquivalenciasExoneradasPlanificadas();
    equivalentesExoneradas.forEach((nombreMateria) => {
      aprobadas.add(nombreMateria);
      exoneradas.add(nombreMateria);
      yaConsideradas.add(nombreMateria);
    });
  }
  let estadoValido = obtenerEstadoTemporalValido(aprobadas, exoneradas, planificacionUsaEstadoActual);
  aprobadas = estadoValido.aprobadas;
  exoneradas = estadoValido.exoneradas;

  for (let i = 0; i < indiceSemestre; i++) {
    const semestrePlanificado = planificacionSemestres[i];
    (semestrePlanificado?.materias ?? []).forEach((materiaPlanificada) => {
      aplicarMateriaAlContextoPlanificacion(materiaPlanificada, semestrePlanificado?.semestre, aprobadas, exoneradas, yaConsideradas);
    });
    estadoValido = obtenerEstadoTemporalValido(aprobadas, exoneradas, planificacionUsaEstadoActual);
    aprobadas = estadoValido.aprobadas;
    exoneradas = estadoValido.exoneradas;
  }

  return { aprobadas, exoneradas, yaConsideradas };
}

function normalizarPlanificacionUnaVez() {
  const planificacionNormalizada = [];
  let aprobadas = obtenerAprobadasBasePlanificacion();
  let exoneradas = obtenerExoneradasBasePlanificacion();
  exoneradas.forEach((nombreMateria) => aprobadas.add(nombreMateria));
  const yaConsideradas = new Set([...aprobadas, ...exoneradas]);
  const incluirCreditosActuales = planificacionUsaEstadoActual;

  planificacionSemestres.forEach((semestrePlanificado) => {
    const semestre = normalizarSemestrePlanificado(semestrePlanificado?.semestre);
    const esExamen = esPeriodoExamenesPlanificado(semestre);
    const habilitada = esExamen ? materiaHabilitadaParaExamen : materiaHabilitadaParaPlan;
    const materias = Array.isArray(semestrePlanificado?.materias) ? semestrePlanificado.materias : [];
    const materiasValidas = [];
    const nombresValidos = new Set();
    const creditosAsignados = new Set(exoneradas);

    materias.forEach((materiaPlanificada) => {
      const materiaNormalizada = normalizarMateriaPlanificada(materiaPlanificada, semestre);
      const nombreMateria = materiaNormalizada?.nombre;
      const materia = encontrarMateriaPorNombre(nombreMateria);
      if (!materia || nombresValidos.has(nombreMateria)) {
        return;
      }
      const pendiente = esExamen ? !exoneradas.has(nombreMateria) : !yaConsideradas.has(nombreMateria);
      const materiaValidaParaPeriodo = pendiente &&
        habilitada(materia, aprobadas, exoneradas, incluirCreditosActuales);
      if (!materiaValidaParaPeriodo) {
        return;
      }
      if (materiaNormalizada.resultado === ResultadoPlanificado.EXONERADA) {
        if (tieneCreditosDeAlternativaCurricular(nombreMateria, creditosAsignados)) {
          if (!obtenerNombreMateriaEquivalente(nombreMateria)) return;
          // En planes guardados antes podían figurar dos equivalentes con créditos en el mismo período.
          materiaNormalizada.resultado = resultadosDisponibles(materia, semestre).includes(CURSO) ? CURSO : HABILITADA;
        } else {
          creditosAsignados.add(nombreMateria);
        }
      }
      materiasValidas.push(materiaNormalizada);
      nombresValidos.add(nombreMateria);
    });

    materiasValidas.forEach((materiaPlanificada) => {
      aplicarMateriaAlContextoPlanificacion(materiaPlanificada, semestre, aprobadas, exoneradas, yaConsideradas);
    });
    const estadoPosterior = obtenerEstadoTemporalValido(
      aprobadas,
      exoneradas,
      incluirCreditosActuales
    );
    aprobadas = estadoPosterior.aprobadas;
    exoneradas = estadoPosterior.exoneradas;

    planificacionNormalizada.push({
      semestre,
      nombrePersonalizado: normalizarNombrePeriodoPlanificado(semestrePlanificado?.nombrePersonalizado),
      materias: materiasValidas,
      abierto: semestrePlanificado?.abierto !== false,
      elegirMateriasAbierto: semestrePlanificado?.elegirMateriasAbierto === true,
      mostrarMateriasNoDictadas: semestrePlanificado?.mostrarMateriasNoDictadas === true,
      mostrarOpcionales: semestrePlanificado?.mostrarOpcionales !== false,
    });
  });

  planificacionSemestres = planificacionNormalizada;
}

function normalizarPlanificacion() {
  let planificacionAnterior;
  do {
    planificacionAnterior = JSON.stringify(planificacionSemestres);
    normalizarPlanificacionUnaVez();
  } while (JSON.stringify(planificacionSemestres) !== planificacionAnterior);
}

function normalizarYGuardarPlanificacion() {
  normalizarExoneradasBasePlanificacion();
  normalizarPlanificacion();
  guardarPlanificacion();
}

function obtenerMateriasDisponiblesParaPlan(indiceSemestre) {
  const semestrePlanificado = planificacionSemestres[indiceSemestre];
  const seleccionadasActuales = new Set(obtenerNombresMateriasPlanificadas(semestrePlanificado?.materias ?? []));
  const exoneradasEnPeriodo = new Set(obtenerNombresExoneradasPlanificadas(semestrePlanificado?.materias, semestrePlanificado?.semestre));
  const { aprobadas, exoneradas, yaConsideradas } = obtenerContextoPlanificacion(indiceSemestre);
  const esExamen = esPeriodoExamenesPlanificado(semestrePlanificado?.semestre);
  const habilitada = esExamen ? materiaHabilitadaParaExamen : materiaHabilitadaParaPlan;

  return Materias.filter((materia) => (
    !seleccionadasActuales.has(materia.nombre) &&
    !tieneCreditosDeAlternativaCurricular(materia.nombre, exoneradasEnPeriodo) &&
    (esExamen ? !exoneradas.has(materia.nombre) : !yaConsideradas.has(materia.nombre)) &&
    habilitada(materia, aprobadas, exoneradas, planificacionUsaEstadoActual)
  )).sort((materia1, materia2) => materia1.nombreCompleto.localeCompare(materia2.nombreCompleto));
}

function crearBotonPlanificador(texto, color, onClick, ariaLabel = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("boton-planificador");
  button.textContent = texto;
  button.style.background = color;
  button.onclick = onClick;
  if (ariaLabel) {
    button.setAttribute("aria-label", ariaLabel);
  }
  return button;
}

function cambiarUsoEstadoActualPlanificacion(usarEstadoActual) {
  planificacionUsaEstadoActual = usarEstadoActual;
  renderizarPlanificacion();
}

function renderizarToggleEstadoPlanificador() {
  const container = document.createElement("div");
  container.classList.add("planificador-bloque", "container-item-config", "planificador-toggle-estado");

  const label = document.createElement("label");
  label.htmlFor = "toggle-estado-actual-planificador";
  label.textContent = "Usar estado actual";

  const switchLabel = document.createElement("label");
  switchLabel.classList.add("switch");

  const input = document.createElement("input");
  input.type = "checkbox";
  input.id = "toggle-estado-actual-planificador";
  input.classList.add("switch-input");
  input.checked = planificacionUsaEstadoActual;
  input.onchange = () => cambiarUsoEstadoActualPlanificacion(input.checked);

  const slider = document.createElement("span");
  slider.classList.add("switch-slider");
  slider.setAttribute("aria-hidden", "true");

  switchLabel.append(input);
  switchLabel.append(slider);
  container.append(label);
  container.append(switchLabel);

  return container;
}

function renderizarToggleMateriasNoDictadasPlanificador(indiceSemestre, mostrarMateriasNoDictadas) {
  const container = document.createElement("div");
  container.classList.add("container-item-config", "planificador-toggle-no-dictadas");

  const idToggle = `toggle-no-dictadas-planificador-${indiceSemestre}`;
  const label = document.createElement("label");
  label.htmlFor = idToggle;
  label.textContent = "Mostrar materias fuera del semestre";

  const switchLabel = document.createElement("label");
  switchLabel.classList.add("switch");

  const input = document.createElement("input");
  input.type = "checkbox";
  input.id = idToggle;
  input.classList.add("switch-input");
  input.checked = mostrarMateriasNoDictadas;
  input.onchange = () => {
    if (planificacionSemestres[indiceSemestre]) {
      planificacionSemestres[indiceSemestre].mostrarMateriasNoDictadas = input.checked;
      renderizarPlanificacion();
    }
  };

  const slider = document.createElement("span");
  slider.classList.add("switch-slider");
  slider.setAttribute("aria-hidden", "true");

  switchLabel.append(input);
  switchLabel.append(slider);
  container.append(label);
  container.append(switchLabel);

  return container;
}

function renderizarToggleOpcionalesPlanificador(indiceSemestre, mostrarOpcionales) {
  const container = document.createElement("div");
  container.classList.add("container-item-config", "planificador-toggle-opcionales");

  const idToggle = `toggle-opcionales-planificador-${indiceSemestre}`;
  const label = document.createElement("label");
  label.htmlFor = idToggle;
  label.textContent = "Mostrar opcionales";

  const switchLabel = document.createElement("label");
  switchLabel.classList.add("switch");

  const input = document.createElement("input");
  input.type = "checkbox";
  input.id = idToggle;
  input.classList.add("switch-input");
  input.checked = mostrarOpcionales;
  input.onchange = () => {
    if (planificacionSemestres[indiceSemestre]) {
      planificacionSemestres[indiceSemestre].mostrarOpcionales = input.checked;
      renderizarPlanificacion();
    }
  };

  const slider = document.createElement("span");
  slider.classList.add("switch-slider");
  slider.setAttribute("aria-hidden", "true");

  switchLabel.append(input);
  switchLabel.append(slider);
  container.append(label);
  container.append(switchLabel);

  return container;
}

function renderizarExoneradasPlanificador() {
  const detalles = document.createElement("details");
  detalles.classList.add("planificador-bloque");
  const aprobadasBase = obtenerAprobadasBasePlanificacion();
  const exoneradasBase = obtenerExoneradasBasePlanificacion();
  const incluirCreditosActuales = planificacionUsaEstadoActual;

  const resumen = document.createElement("summary");
  resumen.textContent = `Materias exoneradas (${exoneradasBase.size})`;
  detalles.append(resumen);

  const lista = document.createElement("div");
  lista.classList.add("planificador-lista-botones");

  Materias.forEach((materia) => {
    const estaExonerada = exoneradasBase.has(materia.nombre);
    const estaAprobada = aprobadasBase.has(materia.nombre);
    const habilitada = estaAprobada || materiaHabilitadaParaPlan(materia, aprobadasBase, exoneradasBase, incluirCreditosActuales);
    const color = estaExonerada ? colorExonerada : (estaAprobada ? colorAprobada : (habilitada ? colorHabilitada : colorDeshabilitada));
    const button = crearBotonPlanificador(textoBotonMateria(materia), color, () => toggleExoneradaPlanificador(materia.nombre));
    button.disabled = (!habilitada && !estaExonerada && !estaAprobada) ||
      tieneCreditosDeAlternativaCurricular(materia.nombre, exoneradasBase) ||
      (planificacionUsaEstadoActual && Boolean(materia.dictadoPrevisto) && !estaExonerada);
    lista.append(button);
  });

  detalles.append(lista);
  return detalles;
}

function crearSelectorSemestrePlanificado(indiceSemestre, semestreActual) {
  const select = document.createElement("select");
  select.classList.add("selector-planificador");
  select.setAttribute("aria-label", "Tipo de período planificado");

  [Semestre.PRIMERO, Semestre.SEGUNDO, PeriodoPlanificado.EXAMENES].forEach((semestre) => {
    const option = document.createElement("option");
    option.value = semestre;
    option.textContent = textoSemestrePlanificado(semestre);
    option.selected = semestre === semestreActual;
    select.append(option);
  });

  select.onchange = () => cambiarSemestrePlanificado(indiceSemestre, select.value);
  return select;
}

function crearInputNombrePeriodoPlanificado(indiceSemestre, nombreActual, onActualizarResumen) {
  const input = document.createElement("input");
  input.type = "text";
  input.classList.add("input-nombre-planificador");
  input.maxLength = 80;
  input.value = nombreActual;
  input.placeholder = "Nombre del período";
  input.setAttribute("aria-label", "Nombre del período planificado");
  input.oninput = () => {
    if (!planificacionSemestres[indiceSemestre]) return;
    planificacionSemestres[indiceSemestre].nombrePersonalizado = normalizarNombrePeriodoPlanificado(input.value);
    onActualizarResumen();
    guardarPlanificacion();
  };
  return input;
}

function obtenerColorResultadoPlanificado(resultado) {
  if (resultado === ResultadoPlanificado.CURSO) return colorAprobada;
  if (resultado === ResultadoPlanificado.EXONERADA) return colorExonerada;
  return colorHabilitada;
}

function renderizarSemestrePlanificado(semestrePlanificado, indiceSemestre) {
  const container = document.createElement("details");
  container.classList.add("planificador-semestre");
  container.open = semestrePlanificado.abierto !== false;
  container.ontoggle = () => {
    const periodo = planificacionSemestres[indiceSemestre];
    if (container.isConnected && periodo && periodo.abierto !== container.open) {
      periodo.abierto = container.open;
      guardarPlanificacion();
    }
  };

  const summary = document.createElement("summary");
  summary.classList.add("planificador-summary");
  const materiasPlanificadas = Array.isArray(semestrePlanificado.materias) ? semestrePlanificado.materias : [];
  const actualizarResumen = () => {
    summary.textContent = textoResumenPeriodoPlanificado(semestrePlanificado, indiceSemestre);
  };
  actualizarResumen();
  container.append(summary);

  const encabezado = document.createElement("div");
  encabezado.classList.add("planificador-encabezado");

  const botonEliminar = crearBotonPlanificador("Eliminar", colorDeshabilitada, () => eliminarSemestrePlanificado(indiceSemestre));
  encabezado.append(crearInputNombrePeriodoPlanificado(indiceSemestre, semestrePlanificado.nombrePersonalizado ?? "", actualizarResumen));
  encabezado.append(crearSelectorSemestrePlanificado(indiceSemestre, semestrePlanificado.semestre));
  if (indiceSemestre === 0 && planificacionUsaEstadoActual) {
    encabezado.append(crearBotonPlanificador("Aplicar al estado actual", colorAprobada, aplicarPrimerPeriodoPlanificadoAlEstadoActual));
  }
  encabezado.append(renderizarToggleOpcionalesPlanificador(
    indiceSemestre,
    semestrePlanificado.mostrarOpcionales !== false
  ));
  if (!esPeriodoExamenesPlanificado(semestrePlanificado.semestre)) {
    encabezado.append(renderizarToggleMateriasNoDictadasPlanificador(
      indiceSemestre,
      semestrePlanificado.mostrarMateriasNoDictadas === true
    ));
  }
  encabezado.append(botonEliminar);
  container.append(encabezado);

  container.append(crearLineaAreaSubrayada("Seleccionadas"));
  const seleccionadas = document.createElement("div");
  seleccionadas.classList.add("planificador-lista-botones");
  if (materiasPlanificadas.length === 0) {
    seleccionadas.append(crearLinea("Sin materias seleccionadas."));
  } else {
    materiasPlanificadas.forEach((materiaPlanificada) => {
      const nombreMateria = obtenerNombreMateriaPlanificada(materiaPlanificada);
      const materia = encontrarMateriaPorNombre(nombreMateria);
      if (!materia) return;
      const resultado = obtenerResultadoMateriaPlanificada(materiaPlanificada, semestrePlanificado.semestre);
      const textoMateria = textoBotonMateria(materia);
      const color = obtenerColorResultadoPlanificado(resultado);
      const fila = document.createElement("div");
      fila.classList.add("planificador-materia-seleccionada");
      const button = crearBotonPlanificador(textoMateria, color, () => avanzarResultadoMateriaPlanificada(indiceSemestre, nombreMateria));
      if (resultado === CURSO) button.textContent += " (Curso ganado)";
      if (resultado === EXONERADA) button.setAttribute("aria-description", "Materia exonerada");
      button.disabled = resultadosSeleccionablesEnPlan(materia, semestrePlanificado.semestre).length === 1;
      if (resultadosDisponibles(materia, semestrePlanificado.semestre).length === 1) {
        button.setAttribute("aria-description", "Los créditos se obtienen al aprobar el examen.");
      }
      const textoEliminar = `Eliminar ${materia.nombreCompleto} de la planificación`;
      const botonEliminar = crearBotonPlanificador("X", colorDeshabilitada, () => quitarMateriaPlanificada(indiceSemestre, nombreMateria), textoEliminar);
      botonEliminar.classList.add("boton-planificador-eliminar");
      botonEliminar.title = textoEliminar;
      indicarMateriaFueraDeSemestre(button, materia, semestrePlanificado.semestre);
      fila.append(button);
      fila.append(botonEliminar);
      seleccionadas.append(fila);
    });
  }
  container.append(seleccionadas);

  const elegirMaterias = document.createElement("details");
  elegirMaterias.classList.add("planificador-elegir-materias");
  elegirMaterias.open = semestrePlanificado.elegirMateriasAbierto === true;
  elegirMaterias.ontoggle = (event) => {
    event.stopPropagation();
    const periodo = planificacionSemestres[indiceSemestre];
    if (elegirMaterias.isConnected && periodo && periodo.elegirMateriasAbierto !== elegirMaterias.open) {
      periodo.elegirMateriasAbierto = elegirMaterias.open;
      guardarPlanificacion();
    }
  };

  const resumenElegirMaterias = document.createElement("summary");
  resumenElegirMaterias.classList.add("planificador-summary");
  resumenElegirMaterias.textContent = "Elegir materias";
  elegirMaterias.append(resumenElegirMaterias);

  const listaElegirMaterias = document.createElement("div");
  listaElegirMaterias.classList.add("planificador-lista-botones");
  const mostrarMateriasNoDictadas = semestrePlanificado.mostrarMateriasNoDictadas === true;
  const mostrarOpcionales = semestrePlanificado.mostrarOpcionales !== false;
  const materiasDisponibles = obtenerMateriasDisponiblesParaPlan(indiceSemestre).filter((materia) => (
    (mostrarOpcionales || !materiaEsOpcional(materia)) &&
    (mostrarMateriasNoDictadas || materiaSeDictaEnSemestrePlanificado(materia, semestrePlanificado.semestre))
  ));
  if (materiasDisponibles.length === 0) {
    listaElegirMaterias.append(crearLinea("No hay materias habilitadas para agregar."));
  } else {
    materiasDisponibles.forEach((materia) => {
      const textoMateria = textoBotonMateria(materia);
      const button = crearBotonPlanificador(
        textoMateria,
        colorHabilitada,
        () => agregarMateriaPlanificada(indiceSemestre, materia.nombre),
        `Agregar ${textoMateria} a la planificación`
      );
      indicarMateriaFueraDeSemestre(button, materia, semestrePlanificado.semestre);
      listaElegirMaterias.append(button);
    });
  }
  elegirMaterias.append(listaElegirMaterias);
  container.append(elegirMaterias);

  return container;
}

function renderizarPlanificacion() {
  normalizarYGuardarPlanificacion();

  const contenedor = document.getElementById(idVistaPlanificacion);
  contenedor.innerHTML = "";

  const titulo = document.createElement("div");
  titulo.classList.add("titulo-popup");
  titulo.textContent = "Planificación de semestres";
  contenedor.append(titulo);
  contenedor.append(renderizarToggleEstadoPlanificador());
  contenedor.append(renderizarExoneradasPlanificador());

  const botonAgregarSemestre = crearBotonPlanificador("Agregar período", colorBotonNeutro, agregarSemestrePlanificado);
  contenedor.append(botonAgregarSemestre);

  const contenedorSemestres = document.createElement("div");
  contenedorSemestres.classList.add("planificador-bloque");
  if (planificacionSemestres.length === 0) {
    contenedorSemestres.append(crearLinea("No hay semestres planificados."));
  } else {
    planificacionSemestres.forEach((semestrePlanificado, indiceSemestre) => {
      contenedorSemestres.append(renderizarSemestrePlanificado(semestrePlanificado, indiceSemestre));
    });
  }
  contenedor.append(contenedorSemestres);
}

function verPlanificacion() {
  cambiarClaseActivaEnNav(idBotonPlanificacion);
  mostrarVistaPlanificacion(true);
  renderizarPlanificacion();
  guardarLocalStorage(LocalStorageNombres.vistaSeleccionada, idBotonPlanificacion);
  closeNavIfMobile();
}

function verAvance() {
  cambiarClaseActivaEnNav(idBotonAvance);
  mostrarVistaAvance(true);
  renderizarAvance();
  guardarLocalStorage(LocalStorageNombres.vistaSeleccionada, idBotonAvance);
  closeNavIfMobile();
}

function agregarSemestrePlanificado() {
  const ultimoSemestre = planificacionSemestres[planificacionSemestres.length - 1]?.semestre;
  const proximoSemestre = ultimoSemestre === Semestre.PRIMERO ? Semestre.SEGUNDO : Semestre.PRIMERO;
  planificacionSemestres.push({ semestre: proximoSemestre, nombrePersonalizado: "", materias: [], abierto: true, mostrarOpcionales: true });
  renderizarPlanificacion();
}

function eliminarSemestrePlanificado(indiceSemestre) {
  actualizarAvancePlanificacionAlEliminarPeriodo(indiceSemestre);
  planificacionSemestres.splice(indiceSemestre, 1);
  renderizarPlanificacion();
}

function aplicarPrimerPeriodoPlanificadoAlEstadoActual() {
  const primerPeriodo = planificacionSemestres[0];
  if (!primerPeriodo) return;

  (primerPeriodo.materias ?? []).forEach((materiaPlanificada) => {
    const nombreMateria = obtenerNombreMateriaPlanificada(materiaPlanificada);
    const resultado = obtenerResultadoMateriaPlanificada(materiaPlanificada, primerPeriodo.semestre);
    if (!nombreMateria || resultado === ResultadoPlanificado.HABILITADA) return;

    historialAprobadas.add(nombreMateria);
    if (resultado === ResultadoPlanificado.EXONERADA && !tieneCreditosDeAlternativaCurricular(nombreMateria, historialExoneradas)) {
      historialExoneradas.add(nombreMateria);
    }
  });

  actualizarAvancePlanificacionAlEliminarPeriodo(0);
  planificacionSemestres.shift();
  reconstruirEstadoPagina();
  renderizarPlanificacion();
}

function cambiarSemestrePlanificado(indiceSemestre, semestre) {
  planificacionSemestres[indiceSemestre].semestre = normalizarSemestrePlanificado(semestre);
  renderizarPlanificacion();
}

function avanzarResultadoMateriaPlanificada(indiceSemestre, nombreMateria) {
  const semestrePlanificado = planificacionSemestres[indiceSemestre];
  if (!semestrePlanificado) return;

  const { materias, semestre } = semestrePlanificado;
  const indiceMateria = materias.findIndex(materia => obtenerNombreMateriaPlanificada(materia) === nombreMateria);
  if (indiceMateria < 0) return;
  const opciones = resultadosSeleccionablesEnPlan(materiasPorNombre.get(nombreMateria), semestre);
  const actual = obtenerResultadoMateriaPlanificada(materias[indiceMateria], semestre);
  const resultado = opciones[(opciones.indexOf(actual) + 1) % opciones.length];
  materias[indiceMateria] = crearMateriaPlanificada(nombreMateria, semestre, resultado);
  renderizarPlanificacion();
}

function agregarMateriaPlanificada(indiceSemestre, nombreMateria) {
  const semestre = planificacionSemestres[indiceSemestre]?.semestre;
  planificacionSemestres[indiceSemestre].materias.push(crearMateriaPlanificada(nombreMateria, semestre));
  renderizarPlanificacion();
}

function quitarMateriaPlanificada(indiceSemestre, nombreMateria) {
  planificacionSemestres[indiceSemestre].materias = planificacionSemestres[indiceSemestre].materias.filter((materia) => (
    obtenerNombreMateriaPlanificada(materia) !== nombreMateria
  ));
  renderizarPlanificacion();
}

function toggleExoneradaPlanificador(nombreMateria) {
  if (!planificacionUsaEstadoActual) {
    if (planificacionExoneradasBase.has(nombreMateria)) {
      planificacionExoneradasBase.delete(nombreMateria);
    } else {
      planificacionExoneradasBase.add(nombreMateria);
    }
    renderizarPlanificacion();
    return;
  }

  if (historialExoneradas.has(nombreMateria)) {
    historialExoneradas.delete(nombreMateria);
    historialAprobadas.delete(nombreMateria);
  } else {
    historialAprobadas.add(nombreMateria);
    historialExoneradas.add(nombreMateria);
  }
  reconstruirEstadoPagina();
  renderizarPlanificacion();
}

function indicarInformacion(nombreMateria) {
  let htmlFinal = document.createElement("div");
  const materiaAct = encontrarMateriaPorNombre(nombreMateria);
  htmlFinal.append(crearLineaAreaSubrayadaConMargenAbajo(`Información de ${materiaAct.nombreCompleto}`));
  const aportes = obtenerAportesMateria(materiaAct);
  if (!aportes.length) {
    const linea = document.createElement("div");
    const creditos = calcularCreditosMateria(materiaAct);
    linea.textContent = creditos === null
      ? "Créditos por confirmar en el Plan 2025."
      : `${creditos} créditos en el Plan 2025. Área por confirmar.`;
    htmlFinal.append(linea);
  }
  aportes.forEach(({ area, creditos }) => {
    const line = document.createElement("div");
    line.innerText = `Aporta ${creditos} créditos en el área de ${TraduccionBloqueCreditos[area]}`;
    if (materiaAct.nombre === "HMA" && !plan2025Seleccionado() && historialExoneradas.has("LG")) {
      line.innerText = "Los créditos de Matemática ya están incluidos en Lógica.";
    }
    line.onclick = () => { mostrarMateriasEnPopup(area) };
    line.classList.add("paraClick");
    htmlFinal.append(line);
  });
  materiaAct.informacion.forEach( ({ nombre, valor }) => {
    const a = document.createElement("a");
    a.href = valor;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = nombre;
    const line = document.createElement("div");
    line.append(a);
    htmlFinal.append(line);
  } )
  return htmlFinal;
}

function indicarPrevias(nombre) {
  const htmlPrevias = document.createElement("div");
  const materiaAct = encontrarMateriaPorNombre(nombre);
  const referencia1997 = plan2025Seleccionado() && !materiaAct.previasPublicadas2025;
  const reglasCurso = [materiaAct.reglaHabilitacion, materiaAct.reglaParaIniciarCurso].filter(Boolean);
  const reglaCurso = reglasCurso.length > 1 ? todas(...reglasCurso) : reglasCurso[0];
  const curso = calcularHTMLIndicarPrevias(reglaCurso);
  const examen = calcularHTMLIndicarPrevias(materiaAct.reglaExamen);
  const mismasPrevias = curso && examen && curso.isEqualNode(examen);
  if (curso) {
    let titulo = "Previas de";
    if (mismasPrevias) titulo = "Para cursar y rendir el examen de";
    else if (materiaAct.reglaExamen === null) titulo = "Previas para cursar";
    htmlPrevias.innerText = `${titulo} ${materiaAct.nombreCompleto}${referencia1997 ? " (Plan 1997)" : ""}:`;
    htmlPrevias.append(curso);
  } else {
    htmlPrevias.innerText = `${materiaAct.nombreCompleto} no tiene previas${referencia1997 ? " en el Plan 1997" : ""}.`;
  }
  if (examen && !mismasPrevias) {
    htmlPrevias.append(crearLinea("Para rendir el examen"), examen);
  }
  return htmlPrevias;
}

function crearLineaAreaSubrayada(texto) {
  const linea = document.createElement("div");
  linea.innerText = texto;
  linea.classList.add("subrayado");
  return linea;
}

function crearLineaAreaSubrayadaConMargenAbajo(texto) {
  const linea = document.createElement("div");
  linea.innerText = texto;
  linea.classList.add("margen-inferior");
  linea.classList.add("subrayado");
  return linea;
}

function crearLinea(texto) {
  const linea = document.createElement("div");
  linea.innerText = texto;
  return linea;
}

function crearLineaMargenAabajoSubrayadaSeparada(texto, final) {
  const linea = document.createElement("div");
  const lineaPrincipal = document.createElement("span");
  lineaPrincipal.innerText = texto;
  lineaPrincipal.classList.add("subrayado");
  const lineaFinal = document.createElement("span");
  lineaFinal.innerText = final;
  linea.append(lineaPrincipal);
  linea.append(lineaFinal);
  linea.classList.add("margen-inferior");
  return linea;
}

function mostrarMateriasEnPopup(nombre){
  const elementoPrincipal = document.createElement("div");
  elementoPrincipal.append(crearLineaAreaSubrayadaConMargenAbajo(`Materias para ${TraduccionBloqueCreditos[nombre]}`));
  const lineaHechas = crearLineaAreaSubrayada("Materias ya hechas");
  const lineaDisponibles = crearLineaAreaSubrayada("Materias pendientes del área");
  const materiasDisponibles = document.createElement("div");
  const materiasHechas = document.createElement("div");
  obtenerMateriasDeArea(nombre, true).forEach(materia => materiasHechas.append(crearLinea(`-${materia.nombreCompleto}`)));
  obtenerMateriasDeArea(nombre, false).forEach(materia => materiasDisponibles.append(crearLinea(`-${materia.nombreCompleto}`)));
  elementoPrincipal.append(lineaHechas);
  materiasHechas.classList.add("margen-inferior")
  elementoPrincipal.append(materiasHechas);
  elementoPrincipal.append(lineaDisponibles);
  elementoPrincipal.append(materiasDisponibles);
  document.getElementById(idPopupListaMaterias).innerHTML = "";
  document.getElementById(idPopupListaMaterias).append(elementoPrincipal);
  openPopup(idPopupListaMaterias);
}

function obtenerPesoDesdeRegla(regla) {
  if (!regla) return 0;

  if (regla.tipo === "predicado") {
    if (regla.id.startsWith("aprobada:") || regla.id.startsWith("exonerada:")) {
      const nombreMateria = regla.id.split(":")[1];
      const dep = encontrarMateriaPorNombre(nombreMateria);
      if (!dep) return 0;
      if (dep.peso === 0) asignarPesoMateria(dep);
      return dep.peso;
    }
    return 0;
  }

  if (regla.tipo === "todas" || regla.tipo === "alguna") {
    let valorMax = 0;
    regla.reglas.forEach( (reglaActual) => {
      let valorRegla = obtenerPesoDesdeRegla(reglaActual);
      if (valorRegla>valorMax) valorMax = valorRegla;
    } );
    return valorMax;
  }

  return 0;
}

function asignarPesoMateria(materia) {
  materia.peso = obtenerPesoDesdeRegla(materia.reglaHabilitacion) + 1;
}

function crearSeccionesParaMaterias() {
  const parent = document.getElementById(idSecciones);
  parent.querySelectorAll(".container-seccion").forEach(el => el.remove());
  for (let i = 1; i <= PG.peso; i++) {
    const containerDiv = document.createElement("div");
    containerDiv.className = "container-seccion";

    const seccionDiv = document.createElement("div");
    seccionDiv.className = "seccion-contenido";
    seccionDiv.id = `seccion-materias-${i}`;

    containerDiv.appendChild(seccionDiv);
    parent.appendChild(containerDiv);
  }
}

function asignarPesos() {
  Materias.forEach((materia) => {
    materia.peso = 0;
  });
  AGI.peso = 3;
  Pasan.peso = 4;
  materiasPorNombre.get("LRI").peso = Pasan.peso;
  TRE.peso = 2
  Materias.forEach((materia) => {
    if (materia.peso === 0) asignarPesoMateria(materia);
  });

  const ultimoPeso = Math.max(
    0,
    ...Materias
      .filter((materia) => materia !== PG)
      .map((materia) => materia.peso)
  );
  PG.peso = ultimoPeso + 1;
}

function reglaDependeDeMateria(regla, codigoMateria, tipoBuscado) {
  if (!regla) return false;
  if (regla.tipo === "predicado") {
    return regla.id === `${tipoBuscado}:${codigoMateria}`;
  }
  if (regla.tipo === "todas" || regla.tipo === "alguna") {
    return regla.reglas.some((reglaActual) => reglaDependeDeMateria(reglaActual, codigoMateria, tipoBuscado));
  }
  if (regla.tipo === "negar") {
    return false;
  }
  return false;
}

function mostrarDeQueEsPrevia(nombreMateria) {
  const materia = encontrarMateriaPorNombre(nombreMateria);
  const elementoFinal = document.createElement("div");
  const requisitos = [["La aprobación del curso de", "aprobada"], ["La exoneración de", "exonerada"]];
  for (const [titulo, tipo] of requisitos) {
    const lista = document.createElement("div");
    for (const siguiente of Materias) {
      if (siguiente === materia) continue;
      if (reglaDependeDeMateria(siguiente.reglaHabilitacion, nombreMateria, tipo)) {
        lista.append(crearLinea(`- ${siguiente.nombreCompleto}`));
      }
      if (reglaDependeDeMateria(siguiente.reglaExamen, nombreMateria, tipo)) {
        lista.append(crearLinea(`- ${siguiente.nombreCompleto} (para rendir el examen)`));
      }
    }
    if (lista.childElementCount) {
      lista.prepend(crearLineaMargenAabajoSubrayadaSeparada(`${titulo} ${materia.nombreCompleto} es requisito para`, ":"));
      lista.classList.add("margen-inferior");
      elementoFinal.append(lista);
    }
  }
  if (!elementoFinal.childElementCount) {
    elementoFinal.innerText = `${materia.nombreCompleto} no es previa de ninguna materia en esta página.`;
  }
  return elementoFinal;
}

let seScrolleo = false;

function crearBotonesMaterias(){
  Materias.sort((materia1, materia2) => {
    if (materia1.peso !== materia2.peso) {
        return materia1.peso - materia2.peso;
    }
    const materia1Opcional = materiaEsOpcional(materia1);
    const materia2Opcional = materiaEsOpcional(materia2);
    if (materia1Opcional !== materia2Opcional) {
        return (!materia1Opcional ? -1 : 1) - (!materia2Opcional ? -1 : 1);
    }
    return materia1.nombreCompleto.localeCompare(materia2.nombreCompleto);
  });
  Materias.forEach( (materia) => {

    var button = document.createElement("button");
    button.classList.add("boton-materia")
    button.textContent = textoBotonMateria(materia);
    button.id = materia.nombre;

    if (materia.dejoDeDictarse) {
      const aviso = document.createElement("img");
      aviso.src = "icons/ex-resized.webp";
      aviso.alt = "Dejó de dictarse.";
      aviso.className = "ex-mat";
      button.prepend(aviso);
    }

    button.onclick = function() {
      seScrolleo = false;
      this.mouseIsDown = false;
      clearTimeout(this.idTimeout);
      toggleMateria(materia.nombre);
    };

    button.addEventListener("mousedown", function() {
      this.mouseIsDown = true;
      seScrolleo = false;
      this.idTimeout = setTimeout( () => {
        if(this.mouseIsDown && !seScrolleo) {
          popUpGeneral(materia.nombre, "previaDe");
        }
      }, 800);
    });

    button.addEventListener("mouseleave", function() {
      clearTimeout(this.idTimeout);
      this.mouseIsDown = false;
    });

    button.addEventListener("touchstart", function() {
      this.mouseIsDown = true;
      seScrolleo = false;
      this.idTimeout = setTimeout( () => {
        if(this.mouseIsDown && !seScrolleo) {
          popUpGeneral(materia.nombre, "previaDe");
        }
      }, 800);
    });

    button.addEventListener("touchmove", function() {
      clearTimeout(this.idTimeout);
      this.mouseIsDown = false;
    });

    let parent = document.getElementById(`seccion-materias-${materia.peso}`);
    parent.appendChild(button);

  } );

}

// Util solo para mobile, para poder hacer scroll apretando un boton de una materia sin que aparezca de que es previa

document.addEventListener("scroll", function() {
  seScrolleo = true;
}, true);

// Funciones y eventos de manejo de tamaño de ventana

function checkWidth() {
  if (window.matchMedia("(min-width: 676px)").matches) {
    displayNone(idHamContainer);
    displayFlex(idNavbar);
  } else {
    displayFlex(idHamContainer);
    if (seleccionMenu) {
      this.document.getElementById(idCheckbox).checked = true;
      displayFlex(idNavbar);
    } else {
      this.document.getElementById(idCheckbox).checked = false;
      displayNone(idNavbar);
    }
  }
}

window.addEventListener("resize", function () {
  checkWidth();
});

function agregarCreditos() {
  const select = document.getElementById("select-agregar-creditos");
  select.innerHTML = "";
  for (const value of [...Object.keys(areasDelPlanSeleccionado()), claveTotalAjustes()]) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = TraduccionBloqueCreditos[value] ?? value;
    select.appendChild(opt);
  }
  actualizarRegistros();
  openPopup(idPopupAjustarCreditos);
}

function reconstruirCreditosPorAreaDesdeRegistros() {
  creditosPorArea.clear();
  registros.forEach(({ area, creditos }) => {
    creditosPorArea.set(area, (creditosPorArea.get(area) ?? 0) + creditos);
  });
}

function calcularCreditosParaEstado(incluirCreditosActuales) {
  if (incluirCreditosActuales) {
    calcularCreditos();
  } else {
    calcularCreditosSinCreditosManuales();
  }
}

function actualizarRegistros() {
  reconstruirCreditosPorAreaDesdeRegistros();
  const columnaArea = document.getElementById("columna-area")
  const columnaCreditos = document.getElementById("columna-creditos")
  const columnaFecha = document.getElementById("columna-eliminar")
  columnaArea.innerHTML = "";
  columnaCreditos.innerHTML = "";
  columnaFecha.innerHTML = "";
  const cabezalArea = document.createElement("div");
  cabezalArea.classList.add("entrada-area");
  cabezalArea.classList.add("cabezal");
  cabezalArea.textContent = "Área";
  const cabezalCreditos = document.createElement("div");
  cabezalCreditos.classList.add("entrada-creditos");
  cabezalCreditos.classList.add("cabezal");
  cabezalCreditos.textContent = "Créd.";
  const cabezalEliminar = document.createElement("div");
  cabezalEliminar.classList.add("entrada-eliminar");
  cabezalEliminar.classList.add("cabezal");
  columnaArea.appendChild(cabezalArea);
  columnaCreditos.appendChild(cabezalCreditos);
  columnaFecha.appendChild(cabezalEliminar);
  const areas = areasDelPlanSeleccionado();
  const totalAjustes = claveTotalAjustes();
  for (const [index, registro] of registros.entries()) {
    const { area, creditos } = registro;
    if (area !== totalAjustes && !Object.hasOwn(areas, area)) continue;
    const divArea = document.createElement("div");
    divArea.classList.add("entrada-area");
    divArea.textContent = TraduccionBloqueCreditos[area];
    const divCreditos = document.createElement("div");
    divCreditos.classList.add("entrada-creditos");
    divCreditos.textContent = String(creditos);
    const divEliminar = document.createElement("div");
    divEliminar.classList.add("entrada-eliminar");
    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.classList.add("boton-eliminar-registro");
    botonEliminar.setAttribute("aria-label", `Eliminar ajuste de ${creditos} créditos en ${TraduccionBloqueCreditos[area]}`);
    botonEliminar.onclick = () => {
      registros.splice(index, 1);
      actualizarRegistros();
      reconstruirEstadoPagina();
      actualizarPlanificacionTrasCambioConfiguracion();
    }
    const iconoBasura = document.createElement("img");
    iconoBasura.width = 15;
    iconoBasura.height = 15;
    iconoBasura.src = "icons/basura-resized.webp";
    iconoBasura.alt = "Eliminar registro";
    iconoBasura.className = "icono-basura";
    botonEliminar.append(iconoBasura);
    divEliminar.append(botonEliminar);
    columnaArea.appendChild(divArea);
    columnaCreditos.appendChild(divCreditos);
    columnaFecha.appendChild(divEliminar);
  }
  guardarLocalStorage("registros", JSON.stringify(registros));
  guardarLocalStorage("creditosPorArea", JSON.stringify(Array.from(creditosPorArea.entries())));
  programarGuardadoFirebase();
}

function eventoAjustarCreditos() {
  const area = document.getElementById("select-agregar-creditos").value;
  const creditos = Number(document.getElementById("input-agregar-creditos").value);
  if (creditos!=0) {
    if (!Number.isInteger(creditos)) {
      mostrarMensajeUsuario("Créditos debe ser un entero.");
      return;
    }
    registros.push({ area, creditos });
    actualizarRegistros();
    reconstruirEstadoPagina();
    actualizarPlanificacionTrasCambioConfiguracion();
  }  
}

// Inicio de pagina

function mostrarSeccionesQueCorrespondan() {
  if (vistaPlanificacionActiva || vistaAvanceActiva) return;
  for (let index = 0; index < PG.peso; index++) {
    const interno = document.getElementById(`seccion-materias-${index+1}`);
    const externo = interno.closest(".container-seccion");
    const listaBotones = interno.querySelectorAll(".boton-materia");
    const allHidden = Array.from(listaBotones).every(btn => {
      const estiloBoton = getComputedStyle(btn);
      return estiloBoton.display === "none";
    });
    externo.style.display = allHidden ? "none" : "flex";
  }
}

function rehacerPaginaSinEstado(){
  cargarOpcionesFiltroAreas();
  asignarPesos();
  crearSeccionesParaMaterias();
  crearBotonesMaterias();
  if (vistaPlanificacionActiva) {
    mostrarVistaPlanificacion(true);
  } else if (vistaAvanceActiva) {
    mostrarVistaAvance(true);
    renderizarAvance();
  } else {
    mostrarSeccionesQueCorrespondan();
  }
}

function cargarMateriasYCreditosDesdeStorage() {
  const materiasExoneradasGuardadas = leerJsonLocalStorage(LocalStorageNombres.materiasExoneradas, []);
  const materiasAprobadasGuardadas = leerJsonLocalStorage(LocalStorageNombres.materiasAprobadas, []);
  historialExoneradas = new Set(Array.isArray(materiasExoneradasGuardadas) ? materiasExoneradasGuardadas : []);
  historialAprobadas = new Set(Array.isArray(materiasAprobadasGuardadas) ? materiasAprobadasGuardadas : []);
  normalizarCursosGanadosAnteriores(historialAprobadas, historialExoneradas);
  const usarMI = leerLocalStorage(MI.nombre) === "true";
  const planAlternativo = leerLocalStorage(FC.nombre) === "true";
  document.getElementById("mi-toggle-MI").checked = usarMI;
  document.getElementById("mi-toggle-plan").checked = planAlternativo;
  Materias = [...materiasPorNombre.values()].filter(materia => !nombresMateriasExcluidasInicialmente.has(materia.nombre));
  if (usarMI) Materias.push(MI);
  if (planAlternativo) {
    Materias = Materias.filter(materia => materia !== MD1);
    Materias.push(IC);
  }
  const registrosGuardados = leerJsonLocalStorage("registros", []);
  const registrosValidos = Array.isArray(registrosGuardados)
    ? registrosGuardados
      .filter(esRegistroCreditoValido)
      .map(({ area, creditos }) => ({ area, creditos }))
    : [];
  registros.splice(0, registros.length, ...registrosValidos);
  actualizarRegistros();
  rehacerPaginaSinEstado();
  reconstruirEstadoPagina();
  normalizarYGuardarPlanificacion();
}

function refrescarProgresoDeOtraPestana() {
  if (!firebaseUsuario || !progresoInicializado || importacionDatosEnCurso || localStorageBloqueado) return;
  const enPantalla = obtenerDatosAcademicos({
    materiasAprobadas: [...historialAprobadas], materiasExoneradas: [...historialExoneradas],
    planificacionSemestres, planificacionUsaEstadoActual, planificacionExoneradasBase: [...planificacionExoneradasBase],
    MI: Materias.includes(MI), FC: Materias.includes(IC), registros,
  });
  const compartidos = obtenerDatosAcademicos(crearBackupLocalStorage().datos);
  if (localStorageBloqueado) return;
  const firma = JSON.stringify(compartidos);
  const ultimaCopia = leerUltimaCopiaFirebase();
  if (firebaseUsuario && ultimaCopia?.uid === firebaseUsuario.uid && ultimaCopia.firma === firma) {
    firebaseBaseAcademica = ultimaCopia;
  }
  if (JSON.stringify(enPantalla) === firma) return;
  const datos = combinarConPreferenciasLocales(compartidos, { planificacionSemestres });
  leyendoOtraPestana = true;
  try {
    cargarPlanificacionDesdeStorage();
    planificacionSemestres = JSON.parse(datos.planificacionSemestres);
    avancePlanificacionSeleccionada = obtenerAvancePlanificacionValido(avancePlanificacionSeleccionada);
    cargarMateriasYCreditosDesdeStorage();
    mostrarBotonesDeMateriasQueCorresponda();
    mostrarSeccionesQueCorrespondan();
    renderizarPlanificacionSiActiva();
  } finally {
    leyendoOtraPestana = false;
  }
}

async function firstLoad() {
  modoOscuro = leerJsonLocalStorage(LocalStorageNombres.modoOscuro, false) === true;
  aplicarModoOscuro();
  await cargarMateriasDesdeJson();
  eliminarLocalStorage("inscripcionesVigentes");
  cargarPlanificacionDesdeStorage();
  seleccionOpcionales = leerJsonLocalStorage(LocalStorageNombres.seleccionOpcionales, true) !== false;
  tituloAvanceSeleccionado = obtenerTituloAvanceValido(leerLocalStorage(LocalStorageNombres.tituloAvance));
  avanceSoloFaltantes = leerJsonLocalStorage(LocalStorageNombres.avanceSoloFaltantes, false) === true;
  const gruposPlegados = leerJsonLocalStorage(LocalStorageNombres.avanceGruposPlegados, []);
  avanceGruposPlegados = new Set(Array.isArray(gruposPlegados) ? gruposPlegados : []);
  avancePlanificacionSeleccionada = obtenerAvancePlanificacionValido(leerLocalStorage(LocalStorageNombres.avancePlanificacion));
  document.getElementById("mi-toggle-opcionales").checked = seleccionOpcionales;
  document.getElementById(idToggleTituloAvance).checked = tituloAvanceSeleccionado === TituloAvance.ANALISTA;
  document.getElementById(idToggleAvanceFaltantes).checked = avanceSoloFaltantes;
  configurarTogglesConfiguracion();
  cargarMateriasYCreditosDesdeStorage();
  const semestreGuardado = leerLocalStorage(LocalStorageNombres.semestre);
  const vistaGuardadaRaw = leerLocalStorage(LocalStorageNombres.vistaSeleccionada);
  const semestreDesdeVistaAnterior = Object.values(Semestre).includes(vistaGuardadaRaw) ? vistaGuardadaRaw : null;
  seleccionarSemestre(semestreGuardado ?? semestreDesdeVistaAnterior ?? Semestre.AMBOS);
  if (vistaGuardadaRaw === idBotonPlanificacion) {
    verPlanificacion();
  } else if (vistaGuardadaRaw === idBotonAvance) {
    verAvance();
  } else {
    verMaterias();
  }
  checkWidth();
  progresoInicializado = true;
  document.querySelector("main").inert = false;
  inicializarFirebase();
}

firstLoad().catch((error) => {
  console.error("No se pudo cargar materias.json", error);
  document.getElementById(idTitulo).textContent = "No se pudieron cargar las materias. Recargá la página para reintentar.";
});

