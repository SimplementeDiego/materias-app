describe("Restauración del progreso al abrir la página", () => {
    const planificacion = [{ semestre: "primero", materias: ["GAL1"] }];
    const ajustes = [{ area: "Total", creditos: 5 }];

    function guardarProgreso(win) {
        win.localStorage.setItem("planificacionSemestres", JSON.stringify(planificacion));
        win.localStorage.setItem("registros", JSON.stringify(ajustes));
    }

    it("protege la planificación y los ajustes mientras espera el catálogo", () => {
        let continuar;
        const espera = new Promise(resolve => { continuar = resolve; });
        cy.visit("/", { onBeforeLoad(win) {
            guardarProgreso(win);
            const cargar = win.fetch.bind(win);
            win.fetch = (url, ...opciones) => String(url).includes("materias.json")
                ? espera.then(() => cargar(url, ...opciones))
                : cargar(url, ...opciones);
        } });

        cy.document().then(doc => {
            for (const id of ["planificacion", "avance", "ajustar-creditos"]) {
                const boton = doc.getElementById(id);
                const { left, top, width, height } = boton.getBoundingClientRect();
                doc.elementFromPoint(left + width / 2, top + height / 2).click();
                boton.focus();
                expect(doc.activeElement).not.to.equal(boton);
            }
            expect(doc.defaultView.localStorage.getItem("planificacionSemestres")).to.equal(JSON.stringify(planificacion));
            expect(doc.defaultView.localStorage.getItem("registros")).to.equal(JSON.stringify(ajustes));
            continuar();
        });

        cy.get("#planificacion").click();
        cy.get("#vista-planificacion .planificador-semestre").should("contain", "Geometría y Álgebra Lineal 1");
        cy.get("#ajustar-creditos").click();
        cy.get("#tabla-registros").should("contain", "5");
    });

    it("conserva el progreso si el catálogo falla y lo restaura al recargar", () => {
        cy.visit("/", { onBeforeLoad(win) {
            guardarProgreso(win);
            const cargar = win.fetch.bind(win);
            win.fetch = (url, ...opciones) => String(url).includes("materias.json")
                ? Promise.reject(new Error("Catálogo sin conexión"))
                : cargar(url, ...opciones);
        } });
        cy.get("#titulo-principal-texto").should("contain", "Recargá la página");
        cy.get("main").should("have.attr", "inert");
        cy.window().then(win => {
            expect(win.localStorage.getItem("planificacionSemestres")).to.equal(JSON.stringify(planificacion));
            expect(win.localStorage.getItem("registros")).to.equal(JSON.stringify(ajustes));
        });
        cy.reload();
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 5");
        cy.get("#planificacion").click();
        cy.get("#vista-planificacion .planificador-semestre").should("contain", "Geometría y Álgebra Lineal 1");
    });
});
