// Verifica el estado que muestra el catálogo original en ambos temas.
function estadoDeMateria(selector, estado) {
    cy.get(selector).should(([boton]) => {
        expect(boton.style.background).to.equal(`var(--color-${estado})`);
    });
}

describe("Elección de copia académica", () => {
    let nube;

    beforeEach(() => {
        nube = { materiasAprobadas: ["GAL1"], materiasExoneradas: ["GAL1"], vistaSeleccionada: "materias" };
        cy.intercept("**/firebase-config.js*", { body: "window.firebaseConfig = null;" });
        cy.visit("/", { onBeforeLoad(win) {
            win.localStorage.clear();
            win.localStorage.setItem("materiasAprobadas", '["CDIV"]');
            win.localStorage.setItem("modoOscuro", "true");
            win.localStorage.setItem("vistaSeleccionada", "avance");
        } });
        cy.get("#vista-avance").should("be.visible");
        cy.window().then(win => {
            win.firebaseConfig = { apiKey: "simulada", authDomain: "ejemplo.test", projectId: "pruebas" };
            win.firestoreSimulado = {
                doc: () => "estudiante",
                serverTimestamp: () => 1,
                runTransaction: (db, ejecutar) => ejecutar({
                    get: async () => ({ exists: () => true, data: () => ({ datos: nube }) }),
                    set: (ref, documento) => { nube = documento.datos; },
                }),
            };
            // Inyectar únicamente la sesión y el transporte. Las decisiones recorren la interfaz real.
            return win.eval(`firebaseInicializacionPromesa = Promise.resolve(true);
                firebaseApi = window.firestoreSimulado;
                firebaseDb = {};
                manejarCambioSesionFirebase({ uid: "prueba", email: "estudiante@example.org" })`);
        });
        cy.get("#firebase-decision-datos").should("be.visible");
        cy.get("#firebase-estado").should("contain.text", "los cursos aprobados y las materias exoneradas");
    });

    it("carga la copia de la cuenta, mantiene la vista y recupera el progreso al recargar", () => {
        cy.get("#boton-firebase-usar-remoto").click();
        cy.get("#popup-container").should("not.be.visible");
        cy.get("#vista-avance").should("be.visible");
        cy.get("body").should("have.class", "modo-oscuro");
        cy.reload();
        cy.get("#vista-avance").should("be.visible");
        cy.get("#materias").click();
        estadoDeMateria("#GAL1", "exonerada");
        estadoDeMateria("#CDIV", "habilitada");
    });

    it("conserva los cursos locales y sube solo los datos académicos", () => {
        cy.get("#boton-firebase-usar-local").click();
        cy.get("#firebase-decision-datos").should("not.be.visible");
        cy.get("#firebase-estado").should("contain.text", "Datos sincronizados");
        cy.then(() => {
            expect(JSON.parse(nube.materiasAprobadas)).to.deep.equal(["CDIV"]);
            expect(nube).not.to.have.property("modoOscuro");
            expect(nube).not.to.have.property("vistaSeleccionada");
        });
        cy.get("#cerrar-popup").click();
        cy.get("#materias").click();
        estadoDeMateria("#CDIV", "aprobada");
    });
});

describe("Progreso compartido por las pestañas", () => {
    for (const conectado of [true, false]) {
        it(`recupera la edición de otra pestaña al volver ${conectado ? "con conexión" : "sin conexión"}`, () => {
            cy.intercept("**/firebase-config.js*", { body: "window.firebaseConfig = null;" });
            cy.visit("/", { onBeforeLoad: win => win.localStorage.clear() });
            estadoDeMateria("#CDIV", "habilitada");
            cy.window().then(async win => {
                let nube = {};
                let disponible = true;
                win.reconectar = () => { disponible = true; };
                win.copiaEnCuenta = () => nube;
                win.firestoreSimulado = {
                    doc: () => "estudiante", serverTimestamp: () => 1,
                    runTransaction: async (db, ejecutar) => {
                        if (!disponible) throw new Error("Sin conexión");
                        return ejecutar({
                            get: async () => ({ exists: () => true, data: () => ({ datos: nube }) }),
                            set: (ref, documento) => { nube = documento.datos; },
                        });
                    },
                };
                nube = { materiasAprobadas: [] };
                await win.eval(`firebaseApi = window.firestoreSimulado; firebaseDb = {};
                    manejarCambioSesionFirebase({ uid: "prueba", email: "estudiante@example.org" })`);
                disponible = conectado;
                const iframe = win.document.createElement("iframe");
                iframe.hidden = true;
                win.document.body.append(iframe);
                const otra = iframe.contentWindow.localStorage;
                otra.setItem("vistaSeleccionada", "avance");
                const boton = win.document.getElementById("CDIV");
                win.document.dispatchEvent(new win.Event("visibilitychange"));
                expect(win.document.getElementById("CDIV")).to.equal(boton);
                otra.setItem("materiasAprobadas", '["GAL1"]');
                otra.setItem("materiasExoneradas", '["GAL1"]');
                nube = { materiasAprobadas: ["GAL1"], materiasExoneradas: ["GAL1"] };
                otra.setItem("firebaseUltimaCopia", JSON.stringify({
                    uid: "prueba", firma: JSON.stringify(win.obtenerDatosAcademicos(nube)),
                }));
                win.document.dispatchEvent(new win.Event("visibilitychange"));
            });
            estadoDeMateria("#GAL1", "exonerada");
            cy.get("#CDIV").click();
            cy.window().then(async win => {
                expect(JSON.parse(win.localStorage.getItem("materiasAprobadas"))).to.have.members(["GAL1", "CDIV"]);
                expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.deep.equal(["GAL1"]);
                win.reconectar();
                await win.solicitarSincronizacionFirebase("consultar");
                expect(JSON.parse(win.copiaEnCuenta().materiasAprobadas)).to.have.members(["GAL1", "CDIV"]);
            });
        });
    }
});
