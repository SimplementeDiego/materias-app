const COLOR = {
    habilitada: "rgb(240, 128, 128)",
    aprobada: "rgb(173, 216, 230)",
    exonerada: "rgb(144, 238, 144)",
    deshabilitada: "rgb(128, 128, 128)",
};

const ejemploMaterias = [
    "GAL1",
    "MD1",
    "MI",
    "P1",
    "Ec",
    "F1",
    "CDIV",
    "GAL2",
    "LG",
    "MD2",
    "P2",
    "AC",
    "CDIVV",
    "P3",
    "P4",
    "AGI",
    "FBD",
    "PYE",
    "SO",
    "TP",
    "TL",
    "PAI",
    "IIO",
    "RC",
    "CCE",
    "ITI",
    "TACCE",
];

const estadoInicial = (datos = {}) => {
    const exoneradas = datos.exoneradas ?? [];
    const aprobadas = datos.aprobadas ?? exoneradas;
    const storage = {
        materiasAprobadas: JSON.stringify(aprobadas),
        materiasExoneradas: JSON.stringify(exoneradas),
        planificacionSemestres: JSON.stringify(datos.planificacion ?? []),
        planificacionUsaEstadoActual: JSON.stringify(datos.usaEstadoActual ?? true),
        planificacionExoneradasBase: JSON.stringify(datos.exoneradasBase ?? []),
        ...(datos.storage ?? {}),
    };

    cy.visit("/", {
        onBeforeLoad(win) {
            win.localStorage.clear();
            Object.entries(storage).forEach(([clave, valor]) => {
                win.localStorage.setItem(clave, valor);
            });
        },
    });
};

const colorMateria = (id, color) => {
    cy.get(`#${id}`).should("have.css", "background-color", color);
};

const materiaVisible = (id) => {
    cy.get(`#${id}`).scrollIntoView().should("be.visible");
};

const aprobarMateria = (id) => {
    cy.get(`#${id}`).click();
};

const exonerarMateria = (id) => {
    cy.get(`#${id}`).click();
    cy.window().then((win) => {
        const acreditadas = JSON.parse(win.localStorage.getItem("materiasExoneradas"));
        if (!acreditadas.includes(id)) {
            cy.get(`#${id}`).click();
        }
    });
    colorMateria(id, COLOR.exonerada);
};

const exonerarMaterias = (ids) => {
    ids.forEach(exonerarMateria);
};

const irAPlanificacion = () => {
    cy.get("#planificacion").click();
    cy.get("#vista-planificacion").should("be.visible");
};

const agregarPeriodo = () => {
    cy.contains("#vista-planificacion button", /Agregar per.odo/).click();
};

const primerPeriodo = () => cy.get("#vista-planificacion .planificador-semestre").first();

const periodo = (indice) => cy.get("#vista-planificacion .planificador-semestre").eq(indice);

const abrirElegirMaterias = () => {
    primerPeriodo().contains("summary", "Elegir materias").click();
};

const materiasParaElegir = () => primerPeriodo().find(".planificador-elegir-materias");

const materiasSeleccionadas = () => {
    return primerPeriodo().contains("Seleccionadas").next(".planificador-lista-botones");
};

const materiasSeleccionadasPeriodo = (indice) => {
    return periodo(indice).contains("Seleccionadas").next(".planificador-lista-botones");
};

const abrirMateriasExoneradasPlanificador = () => {
    cy.contains("#vista-planificacion summary", "Materias exoneradas").click();
};

const materiasExoneradasPlanificador = () => {
    return cy.contains("#vista-planificacion summary", "Materias exoneradas")
        .parent()
        .find(".planificador-lista-botones");
};

const requisitoCurriculo = (patron) => {
    return cy.get(".avance-curriculo-item").filter((_, item) => {
        const texto = item.querySelector(".avance-curriculo-contenido")?.textContent.trim() ?? "";
        return typeof patron === "string" ? texto === patron : patron.test(texto);
    });
};

const leerStorageCompleto = (win) => {
    const claves = Array.from({ length: win.localStorage.length }, (_, indice) => (
        win.localStorage.key(indice)
    )).filter(Boolean).sort();

    return Object.fromEntries(claves.map((clave) => [clave, win.localStorage.getItem(clave)]));
};

describe("Materias", () => {
    beforeEach(() => {
        estadoInicial();
    });

    it("carga la pagina en la vista de materias", () => {
        cy.get("body").should("be.visible");
        cy.get("#materias").should("have.class", "activo");
        cy.get("#vista-planificacion").should("not.be.visible");
        cy.get("#seccion-informacion").should("be.visible");
        cy.get("#seccion-configuracion").should("be.visible");
        cy.get("#seccion-filtros").should("be.visible");
        cy.get("#titulo-principal-texto").should("contain", "0");
    });

    it("muestra GitHub y LinkedIn al pie de la barra lateral", () => {
        cy.viewport(1280, 800);
        cy.reload();

        cy.get("#redes-sociales").should("be.visible").within(() => {
            cy.get("#github-link")
                .should("have.attr", "aria-label", "GitHub")
                .find("img")
                .should("be.visible")
                .and(($imagen) => {
                    expect($imagen[0].naturalWidth).to.be.greaterThan(0);
                });
            cy.get("#linkedin-link")
                .should("have.attr", "aria-label", "LinkedIn")
                .find("img")
                .should("be.visible")
                .and(($imagen) => {
                    expect($imagen[0].naturalWidth).to.be.greaterThan(0);
                });
        });

        cy.get("#cuenta-firebase").next().should("have.id", "redes-sociales");

        cy.get("#navbar").then(($navbar) => {
            cy.get("#redes-sociales").then(($redes) => {
                const navbar = $navbar[0].getBoundingClientRect();
                const redes = $redes[0].getBoundingClientRect();
                expect(navbar.bottom - redes.bottom).to.be.closeTo(20, 1);
            });
        });

        cy.get('label[for="mi-toggle-modo-oscuro"]').click();
        cy.get("#github-link .red-social-icono").should("not.have.css", "filter", "none");
    });

    it("muestra Proyecto de Grado solo en la ultima seccion", () => {
        materiaVisible("PG");
        cy.get("#secciones > .container-seccion").last().within(() => {
            cy.get(".boton-materia").should("have.length", 1).and("have.id", "PG");
        });
        cy.get("#secciones > .container-seccion").not(":last").find("#PG").should("not.exist");
    });

    it("activa y persiste el modo oscuro", () => {
        cy.get("#config-modo-oscuro").should("be.visible");
        cy.get("#mi-toggle-modo-oscuro").should("not.be.checked");

        cy.get('label[for="mi-toggle-modo-oscuro"]').click();

        cy.get("body").should("have.class", "modo-oscuro");
        cy.get("#mi-toggle-modo-oscuro").should("be.checked");
        cy.window().then((win) => {
            expect(win.localStorage.getItem("modoOscuro")).to.equal("true");
        });

        cy.reload();

        cy.get("body").should("have.class", "modo-oscuro");
        cy.get("#mi-toggle-modo-oscuro").should("be.checked");

        cy.get("#planificacion").click();
        cy.get("#config-modo-oscuro").should("be.visible");

        cy.get("#avance").click();
        cy.get("#config-modo-oscuro").should("be.visible");
    });

    it("vuelve desde avance a materias y restaura filtros y configuracion", () => {
        cy.get("#avance").click();
        cy.get("#vista-avance").should("be.visible");
        cy.get("#seccion-aviso-avance").should("be.visible");

        cy.get("#materias").click();

        cy.get("#materias").should("have.class", "activo");
        cy.get("#avance").should("not.have.class", "activo");
        cy.get("#vista-avance").should("not.be.visible");
        cy.get("#seccion-aviso-avance").should("not.be.visible");
        cy.get("#seccion-informacion").should("be.visible");
        cy.get("#seccion-configuracion").should("be.visible");
        cy.get("#seccion-filtros").should("be.visible");
        cy.get("#config-opcionales").should("be.visible");
        cy.get("#config-matematica-inicial").should("be.visible");
    });

    it("permite minimizar informacion, configuracion y filtros", () => {
        cy.get("#seccion-informacion summary").click();
        cy.get("#seccion-configuracion summary").click();
        cy.get("#seccion-filtros summary").click();

        cy.get("#seccion-informacion").should("not.have.attr", "open");
        cy.get("#seccion-configuracion").should("not.have.attr", "open");
        cy.get("#seccion-filtros").should("not.have.attr", "open");
    });

    it("cambia una materia habilitada entre aprobada, exonerada y habilitada", () => {
        colorMateria("GAL1", COLOR.habilitada);
        cy.get("#GAL1").should("have.attr", "aria-description", "Materia habilitada.");
        cy.get("#GAL2").should("have.attr", "aria-description", "Materia no habilitada.");
        cy.get("#seccion-informacion").should("contain", "Curso aprobado, sin créditos.")
            .and("contain", "Materia exonerada, con créditos.");

        aprobarMateria("GAL1");
        colorMateria("GAL1", COLOR.aprobada);
        cy.get("#GAL1").should("have.attr", "aria-description", "Curso aprobado, sin créditos.");
        cy.get("#GAL2").should("have.attr", "aria-description", "Materia habilitada.");

        aprobarMateria("GAL1");
        colorMateria("GAL1", COLOR.exonerada);
        cy.get("#GAL1").should("have.attr", "aria-description", "Materia exonerada.");

        aprobarMateria("GAL1");
        colorMateria("GAL1", COLOR.habilitada);
        cy.get("#GAL1").should("have.attr", "aria-description", "Materia habilitada.");
        cy.get("#GAL2").should("have.attr", "aria-description", "Materia no habilitada.");
    });

    it("acredita Introducción a la Computación en un clic y quita sus créditos en el siguiente", () => {
        cy.get("#mi-toggle-plan").should("be.enabled");
        cy.get('label[for="mi-toggle-plan"]').click();
        colorMateria("IC", COLOR.habilitada);
        cy.get("#IC").click();
        colorMateria("IC", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 5");
        cy.reload();
        colorMateria("IC", COLOR.exonerada);
        cy.get("#IC").click();
        colorMateria("IC", COLOR.habilitada);
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 0");
    });

    it("acredita el curso guardado de CCE y conserva Temas Avanzados", () => {
        const previas = ["GAL1", "MD1", "CDIV", "CDIVV", "PI", "P2", "P3", "PYE"];
        estadoInicial({ exoneradas: [...previas, "TACCE"], aprobadas: [...previas, "TACCE", "CCE"] });
        colorMateria("CCE", COLOR.exonerada);
        colorMateria("TACCE", COLOR.exonerada);
        cy.reload();
        colorMateria("CCE", COLOR.exonerada);
        colorMateria("TACCE", COLOR.exonerada);
        cy.window().then((win) => {
            const completas = [...previas, "CCE", "TACCE"];
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(completas);
            expect(JSON.parse(win.localStorage.getItem("materiasAprobadas"))).to.have.members(completas);
        });
    });

    it("Legislación sólo registra la materia completa al acreditar el examen", () => {
        estadoInicial({ storage: { registros: JSON.stringify([{ area: "Total", creditos: 250 }]) } });
        colorMateria("LRI", COLOR.habilitada);
        cy.get("#LRI").click();
        colorMateria("LRI", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 256");
        cy.get("#LRI").click();
        colorMateria("LRI", COLOR.habilitada);
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 250");
    });

    it("no marca una materia deshabilitada y abre sus previas", () => {
        colorMateria("PYE", COLOR.deshabilitada);

        cy.get("#PYE").click();

        cy.get("#popup-container").should("be.visible");
        cy.get("#popup-materia-contenido").should("contain", "Previas")
            .and("contain", "Aprobar el curso de Cálculo Diferencial e Integral en Varias Variables")
            .and("contain", "Exonerar Geometría y Álgebra Lineal 1");
        cy.get("#previaDe").click();
        cy.get("#popup-materia-contenido").should("contain", "La aprobación del curso de Probabilidad y Estadística es requisito para:")
            .and("contain", "La exoneración de Probabilidad y Estadística es requisito para:");
        colorMateria("PYE", COLOR.deshabilitada);
    });

    it("expresa la previa de Taller de Programación como exoneración", () => {
        cy.get("#IIS").click();
        cy.get("#popup-materia-contenido").should("contain", "Exonerar Taller de Programación");
        cy.get("#cerrar-popup").click();
        cy.get("#TP").click();
        cy.get("#previaDe").click();
        cy.get("#popup-materia-contenido").should("contain", "La exoneración de Taller de Programación es requisito para:");
    });

    it("muestra las previas de EDA y mantiene pendiente su primer dictado", () => {
        estadoInicial({ aprobadas: ["PI"] });
        colorMateria("EDA", COLOR.deshabilitada);
        cy.get("#EDA").click();
        cy.get("#popup-materia-contenido").should("contain", "Exonerar Programación 1")
            .and("contain", "Aprobar el curso de Programación Imperativa")
            .and("contain", "Exonerar Programación 2")
            .and("not.contain", "pendientes de confirmación")
            .and("not.contain", "Dictado previsto");
        cy.get("#informacion").click();
        cy.get("#popup-materia-contenido").should("not.contain", "Adaptaciones de la carrera")
            .and("not.contain", "Trayectoria del plan 2025");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasAprobadas"))).not.to.include("EDA");
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).not.to.include("EDA");
        });
    });

    it("abre las previas de EDA al hacer clic con Programación 2 exonerada", () => {
        estadoInicial({ exoneradas: ["PI", "P2"] });
        colorMateria("EDA", COLOR.deshabilitada);
        cy.get("#EDA").click();
        cy.get("#popup-materia-contenido").should("be.visible")
            .and("contain", "Previas de Estructuras de Datos y Algoritmos")
            .and("contain", "Programación 2");
        cy.get("#mensaje-usuario.visible").should("not.exist");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(["PI", "P2"]);
        });
    });

    it("usa las previas de EDA del plan seleccionado en la ficha y al recargar", () => {
        const ficha = () => cy.get("#popup-materia-contenido");
        const abrirFicha = () => cy.get("#EDA").click();
        abrirFicha();
        ficha().should("contain", "Exonerar Programación 1")
            .and("contain", "Para rendir el examen")
            .and("not.contain", "Aprobar el curso de Estructuras de Datos y Algoritmos")
            .and("contain", "Exonerar Programación Imperativa");
        cy.get("#cerrar-popup").click();
        cy.get("#mi-toggle-plan").check({ force: true });
        abrirFicha();
        ficha().should("contain", "Aprobar el curso de Programación Imperativa")
            .and("not.contain", "Aprobar el curso de Estructuras de Datos y Algoritmos")
            .and("contain", "Exonerar Programación Imperativa")
            .and("contain", "Programación 2")
            .and("not.contain", "Programación 1");
        cy.reload();
        abrirFicha();
        ficha().should("contain", "Exonerar Programación Imperativa").and("not.contain", "Programación 1");
        cy.get("#cerrar-popup").click();
        cy.get("#mi-toggle-plan").uncheck({ force: true });
        abrirFicha();
        ficha().should("contain", "Exonerar Programación 1");
    });

    it("omite el curso propio en las previas de Diseño Lógico y Lógica", () => {
        const ficha = () => cy.get("#popup-materia-contenido");
        cy.get("#DL").click();
        ficha().should("contain", "15 créditos en Ciencias Experimentales")
            .and("not.contain", "Aprobar el curso de Diseño Lógico")
            .and("not.contain", "Para rendir el examen");
        cy.get("#previaDe").click();
        ficha().should("not.contain", "- Diseño Lógico");
        cy.get("#cerrar-popup").click();

        cy.get("#LG").click();
        ficha().should("not.contain", "Aprobar el curso de Lógica");
        ficha().contains("Para rendir el examen").next()
            .should("contain", "No cumplir lo siguiente")
            .and("contain", "Exonerar Herramientas de Modelización y Análisis");
        ficha().should("not.contain", "inscripción");
        cy.get("#previaDe").click();
        ficha().should("not.contain", "- Lógica");
    });

    it("muestra MI como previa directa de Cálculo en Una Variable y solo Cálculo en la ficha de Varias Variables", () => {
        estadoInicial({ storage: { MI: "true" } });
        cy.get("#CDIV").click();
        const ficha = () => cy.get("#popup-materia-contenido");
        ficha().should("contain", "Aprobar el curso de Matemática Inicial")
            .and("contain", "Exonerar Matemática Inicial");
        ficha().find('input[type="checkbox"]').should("not.exist");
        cy.get("#cerrar-popup").click();
        cy.get("#CDIVV").click();
        ficha().should("contain", "Aprobar el curso de Cálculo Diferencial e Integral en una Variable")
            .and("contain", "Exonerar Cálculo Diferencial e Integral en una Variable")
            .and("not.contain", "Matemática Inicial");
    });

    it("conserva el curso propio como alternativa al examen de Herramientas y Ecuaciones Diferenciales", () => {
        estadoInicial({ exoneradas: ["MD1", "LG"] });
        const ficha = () => cy.get("#popup-materia-contenido");
        cy.get("#HMA").click();
        ficha().find('input[type="checkbox"]').should("not.exist");
        ficha().contains("Para rendir el examen").next()
            .should("contain", "Debe cumplir alguna de las siguientes opciones")
            .and("contain", "Aprobar el curso de Herramientas de Modelización y Análisis")
            .and("contain", "No cumplir lo siguiente")
            .and("contain", "Exonerar Lógica");
        cy.get("#previaDe").click();
        ficha().should("not.contain", "- Herramientas de Modelización y Análisis");
        cy.get("#cerrar-popup").click();

        cy.get("#ED").click();
        ficha().contains("Para rendir el examen").next()
            .should("contain", "Debe cumplir alguna de las siguientes opciones")
            .and("contain", "Aprobar el curso de Introducción a las Ecuaciones Diferenciales")
            .and("contain", "Exonerar Geometría y Álgebra Lineal 2");
        cy.get("#previaDe").click();
        ficha().should("not.contain", "- Introducción a las Ecuaciones Diferenciales");
    });

    it("mantiene consistentes las previas y los creditos al desmarcar", () => {
        exonerarMaterias(["CDIV", "MD1", "CDIVV"]);
        cy.get("#titulo-principal-texto").should("contain", "35");

        aprobarMateria("CDIV");

        colorMateria("CDIV", COLOR.habilitada);
        colorMateria("MD1", COLOR.exonerada);
        colorMateria("CDIVV", COLOR.deshabilitada);
        cy.get("#titulo-principal-texto").should("contain", "9");
    });

    it("conserva Herramientas cursada antes de Lógica sin duplicar los créditos de 1997", () => {
        exonerarMateria("HMA");
        aprobarMateria("MD1");
        exonerarMateria("LG");

        colorMateria("HMA", COLOR.exonerada);
        colorMateria("MD1", COLOR.aprobada);
        colorMateria("LG", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "12");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasAprobadas"))).to.have.members(["MD1", "LG", "HMA"]);
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(["LG", "HMA"]);
        });

        cy.reload();

        colorMateria("HMA", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "12");
    });

    it("mantiene el caso de AGI y PAI al perder creditos", () => {
        exonerarMaterias([
            "CDIV",
            "MD1",
            "P1",
            "CTS",
            "Ec",
            "F1",
            "CDIVV",
            "LG",
            "P2",
            "F2",
            "TRE",
            "AC",
            "DAED",
            "F3",
        ]);
        colorMateria("AGI", COLOR.deshabilitada);
        cy.get("#titulo-principal-texto").should("contain", "137");

        exonerarMateria("PCIC");
        colorMateria("AGI", COLOR.habilitada);
        cy.get("#titulo-principal-texto").should("contain", "140");

        exonerarMateria("AGI");
        exonerarMateria("PAI");
        cy.get("#titulo-principal-texto").should("contain", "150");

        aprobarMateria("PCIC");
        colorMateria("PCIC", COLOR.habilitada);
        colorMateria("AGI", COLOR.deshabilitada);
        colorMateria("PAI", COLOR.deshabilitada);
        cy.get("#titulo-principal-texto").should("contain", "137");
    });

    it("permite cargar un ejemplo largo y persistirlo al recargar", () => {
        cy.get('label[for="mi-toggle-MI"]').click();
        exonerarMaterias(ejemploMaterias);

        cy.get("#titulo-principal-texto").should("contain", "276");

        cy.reload();

        cy.get("#mi-toggle-MI").should("be.checked");
        ejemploMaterias.forEach((id) => {
            colorMateria(id, COLOR.exonerada);
        });
        cy.get("#titulo-principal-texto").should("contain", "276");
    });
});

describe("Configuracion y filtros", () => {
    beforeEach(() => {
        estadoInicial();
    });

    it("usa los valores default de configuracion", () => {
        cy.get("#mi-toggle-opcionales").should("be.checked");
        cy.get("#mi-toggle-plan").should("not.be.checked");
        cy.get("#mi-toggle-MI").should("not.be.checked");
        cy.get("#MI").should("not.exist");
        cy.get("#FC").should("exist");
        cy.get("#MD1").should("exist");
    });

    it("recalcula las materias que dependen de Cálculo al activar Matemática Inicial o quitar su aprobación", () => {
        exonerarMaterias(["GAL1", "CDIV", "CDIVV"]);
        cy.get('label[for="mi-toggle-MI"]').click();
        cy.get("#mi-toggle-MI").should("be.checked");
        colorMateria("MI", COLOR.habilitada);
        colorMateria("CDIV", COLOR.deshabilitada);
        colorMateria("CDIVV", COLOR.deshabilitada);
        colorMateria("GAL1", COLOR.exonerada);

        aprobarMateria("MI");
        colorMateria("CDIV", COLOR.habilitada);
        aprobarMateria("CDIV");
        colorMateria("CDIVV", COLOR.habilitada);
        aprobarMateria("MI");
        cy.get("#MI").click();
        colorMateria("CDIV", COLOR.deshabilitada);
        colorMateria("CDIVV", COLOR.deshabilitada);
        cy.get('label[for="mi-toggle-MI"]').click();
        cy.get("#mi-toggle-MI").should("not.be.checked");
        cy.get("#MI").should("not.exist");
        colorMateria("CDIV", COLOR.habilitada);
        colorMateria("GAL1", COLOR.exonerada);
    });

    [
        { nombre: "Ingeniería 1997", plan2025: false, analista: false },
        { nombre: "Analista 1997", plan2025: false, analista: true },
        { nombre: "Ingeniería 2025", plan2025: true, analista: false },
    ].forEach(({ nombre, plan2025, analista }) => {
        it(`mantiene Matemática Inicial como obligatoria en lista y planificación para ${nombre}`, () => {
            cy.get("#CDIV").should("exist");
            if (plan2025) cy.get("#mi-toggle-plan").check({ force: true });
            if (analista) cy.get("#toggle-titulo-avance").check({ force: true });
            cy.get("#mi-toggle-MI").check({ force: true });
            cy.get("#mi-toggle-opcionales").uncheck({ force: true });
            materiaVisible("MI");
            cy.get("#MI").should("have.text", "Matemática Inicial (4)");
            cy.get("#AGI").should("not.be.visible");
            cy.reload();
            cy.get("#mi-toggle-MI").should("be.checked");
            cy.get("#mi-toggle-opcionales").should("not.be.checked");
            cy.get("#mi-toggle-plan").should(plan2025 ? "be.checked" : "not.be.checked");
            cy.get("#toggle-titulo-avance").should(analista ? "be.checked" : "not.be.checked");
            materiaVisible("MI");
            cy.get("#MI").should("have.text", "Matemática Inicial (4)");
            colorMateria("CDIV", COLOR.deshabilitada);

            irAPlanificacion();
            agregarPeriodo();
            abrirElegirMaterias();
            primerPeriodo().contains("label", "Mostrar opcionales").click();
            materiasParaElegir().contains("button", /^Matemática Inicial \(4\)$/).should("be.visible");
            materiasParaElegir().should("not.contain", "Cálculo Diferencial e Integral en una Variable");
            cy.get("#mi-toggle-MI").uncheck({ force: true });
            materiasParaElegir().should("not.contain", "Matemática Inicial");
            materiasParaElegir().should("contain", "Cálculo Diferencial e Integral en una Variable");
            cy.get("#materias").click();
            cy.get("#MI").should("not.exist");
            cy.reload();
            cy.get("#mi-toggle-MI").should("not.be.checked");
            cy.get("#MI").should("not.exist");
        });
    });

    it("muestra el aviso en las materias que dejaron de dictarse", () => {
        const aviso = 'img[src="icons/ex-resized.webp"]';
        cy.contains("#seccion-informacion .info", "La materia dejó de dictarse.").find(aviso).should("be.visible");
        cy.get("#MD1, #P1").each(($materia) => {
            cy.wrap($materia).find(aviso).should("have.attr", "alt", "Dejó de dictarse.");
        });
        cy.get("#PI, #P2, #EDA").find(aviso).should("not.exist");
        cy.get('label[for="mi-toggle-plan"]').click();
        cy.get("#P1").find(aviso).should("exist");
        cy.get("#FC").find(aviso).should("not.exist");
    });

    it("activa y desactiva plan 2025", () => {
        cy.get('label[for="mi-toggle-plan"]').click();
        cy.get("#mi-toggle-plan").should("be.checked");
        materiaVisible("FC");
        materiaVisible("IC");
        cy.get("#MD1").should("not.exist");

        cy.get('label[for="mi-toggle-plan"]').click();
        cy.get("#mi-toggle-plan").should("not.be.checked");
        materiaVisible("MD1");
        materiaVisible("FC");
        cy.get("#IC").should("not.exist");
    });

    it("filtra las materias de Ingeniería y de Analista 2025 en Montevideo", () => {
        cy.get('label[for="mi-toggle-plan"]').click();

        cy.get("#FC").invoke("text").should("match", /\(9\)$/);
        cy.get("#IC").invoke("text").should("match", /\(5\)$/);
        cy.get("#PI").invoke("text").should("match", /\(10\)$/);
        cy.get("#EDA").should("have.text", "Estructuras de Datos y Algoritmos (10)");
        cy.get("#CTS").invoke("text").should("match", /\*$/);

        cy.get('label[for="mi-toggle-opcionales"]').click();

        materiaVisible("FC");
        materiaVisible("IC");
        materiaVisible("PI");
        materiaVisible("HMA");
        materiaVisible("FCAC");
        materiaVisible("PG");
        materiaVisible("IIO");
        materiaVisible("PIS");
        cy.get("#CTS").should("not.be.visible");

        cy.get('label[for="toggle-titulo-avance"]').click();
        cy.get("#PG").should("not.be.visible");
        cy.get("#IIO").should("not.be.visible");
        cy.get("#PIS").should("not.be.visible");
        materiaVisible("HMA");
        materiaVisible("FCAC");
        cy.get('label[for="mi-toggle-MI"]').click();
        materiaVisible("MI");
    });

    it("mantiene mutuamente excluyentes FC y MD1 en el Plan 1997", () => {
        exonerarMateria("FC");
        colorMateria("FC", COLOR.exonerada);
        colorMateria("MD1", COLOR.deshabilitada);

        aprobarMateria("FC");
        colorMateria("FC", COLOR.habilitada);
        colorMateria("MD1", COLOR.habilitada);

        exonerarMateria("MD1");
        colorMateria("MD1", COLOR.exonerada);
        colorMateria("FC", COLOR.deshabilitada);
    });

    it("acepta PI como previa equivalente a P1 y las mantiene mutuamente excluyentes", () => {
        colorMateria("P2", COLOR.deshabilitada);

        aprobarMateria("PI");
        colorMateria("PI", COLOR.aprobada);
        colorMateria("P2", COLOR.habilitada);

        aprobarMateria("PI");
        colorMateria("PI", COLOR.exonerada);
        colorMateria("P1", COLOR.deshabilitada);
        colorMateria("P2", COLOR.habilitada);

        aprobarMateria("PI");
        colorMateria("PI", COLOR.habilitada);
        colorMateria("P1", COLOR.habilitada);
        colorMateria("P2", COLOR.deshabilitada);

        exonerarMateria("P1");
        colorMateria("P1", COLOR.exonerada);
        colorMateria("PI", COLOR.deshabilitada);
        colorMateria("P2", COLOR.habilitada);
    });

    it("acepta PI exonerada en previas que exigian exonerar P1", () => {
        estadoInicial({
            aprobadas: ["PI", "MD1", "P2"],
            exoneradas: ["PI", "MD1"],
        });

        colorMateria("P3", COLOR.habilitada);
    });

    it("al exonerar una equivalente elimina la aprobacion de la otra", () => {
        aprobarMateria("PI");
        exonerarMateria("P1");

        colorMateria("P1", COLOR.exonerada);
        colorMateria("PI", COLOR.deshabilitada);
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasAprobadas"))).to.have.members(["P1"]);
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(["P1"]);
        });

        estadoInicial();
        aprobarMateria("P1");
        exonerarMateria("PI");

        colorMateria("PI", COLOR.exonerada);
        colorMateria("P1", COLOR.deshabilitada);
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasAprobadas"))).to.have.members(["PI"]);
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(["PI"]);
        });
    });

    it("conserva el estado de FC al cambiar entre planes", () => {
        exonerarMateria("FC");

        cy.get('label[for="mi-toggle-plan"]').click();
        colorMateria("FC", COLOR.exonerada);
        cy.get("#MD1").should("not.exist");

        cy.get('label[for="mi-toggle-plan"]').click();
        colorMateria("FC", COLOR.exonerada);
        colorMateria("MD1", COLOR.deshabilitada);
    });

    it("persiste plan 2025 y matematica inicial al recargar", () => {
        cy.get('label[for="mi-toggle-plan"]').click();
        cy.get('label[for="mi-toggle-MI"]').click();
        exonerarMaterias(["FC", "IC", "MI"]);
        cy.get("#titulo-principal-texto").should("contain", "18");

        cy.reload();

        cy.get("#mi-toggle-plan").should("be.checked");
        cy.get("#mi-toggle-MI").should("be.checked");
        colorMateria("FC", COLOR.exonerada);
        colorMateria("IC", COLOR.exonerada);
        colorMateria("MI", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "18");
    });

    it("oculta y muestra opcionales", () => {
        cy.get("#CTS").scrollIntoView().should("be.visible");

        cy.get('label[for="mi-toggle-opcionales"]').click();
        cy.get("#mi-toggle-opcionales").should("not.be.checked");
        cy.get("#CTS").should("not.be.visible");

        cy.reload();

        cy.get("#mi-toggle-opcionales").should("not.be.checked");
        cy.get("#CTS").should("not.be.visible");

        cy.get('label[for="mi-toggle-opcionales"]').click();
        cy.get("#mi-toggle-opcionales").should("be.checked");
        cy.get("#CTS").scrollIntoView().should("be.visible");
    });

    it("cambia asteriscos de opcionales segun titulo", () => {
        cy.get("#config-titulo-avance").should("be.visible");
        cy.get("#PYE").invoke("text").should("match", /\(10\)$/);

        cy.get("#toggle-titulo-avance").check({ force: true });

        cy.get("#PYE").invoke("text").should("match", /\(10\)\*$/);
        cy.get("#CDIV").invoke("text").should("match", /\(13\)$/);
    });

    [1997, 2025].forEach((plan) => {
        it(`actualiza las opcionales al cambiar de título desde Planificar en el plan ${plan}`, () => {
            if (plan === 2025) cy.get('label[for="mi-toggle-plan"]').click();
            irAPlanificacion();
            cy.get('label[for="toggle-titulo-avance"]').click();
            cy.get("#materias").click();
            cy.get("#MN").scrollIntoView().should("be.visible").invoke("text").should("match", /\*$/);

            cy.get('label[for="mi-toggle-opcionales"]').click();
            cy.get("#MN").should("not.be.visible");
            irAPlanificacion();
            cy.get('label[for="toggle-titulo-avance"]').click();
            cy.get("#materias").click();
            cy.get("#MN").scrollIntoView().should("be.visible").invoke("text").should("not.match", /\*$/);
        });
    });

    it("filtra por semestre y calidad libre", () => {
        cy.get("#select-filtrar-semestre").select("primero");
        cy.get("#CTS").scrollIntoView().should("be.visible");
        cy.get("#Ec").should("not.be.visible");

        cy.get("#select-filtrar-semestre").select("segundo");
        cy.get("#CTS").should("not.be.visible");
        cy.get("#Ec").scrollIntoView().should("be.visible");

        cy.get("#select-filtrar-semestre").select("libre");
        cy.get("#GAL1").scrollIntoView().should("be.visible");
        cy.get("#P1").should("not.be.visible");
    });

    it("filtra por texto ignorando tildes", () => {
        cy.get("#input-buscar-materia").type("economia");

        cy.get("#Ec").scrollIntoView().should("be.visible");
        cy.get("#GAL1").should("not.be.visible");
    });

    it("encuentra los cursos de Cálculo por nombre y por sigla", () => {
        const buscar = (texto) => cy.get("#input-buscar-materia").clear().type(texto);
        buscar("integral en una variable");
        cy.get("#CDIV").should("be.visible").and("contain", "Cálculo Diferencial e Integral en una Variable");
        cy.get("#CDIVV").should("not.be.visible");
        buscar("cdivv");
        cy.get("#CDIVV").should("be.visible").and("contain", "Cálculo Diferencial e Integral en Varias Variables");
        cy.get("#CDIV").should("not.be.visible");
        buscar("calculo divv");
        cy.get("#CDIVV").should("be.visible");
    });

    it("usa las áreas y los créditos del plan seleccionado en el catálogo", () => {
        cy.get("#select-filtrar-area").select("creditosEnAC_SO_RC");
        materiaVisible("TSI");
        cy.get("#SO").should("contain", "(12)");
        cy.get("#mi-toggle-plan").check({ force: true });
        cy.get("#select-filtrar-area").should("have.value", "").select("creditos2025FS");
        materiaVisible("SO");
        cy.get("#SO").should("contain", "(8)");
        cy.get("#RC").should("contain", "(10)");
        cy.get("#TSI").should("not.be.visible");
        cy.get("#select-filtrar-area").select("creditos2025CA");
        materiaVisible("AA");
        cy.get("#AA").should("contain", "(10)");
        cy.get("#mi-toggle-plan").uncheck({ force: true });
        cy.get("#SO").should("contain", "(12)");
    });

    it("aplica el área y la búsqueda en Materias y sólo conserva el semestre al recargar", () => {
        cy.get("#select-filtrar-semestre").select("segundo");
        cy.get("#select-filtrar-area").select("creditosEnProg");
        cy.get("#P1").scrollIntoView().should("be.visible");
        cy.get("#GAL1").should("not.be.visible");
        cy.get("#input-buscar-materia").type("Imperativa");
        cy.get("#PI").scrollIntoView().should("be.visible");
        cy.get("#P1").should("not.be.visible");

        cy.reload();
        cy.get("#select-filtrar-semestre").should("have.value", "segundo");
        cy.get("#input-buscar-materia").should("have.value", "");
        cy.get("#select-filtrar-area").should("have.value", "");
        cy.get("#GAL1").scrollIntoView().should("be.visible");
        cy.get("#CTS").should("not.be.visible");
    });
});

describe("Popups y datos guardados", () => {
    beforeEach(() => {
        estadoInicial();
    });

    it("no muestra el acceso ni el popup de ver areas", () => {
        cy.get("#areas").should("not.exist");
        cy.get("#popup-areas").should("not.exist");
    });

    it("resetea progreso, creditos y planificacion", () => {
        exonerarMateria("CDIV");
        cy.get('label[for="mi-toggle-opcionales"]').click();
        cy.get("#titulo-principal-texto").should("contain", "13");
        irAPlanificacion();
        agregarPeriodo();

        cy.get("#reset").click();
        cy.get("#popup-container").should("be.visible");
        cy.get("#boton-confirmar-borrar").click();

        cy.get("#vista-planificacion").should("contain", "No hay semestres planificados");
        cy.get("#materias").click();
        cy.get("#mi-toggle-opcionales").should("be.checked");
        colorMateria("CDIV", COLOR.habilitada);
        cy.get("#titulo-principal-texto").should("contain", "0");
    });

    it("agrega y elimina creditos manuales", () => {
        cy.get("#ajustar-creditos").click();
        cy.get("#select-agregar-creditos").select("Total");
        cy.get("#input-agregar-creditos").type("5");
        cy.get("#boton-agregar-creditos").click();

        cy.get("#titulo-principal-texto").should("contain", "5");
        cy.get("#tabla-registros").should("contain", "Total");
        cy.get(".boton-eliminar-registro").click();
        cy.get("#titulo-principal-texto").should("contain", "0");
    });

    it("conserva los ajustes manuales de cada plan sin mezclarlos", () => {
        estadoInicial({
            storage: { registros: JSON.stringify([
                { area: "creditosEnProg", creditos: 10 }, { area: "Total", creditos: 2 },
                { area: "creditos2025FC", creditos: 5 }, { area: "Total2025", creditos: 3 },
            ]) },
        });
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 12");
        cy.get("#mi-toggle-plan").check({ force: true });
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 8");
        cy.get("#ajustar-creditos").click();
        cy.get("#tabla-registros").should("contain", "Fundamentos de Computación").and("not.contain", "Programación");
        cy.get("#select-agregar-creditos").select("Total2025");
        cy.get("#tabla-registros .boton-eliminar-registro").first().click();
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 3");
        cy.reload();
        cy.get("#mi-toggle-plan").should("be.checked").uncheck({ force: true });
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 12");
    });

    it("reconstruye los creditos por area desde los registros guardados", () => {
        estadoInicial({
            storage: {
                registros: JSON.stringify([{ area: "Total", creditos: 5 }]),
                creditosPorArea: JSON.stringify([["Total", 99]]),
            },
        });

        cy.get("#titulo-principal-texto").should("contain", "5");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("registros"))).to.deep.equal([
                { area: "Total", creditos: 5 },
            ]);
            expect(JSON.parse(win.localStorage.getItem("creditosPorArea"))).to.deep.equal([
                ["Total", 5],
            ]);
        });
    });

    it("descarta registros de creditos locales invalidos y persiste el estado limpio", () => {
        estadoInicial({
            storage: {
                registros: JSON.stringify([
                    { area: "Total", creditos: 1.5 },
                    { area: "areaDesconocida", creditos: 7 },
                    { area: "creditosEnProg", creditos: 3 },
                ]),
                creditosPorArea: JSON.stringify([
                    ["Total", 1.5],
                    ["areaDesconocida", 7],
                    ["creditosEnProg", 100],
                ]),
            },
        });

        cy.get("#titulo-principal-texto").should("contain", "3");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("registros"))).to.deep.equal([
                { area: "creditosEnProg", creditos: 3 },
            ]);
            expect(JSON.parse(win.localStorage.getItem("creditosPorArea"))).to.deep.equal([
                ["creditosEnProg", 3],
            ]);
        });
    });

    it("avisa sin alerts si los creditos manuales no son enteros", () => {
        cy.window().then((win) => {
            cy.stub(win, "alert").as("alert");
        });

        cy.get("#ajustar-creditos").click();
        cy.get("#select-agregar-creditos").select("Total");
        cy.get("#input-agregar-creditos").invoke("val", "1.5").trigger("input");
        cy.get("#boton-agregar-creditos").click();

        cy.get("#mensaje-usuario").should("contain", "entero");
        cy.get("@alert").should("not.have.been.called");
        cy.get("#titulo-principal-texto").should("contain", "0");
    });

    it("copia un backup con los datos relevantes", () => {
        exonerarMateria("GAL1");
        cy.get('label[for="mi-toggle-opcionales"]').click();
        cy.get("#avance").click();
        cy.get("#mi-toggle-avance-faltantes").check({ force: true });

        cy.window().then((win) => {
            win.localStorage.setItem("inscripcionesVigentes", '["curso:MI"]');
            Object.defineProperty(win.navigator, "clipboard", {
                configurable: true,
                value: {
                    writeText: cy.stub().resolves().as("writeText"),
                },
            });
        });

        cy.get("#copiar-datos").click();

        cy.get("@writeText").should("have.been.calledOnce");
        cy.get("@writeText").then((stub) => {
            const textoCopiado = stub.getCall(0).args[0];
            const backup = JSON.parse(textoCopiado);
            expect(backup.aplicacion).to.equal("materias-app");
            expect(backup.version).to.equal(1);
            expect(JSON.parse(backup.datos.materiasExoneradas)).to.include("GAL1");
            expect(JSON.parse(backup.datos.seleccionOpcionales)).to.equal(false);
            expect(JSON.parse(backup.datos.avanceSoloFaltantes)).to.equal(true);
            expect(backup.datos.vistaSeleccionada).to.equal("avance");
            expect(backup.datos).not.to.have.property("inscripcionesVigentes");
        });
        cy.get("#mensaje-usuario").should("contain", "Datos copiados");
    });

    it("no borra datos al intentar cargar un JSON sin claves reconocidas", () => {
        exonerarMateria("GAL1");

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", "{\"foo\":1}").trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#mensaje-usuario").should("contain", "no contiene datos reconocidos");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.include("GAL1");
        });
        colorMateria("GAL1", COLOR.exonerada);
    });

    it("conserva todo el estado si un dato interno del JSON es invalido", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["MD1"]),
                materiasExoneradas: JSON.stringify(["MD1"]),
                semestre: "segundo",
                planificacionSemestres: '[{"semestre":"primero","materias":',
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.get('label[for="mi-toggle-opcionales"]').click();
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#popup-container").should("be.visible");
        cy.get("#mensaje-usuario").should("contain", "planificacionSemestres");
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
        colorMateria("MD1", COLOR.habilitada);
        cy.get("#mi-toggle-opcionales").should("not.be.checked");
    });

    it("rechaza una planificación que acredita a la vez Programación 2 y Estructuras de Datos y Algoritmos", () => {
        const plan = [{ semestre: "primero", materias: [
            { nombre: "P2", resultado: "exonerada" },
            { nombre: "EDA", resultado: "exonerada" }
        ] }];
        const backup = { planificacionSemestres: JSON.stringify(plan) };
        exonerarMateria("GAL1");
        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();
        cy.get("#mensaje-usuario").should("contain", "no acumulan créditos");
        cy.window().then(win => {
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.include("GAL1");
        });
    });

    it("rechaza creditos importados fraccionarios sin cambiar el estado", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                registros: JSON.stringify([{ area: "Total", creditos: 1.5 }]),
                creditosPorArea: JSON.stringify([["Total", 1.5]]),
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#mensaje-usuario").invoke("text").should("match", /enter[oa]/);
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
    });

    it("rechaza exoneradas que no figuran tambien como aprobadas sin cambiar el estado", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["MD1"]),
                materiasExoneradas: JSON.stringify(["MD1", "GAL1"]),
                semestre: "segundo",
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#popup-container").should("be.visible");
        cy.get("#mensaje-usuario").should("contain", 'Falta "GAL1" en la lista materiasAprobadas del respaldo.');
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
        colorMateria("MD1", COLOR.habilitada);
    });

    it("rechaza un estado importado con FC y MD1 exoneradas", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["FC", "MD1"]),
                materiasExoneradas: JSON.stringify(["FC", "MD1"]),
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#mensaje-usuario").should("contain", "no pueden figurar juntas");
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
    });

    it("rechaza un estado importado con P1 y PI exoneradas", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["P1", "PI"]),
                materiasExoneradas: JSON.stringify(["P1", "PI"]),
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#mensaje-usuario").should("contain", "no pueden figurar juntas");
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
    });

    it("permite equivalentes exoneradas en estados independientes al planificar desde cero", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["P1", "MD1"]),
                materiasExoneradas: JSON.stringify(["P1", "MD1"]),
                planificacionUsaEstadoActual: JSON.stringify(false),
                planificacionExoneradasBase: JSON.stringify(["PI", "FC"]),
                inscripcionesVigentes: JSON.stringify(["examen:HMA"]),
            },
        };

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#popup-container").should("not.be.visible");
        cy.get("#mensaje-usuario").should("contain", "Datos cargados");
        colorMateria("P1", COLOR.exonerada);
        colorMateria("MD1", COLOR.exonerada);
        cy.window().then((win) => {
            expect(win.localStorage.getItem("inscripcionesVigentes")).to.equal(null);
            expect(JSON.parse(win.localStorage.getItem("planificacionUsaEstadoActual"))).to.equal(false);
            expect(JSON.parse(win.localStorage.getItem("planificacionExoneradasBase")))
                .to.have.members(["PI", "FC"]);
        });
    });

    it("rechaza equivalentes exoneradas dentro de la misma base independiente", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                planificacionUsaEstadoActual: JSON.stringify(false),
                planificacionExoneradasBase: JSON.stringify(["P1", "PI"]),
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#mensaje-usuario").should("contain", "no pueden figurar juntas");
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
    });

    it("recupera respaldos con créditos duplicados en un semestre y permite volver a cargarlos", () => {
        const planAnterior = [{
            semestre: "segundo",
            materias: ["P1", "PI", "MD1", "FC"].map(nombre => ({ nombre, resultado: "exonerada" })),
        }];
        const cargar = (texto) => {
            cy.get("#importar-datos").click();
            cy.get("#textarea-importar-datos").invoke("val", texto).trigger("input");
            cy.get("#boton-cargar-datos").click();
            cy.get("#popup-container").should("not.be.visible");
            cy.get("#mensaje-usuario").should("contain", "Datos cargados");
        };
        cargar(JSON.stringify({
            aplicacion: "materias-app",
            version: 1,
            datos: { planificacionSemestres: JSON.stringify(planAnterior) },
        }));
        irAPlanificacion();
        const verificar = () => {
            periodo(0).find("> summary").should("contain", "19 créditos, total 19");
            cy.window().then(win => {
                const [semestre] = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
                expect(semestre.materias).to.deep.equal([
                    { nombre: "P1", resultado: "exonerada" },
                    { nombre: "PI", resultado: "curso" },
                    { nombre: "MD1", resultado: "exonerada" },
                    { nombre: "FC", resultado: "curso" },
                ]);
            });
        };
        verificar();
        cy.window().then(win => {
            Object.defineProperty(win.navigator, "clipboard", {
                configurable: true,
                value: { writeText: cy.stub().resolves().as("copiarPlan") },
            });
        });
        cy.get("#copiar-datos").click();
        cy.get("@copiarPlan").then(stub => cargar(stub.firstCall.args[0]));
        verificar();
    });

    it("permite importar pares equivalentes si estan solamente aprobados", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["P1", "PI", "MD1", "FC"]),
                materiasExoneradas: JSON.stringify([]),
            },
        };

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#popup-container").should("not.be.visible");
        cy.get("#mensaje-usuario").should("contain", "Datos cargados");
        colorMateria("P1", COLOR.aprobada);
        colorMateria("PI", COLOR.aprobada);
        colorMateria("MD1", COLOR.aprobada);
        colorMateria("FC", COLOR.aprobada);
    });

    it("restaura el estado anterior si localStorage falla durante la escritura", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["MD1"]),
                materiasExoneradas: JSON.stringify(["MD1"]),
                planificacionSemestres: JSON.stringify([]),
            },
        };
        let storageAnterior;

        exonerarMateria("GAL1");
        cy.window().then((win) => {
            storageAnterior = leerStorageCompleto(win);
            const storagePrototype = win.Storage.prototype;
            const setItemOriginal = storagePrototype.setItem;
            let escrituraInterrumpida = false;

            cy.stub(storagePrototype, "setItem").callsFake(function (clave, valor) {
                if (!escrituraInterrumpida && clave === "planificacionSemestres") {
                    escrituraInterrumpida = true;
                    throw new Error("Fallo simulado de localStorage");
                }
                return setItemOriginal.call(this, clave, valor);
            });
        });

        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#mensaje-usuario").should("contain", "estado anterior se conservó");
        cy.window().then((win) => {
            expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
        });
        colorMateria("GAL1", COLOR.exonerada);
        colorMateria("MD1", COLOR.habilitada);
    });

    it("carga un JSON valido y actualiza el estado sin recargar la pagina", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["GAL1"]),
                materiasExoneradas: JSON.stringify(["GAL1"]),
                semestre: "segundo",
            },
        };

        irAPlanificacion();
        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#popup-container").should("not.be.visible");
        cy.get("#mensaje-usuario").should("contain", "Datos cargados");
        cy.get("#materias").should("have.class", "activo");
        cy.get("#planificacion").should("not.have.class", "activo");
        colorMateria("GAL1", COLOR.exonerada);
        cy.get("#select-filtrar-semestre").should("have.value", "segundo");
    });

    it("carga un JSON desde avance sin dejar la vista vieja activa", () => {
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["GAL1"]),
                materiasExoneradas: JSON.stringify(["GAL1"]),
                vistaSeleccionada: "materias",
            },
        };

        cy.get("#avance").click();
        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#materias").should("have.class", "activo");
        cy.get("#avance").should("not.have.class", "activo");
        cy.get("#seccion-aviso-avance").should("not.be.visible");
        colorMateria("GAL1", COLOR.exonerada);
    });

    it("importa una vista retirada como Materias y recupera el progreso y el plan ignorando la búsqueda y el área antiguas", () => {
        const materiasPlanificadas = [{ nombre: "P1", resultado: "exonerada" }];
        const backup = {
            aplicacion: "materias-app",
            version: 1,
            datos: {
                materiasAprobadas: JSON.stringify(["CDIV", "GAL1"]),
                materiasExoneradas: JSON.stringify(["CDIV"]),
                seleccionOpcionales: "false",
                vistaSeleccionada: "vista-retirada",
                filtroTextoMateria: "Cálculo",
                filtroAreaMateria: "creditosEnM",
                planificacionUsaEstadoActual: "true",
                planificacionSemestres: JSON.stringify([
                    { semestre: "primero", materias: materiasPlanificadas, abierto: true },
                ]),
            },
        };

        cy.get("#avance").click();
        cy.get("#importar-datos").click();
        cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
        cy.get("#boton-cargar-datos").click();

        cy.get("#popup-container").should("not.be.visible");
        cy.get("#mensaje-usuario").should("contain", "Datos cargados");
        cy.get("#materias").should("have.class", "activo");
        cy.get("#avance").should("not.have.class", "activo");
        colorMateria("CDIV", COLOR.exonerada);
        colorMateria("GAL1", COLOR.aprobada);
        cy.get("#input-buscar-materia").should("have.value", "");
        cy.get("#select-filtrar-area").should("have.value", "");
        cy.get("#mi-toggle-opcionales").should("not.be.checked");
        cy.window().then((win) => {
            expect(win.localStorage.getItem("vistaSeleccionada")).to.equal("materias");
            expect(win.localStorage.getItem("filtroTextoMateria")).to.be.null;
            expect(win.localStorage.getItem("filtroAreaMateria")).to.be.null;
            expect(JSON.parse(win.localStorage.getItem("planificacionSemestres"))[0].materias)
                .to.deep.equal(materiasPlanificadas);
        });
        cy.reload();
        cy.get("#materias").should("have.class", "activo");
        colorMateria("CDIV", COLOR.exonerada);
        colorMateria("GAL1", COLOR.aprobada);
        cy.get("#mi-toggle-opcionales").should("not.be.checked");
        irAPlanificacion();
        materiasSeleccionadas().should("contain", "Programación 1");
    });

    it("rechaza una vista importada que no sea texto sin cambiar los datos", () => {
        let storageAnterior;
        exonerarMateria("GAL1");
        cy.window().then((win) => { storageAnterior = leerStorageCompleto(win); });
        cy.get("#importar-datos").click();

        [123, false, {}].forEach((vistaSeleccionada) => {
            const backup = {
                aplicacion: "materias-app",
                version: 1,
                datos: {
                    materiasAprobadas: JSON.stringify(["CDIV"]),
                    materiasExoneradas: JSON.stringify(["CDIV"]),
                    vistaSeleccionada,
                },
            };
            cy.get("#textarea-importar-datos").invoke("val", JSON.stringify(backup)).trigger("input");
            cy.get("#boton-cargar-datos").click();
            cy.get("#popup-container").should("be.visible");
            cy.get("#mensaje-usuario").should("contain", "vistaSeleccionada").and("contain", "texto");
            cy.window().then((win) => {
                expect(leerStorageCompleto(win)).to.deep.equal(storageAnterior);
            });
            colorMateria("GAL1", COLOR.exonerada);
            colorMateria("CDIV", COLOR.habilitada);
        });
    });
});

describe("Planificacion", () => {
    beforeEach(() => {
        estadoInicial();
    });

    it("muestra planificacion en pagina y la mantiene al recargar", () => {
        irAPlanificacion();

        cy.get("#planificacion").should("have.class", "activo");
        cy.get("#vista-planificacion").should("contain", "Planificaci");
        cy.get("#seccion-informacion").should("be.visible");
        cy.get("#seccion-configuracion").should("be.visible");
        cy.get("#config-titulo-avance").should("be.visible");
        cy.get("#seccion-filtros").should("not.be.visible");
        cy.get("#mi-toggle-opcionales").should("not.be.visible");

        cy.reload();

        cy.get("#planificacion").should("have.class", "activo");
        cy.get("#vista-planificacion").should("be.visible");
        cy.get("#seccion-informacion").should("be.visible");
        cy.get("#seccion-configuracion").should("be.visible");
        cy.get("#config-titulo-avance").should("be.visible");
        cy.get("#seccion-filtros").should("not.be.visible");
        cy.get("#mi-toggle-opcionales").should("not.be.visible");
    });

    it("usa PI aprobada como previa equivalente para ofrecer P2", () => {
        estadoInicial({ aprobadas: ["PI"] });
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();

        materiasParaElegir().contains("button", /Programaci.n 2 \(12\)/)
            .scrollIntoView()
            .should("be.visible")
            .and("not.have.class", "materia-fuera-semestre");
    });

    it("habilita cursar Cálculo después del curso ganado de MI y rendirlo después de su exoneración", () => {
        estadoInicial({
            aprobadas: ["MD1", "LG"],
            storage: { MI: "true", inscripcionesVigentes: JSON.stringify(["curso:MI", "examen:HMA"]) },
            planificacion: [
                { semestre: "primero", materias: [{ nombre: "MI", resultado: "habilitada" }], elegirMateriasAbierto: true },
                { semestre: "examenes", materias: [{ nombre: "LG", resultado: "habilitada" }], elegirMateriasAbierto: true },
                { semestre: "segundo", materias: [], elegirMateriasAbierto: true },
            ],
        });
        irAPlanificacion();
        const unaVariable = "Cálculo Diferencial e Integral en una Variable";
        const variasVariables = "Cálculo Diferencial e Integral en Varias Variables";
        const examenes = () => periodo(1).find(".planificador-elegir-materias");
        const segundoSemestre = () => periodo(2).find(".planificador-elegir-materias");
        materiasParaElegir().should("not.contain", unaVariable);
        examenes().should("not.contain", unaVariable);
        segundoSemestre().should("not.contain", unaVariable);
        examenes().contains("button", "Herramientas de Modelización y Análisis").click();
        materiasSeleccionadasPeriodo(0).contains("button", "Matemática Inicial").click();
        examenes().should("not.contain", unaVariable);
        segundoSemestre().should("contain", unaVariable);
        materiasSeleccionadasPeriodo(0).contains("button", "Matemática Inicial").click();
        materiasParaElegir().should("not.contain", unaVariable);
        examenes().should("not.contain", variasVariables);
        examenes().contains("button", unaVariable).click();
        cy.reload();
        materiasSeleccionadasPeriodo(0).should("contain", "Matemática Inicial");
        materiasSeleccionadasPeriodo(1).should("contain", "Lógica")
            .and("contain", "Herramientas de Modelización y Análisis")
            .and("contain", unaVariable);
    });

    it("solo usa resultados de periodos anteriores para ofrecer materias", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "primero",
                    materias: [{ nombre: "P2", resultado: "curso" }],
                    abierto: true,
                    elegirMateriasAbierto: true,
                    mostrarMateriasNoDictadas: true,
                },
                {
                    semestre: "segundo",
                    materias: [
                        { nombre: "PI", resultado: "exonerada" },
                        { nombre: "P2", resultado: "curso" },
                    ],
                    abierto: true,
                    elegirMateriasAbierto: true,
                    mostrarMateriasNoDictadas: true,
                },
                {
                    semestre: "primero",
                    materias: [],
                    abierto: true,
                    elegirMateriasAbierto: true,
                    mostrarMateriasNoDictadas: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(0).should("contain", "Sin materias seleccionadas");
        materiasSeleccionadasPeriodo(1).should("not.contain", "Programación 2");
        periodo(0).find(".planificador-elegir-materias").should("not.contain", "Programación 2");
        periodo(1).find(".planificador-elegir-materias").should("not.contain", "Programación 2");
        periodo(2).find(".planificador-elegir-materias")
            .contains("button", /Programaci.n 2 \(12\)/)
            .scrollIntoView()
            .should("be.visible");
    });

    it("normaliza la planificacion al cambiar el estado actual con la pestaña cerrada", () => {
        estadoInicial({
            aprobadas: ["P1"],
            planificacion: [
                {
                    semestre: "primero",
                    materias: [{ nombre: "P2", resultado: "curso" }],
                    abierto: true,
                },
            ],
        });

        cy.get("#materias").should("have.class", "activo");
        cy.get("#P1").click().click();

        cy.get("#materias").should("have.class", "activo");
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([]);
        });
    });

    it("mantiene independientes las materias equivalentes del mismo periodo", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [
                        { nombre: "P1", resultado: "curso" },
                        { nombre: "PI", resultado: "curso" },
                    ],
                    abierto: true,
                    mostrarMateriasNoDictadas: true,
                },
                {
                    semestre: "primero",
                    materias: [{ nombre: "P2", resultado: "habilitada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación 1");
        materiasSeleccionadasPeriodo(0).should("contain", "Programación Imperativa");
        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");

        materiasSeleccionadasPeriodo(0).contains("button", /Programaci.n Imperativa \(10\)/).click();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación 1");
        materiasSeleccionadasPeriodo(0).contains("button", /Programaci.n Imperativa \(10\)/)
            .should("have.css", "background-color", COLOR.exonerada);
        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");
        periodo(0).contains("summary", "Elegir materias").click();
        periodo(0).find(".planificador-elegir-materias").should("not.contain", "Programación 1");

        const p1 = () => materiasSeleccionadasPeriodo(0).contains("button", /Programaci.n 1 \(10\)/);
        p1().click();
        p1().should("have.css", "background-color", COLOR.habilitada);
        p1().click();
        p1().should("have.css", "background-color", COLOR.aprobada);
        periodo(0).find("> summary").should("contain", "10 créditos, total 10");

        materiasSeleccionadasPeriodo(0).contains("button", /Programaci.n Imperativa \(10\)/).click();

        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([
                { nombre: "P1", resultado: "curso" },
                { nombre: "PI", resultado: "habilitada" },
            ]);
            expect(planificacion[1].materias).to.deep.equal([
                { nombre: "P2", resultado: "habilitada" },
            ]);
        });
    });

    it("una exoneracion posterior no modifica periodos anteriores", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [{ nombre: "P1", resultado: "curso" }],
                    abierto: true,
                    mostrarMateriasNoDictadas: true,
                },
                {
                    semestre: "primero",
                    materias: [{ nombre: "P2", resultado: "curso" }],
                    abierto: true,
                    mostrarMateriasNoDictadas: true,
                },
                {
                    semestre: "segundo",
                    materias: [{ nombre: "PI", resultado: "curso" }],
                    abierto: true,
                    mostrarMateriasNoDictadas: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(2).contains("button", /Programaci.n Imperativa \(10\)/).click();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación 1");
        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");
        materiasSeleccionadasPeriodo(2).contains("button", /Programaci.n Imperativa \(10\)/)
            .should("have.css", "background-color", COLOR.exonerada);
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([
                { nombre: "P1", resultado: "curso" },
            ]);
            expect(planificacion[1].materias).to.deep.equal([
                { nombre: "P2", resultado: "curso" },
            ]);
            expect(planificacion[2].materias).to.deep.equal([
                { nombre: "PI", resultado: "exonerada" },
            ]);
        });

        cy.reload();

        cy.get("#planificacion").should("have.class", "activo");
        materiasSeleccionadasPeriodo(0).should("contain", "Programación 1");
        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");
        materiasSeleccionadasPeriodo(2).contains("button", /Programaci.n Imperativa \(10\)/)
            .should("have.css", "background-color", COLOR.exonerada);
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([
                { nombre: "P1", resultado: "curso" },
            ]);
            expect(planificacion[1].materias).to.deep.equal([
                { nombre: "P2", resultado: "curso" },
            ]);
            expect(planificacion[2].materias).to.deep.equal([
                { nombre: "PI", resultado: "exonerada" },
            ]);
        });

        materiasSeleccionadasPeriodo(2).contains("button", /Programaci.n Imperativa \(10\)/).click();

        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");
    });

    it("ofrece P2 en un periodo intermedio por el curso previo de P1", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [{ nombre: "P1", resultado: "curso" }],
                    abierto: true,
                },
                {
                    semestre: "primero",
                    materias: [],
                    abierto: true,
                    mostrarMateriasNoDictadas: true,
                },
                {
                    semestre: "segundo",
                    materias: [{ nombre: "PI", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        periodo(1).contains("summary", "Elegir materias").click();

        periodo(1).find(".planificador-elegir-materias")
            .contains("button", /Programaci.n 2 \(12\)/)
            .scrollIntoView()
            .should("be.visible");
    });

    it("una exoneracion previa impide planificar su equivalente despues", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [{ nombre: "P1", resultado: "exonerada" }],
                    abierto: true,
                },
                {
                    semestre: "primero",
                    materias: [{ nombre: "P2", resultado: "exonerada" }],
                    abierto: true,
                },
                {
                    semestre: "primero",
                    materias: [{ nombre: "DAED", resultado: "exonerada" }],
                    abierto: true,
                },
                {
                    semestre: "segundo",
                    materias: [{ nombre: "PI", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(0).contains("button", /Programaci.n 1 \(10\)/)
            .should("have.css", "background-color", COLOR.exonerada);
        materiasSeleccionadasPeriodo(1).contains("button", /Programaci.n 2 \(12\)/)
            .should("have.css", "background-color", COLOR.exonerada);
        materiasSeleccionadasPeriodo(2).contains("button", /Did.ctica de Algoritmos/)
            .should("have.css", "background-color", COLOR.exonerada);
        materiasSeleccionadasPeriodo(3).should("contain", "Sin materias seleccionadas");
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([
                { nombre: "P1", resultado: "exonerada" },
            ]);
            expect(planificacion[1].materias).to.deep.equal([
                { nombre: "P2", resultado: "exonerada" },
            ]);
            expect(planificacion[2].materias).to.deep.equal([
                { nombre: "DAED", resultado: "exonerada" },
            ]);
            expect(planificacion[3].materias).to.deep.equal([]);
        });

        cy.reload();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación 1");
        materiasSeleccionadasPeriodo(1).should("contain", "Programación 2");
        materiasSeleccionadasPeriodo(2).should("contain", "Didáctica de Algoritmos");
        materiasSeleccionadasPeriodo(3).should("contain", "Sin materias seleccionadas");
    });

    it("descarta un examen invalido de P1 sin eliminar el curso planificado de PI", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [{ nombre: "PI", resultado: "curso" }],
                    abierto: true,
                },
                {
                    semestre: "examenes",
                    materias: [{ nombre: "P1", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(0).contains("button", /Programaci.n Imperativa \(10\)/)
            .should("have.css", "background-color", COLOR.aprobada);
        materiasSeleccionadasPeriodo(1).should("contain", "Sin materias seleccionadas");
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([
                { nombre: "PI", resultado: "curso" },
            ]);
            expect(planificacion[1].materias).to.deep.equal([]);
        });

        cy.reload();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación Imperativa");
        materiasSeleccionadasPeriodo(1).should("contain", "Sin materias seleccionadas");
    });

    it("conserva una exoneracion valida de PI en examen al normalizar y recargar", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [{ nombre: "PI", resultado: "curso" }],
                    abierto: true,
                },
                {
                    semestre: "examenes",
                    materias: [{ nombre: "PI", resultado: "habilitada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(1).contains("button", /Programaci.n Imperativa \(10\)/).click();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación Imperativa");
        materiasSeleccionadasPeriodo(1).contains("button", /Programaci.n Imperativa \(10\)/)
            .should("have.css", "background-color", COLOR.exonerada);
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([
                { nombre: "PI", resultado: "curso" },
            ]);
            expect(planificacion[1].materias).to.deep.equal([
                { nombre: "PI", resultado: "exonerada" },
            ]);
        });

        cy.reload();

        materiasSeleccionadasPeriodo(0).should("contain", "Programación Imperativa");
        materiasSeleccionadasPeriodo(1).contains("button", /Programaci.n Imperativa \(10\)/)
            .should("have.css", "background-color", COLOR.exonerada);
    });

    it("conserva materias anteriores aunque una regla negativa cambie despues", () => {
        estadoInicial({
            planificacion: [
                {
                    semestre: "segundo",
                    materias: [{ nombre: "HMA", resultado: "exonerada" }],
                    abierto: true,
                },
                {
                    semestre: "primero",
                    materias: [{ nombre: "MD1", resultado: "curso" }],
                    abierto: true,
                },
                {
                    semestre: "primero",
                    materias: [{ nombre: "LG", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(0).should("contain", "Herramientas de Modelización y Análisis");
        materiasSeleccionadasPeriodo(1).should("contain", "Matemática Discreta 1");
        materiasSeleccionadasPeriodo(2).should("contain", "Lógica");
        periodo(2).find("> summary").should("contain", "total 12");

        cy.reload();

        materiasSeleccionadasPeriodo(0).should("contain", "Herramientas de Modelización y Análisis");
        materiasSeleccionadasPeriodo(1).should("contain", "Matemática Discreta 1");
        materiasSeleccionadasPeriodo(2).should("contain", "Lógica");
    });

    it("restaura Herramientas y Lógica ya exoneradas en la base independiente", () => {
        estadoInicial({
            usaEstadoActual: false,
            exoneradasBase: ["HMA", "MD1", "LG"],
        });
        irAPlanificacion();

        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("planificacionExoneradasBase")))
                .to.have.members(["HMA", "MD1", "LG"]);
        });
        cy.contains("#vista-planificacion summary", "Materias exoneradas (3)").scrollIntoView().should("be.visible");
    });

    it("mantiene coherente la proyeccion sin modificar el estado actual", () => {
        estadoInicial({
            aprobadas: ["HMA", "MD1"],
            exoneradas: ["HMA", "MD1"],
            planificacion: [
                {
                    semestre: "primero",
                    materias: [{ nombre: "LG", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });
        irAPlanificacion();

        materiasSeleccionadasPeriodo(0).should("contain", "Lógica");
        periodo(0).find("> summary").should("contain", "total 21");
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas")))
                .to.have.members(["HMA", "MD1"]);
        });
    });

    it("muestra informacion al ir desde avance a planificacion", () => {
        cy.get("#avance").click();
        cy.get("#seccion-informacion").should("not.be.visible");

        cy.get("#planificacion").click();

        cy.get("#planificacion").should("have.class", "activo");
        cy.get("#vista-planificacion").should("be.visible");
        cy.get("#seccion-informacion").should("be.visible");
        cy.get("#seccion-configuracion").should("be.visible");
    });

    it("vuelve desde planificacion a materias", () => {
        irAPlanificacion();

        cy.get("#materias").click();

        cy.get("#materias").should("have.class", "activo");
        cy.get("#vista-planificacion").should("not.be.visible");
        cy.get("#seccion-filtros").should("be.visible");
        cy.get("#GAL1").scrollIntoView().should("be.visible");
    });

    it("agrega un periodo, elige materias y cambia el resultado planificado", () => {
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();

        primerPeriodo().contains("summary", /Semestre \(0 materias/).should("exist");
        primerPeriodo().contains("button", "Aplicar al estado actual").should("be.visible");
        materiasParaElegir().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();

        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/)
            .should("have.css", "background-color", COLOR.habilitada);

        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();
        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/)
            .should("have.css", "background-color", COLOR.aprobada);

        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();
        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/)
            .should("have.css", "background-color", COLOR.exonerada);

        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();
        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/)
            .should("have.css", "background-color", COLOR.habilitada);

        materiasSeleccionadas().contains("button", /^X$/).click();
        materiasSeleccionadas().should("contain", "Sin materias seleccionadas");
    });

    it("permite cambiar el nombre de un periodo y persistirlo", () => {
        irAPlanificacion();
        agregarPeriodo();

        primerPeriodo().find(".input-nombre-planificador").clear().type("Segundo año");
        primerPeriodo().contains("summary", /Segundo a.o \(0 materias/).should("exist");

        cy.reload();

        primerPeriodo().find(".input-nombre-planificador").should("have.value", "Segundo año");
        primerPeriodo().contains("summary", /Segundo a.o \(0 materias/).should("exist");
    });

    it("muestra creditos y asterisco de opcionales al elegir materias", () => {
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();

        materiasParaElegir().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).should("be.visible");
        materiasParaElegir().find("button").then(($botones) => {
            const textos = [...$botones].map((boton) => boton.textContent);
            expect(textos.some((texto) => /\(\d+\)\*$/.test(texto))).to.equal(true);
        });
    });

    it("filtra opcionales por periodo en planificacion", () => {
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();

        materiasParaElegir().contains("button", /Ciencia, Tecnolog.a y Sociedad \(8\)\*/).should("be.visible");

        primerPeriodo().contains("label", "Mostrar opcionales").click();

        materiasParaElegir().should("not.contain", "Ciencia, Tecnolog");
        materiasParaElegir().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).should("be.visible");
    });

    it("no muestra secciones de materias al cambiar configuracion dentro de planificacion", () => {
        irAPlanificacion();
        agregarPeriodo();

        cy.get('label[for="mi-toggle-MI"]').click();

        cy.get("#vista-planificacion").should("be.visible");
        cy.get("#MI").should("not.be.visible");
    });

    it("filtra por semestre de dictado y ofrece Procesamiento Cuántico en el semestre impar", () => {
        estadoInicial({ exoneradas: ["CDIV", "GAL1", "CDIVV", "GAL2", "PYE"] });
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();

        materiasParaElegir().contains("button", "Procesamiento Cuántico de la Información")
            .should("not.have.class", "materia-fuera-semestre");
        materiasParaElegir().should("not.contain", "Herramientas de Modelización y Análisis");
        materiasParaElegir().contains("button", /^Programación 1 \(10\)$/).should("not.exist");

        primerPeriodo().contains("label", "Mostrar materias fuera del semestre").click();

        materiasParaElegir().contains("button", "Herramientas de Modelización y Análisis")
            .scrollIntoView()
            .should("be.visible")
            .and("have.class", "materia-fuera-semestre");
    });

    it("en periodo de examenes permite materias libres sin curso y no muestra no libres sin curso", () => {
        irAPlanificacion();
        agregarPeriodo();
        primerPeriodo().find("select.selector-planificador").select("examenes");
        abrirElegirMaterias();

        materiasParaElegir().contains("button", /Matem.tica Discreta 1 \(9\)/).should("exist");
        materiasParaElegir().contains("button", "Ciencia, Tecnología y Sociedad").should("exist");
        materiasParaElegir().contains("button", /Programaci.n Imperativa \(10\)\*/)
            .scrollIntoView()
            .should("be.visible");
        materiasParaElegir().contains("button", /^Programaci.n 1 \(10\)$/).should("not.exist");
        materiasParaElegir().contains("button", /^Programaci.n 2 \(12\)$/).should("not.exist");
        materiasParaElegir().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/).click();

        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/)
            .should("have.css", "background-color", COLOR.habilitada);

        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/).click();
        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/)
            .should("have.css", "background-color", COLOR.exonerada);

        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/).click();
        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/)
            .should("have.css", "background-color", COLOR.habilitada);
    });

    it("acredita el curso guardado de Introducción a la Computación una sola vez aunque también esté planificado", () => {
        const nombre = "Introducción a la Computación";
        estadoInicial({
            aprobadas: ["GAL1", "IC"],
            exoneradas: ["GAL1"],
            storage: { FC: "true" },
            planificacion: [
                { semestre: "primero", materias: [{ nombre: "IC", resultado: "curso" }] },
                { semestre: "examenes", materias: [{ nombre: "IC", resultado: "exonerada" }], elegirMateriasAbierto: true },
            ],
        });
        colorMateria("IC", COLOR.exonerada);
        colorMateria("GAL1", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 14");
        irAPlanificacion();
        materiasSeleccionadasPeriodo(0).should("not.contain", nombre);
        periodo(0).find("> summary").should("contain", "0 créditos, total 14");
        materiasSeleccionadasPeriodo(1).should("not.contain", nombre);
        periodo(1).find(".planificador-elegir-materias").should("not.contain", nombre);
        cy.reload();
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(["GAL1", "IC"]);
            const periodos = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(periodos[0].materias).to.deep.equal([]);
            expect(periodos[1].materias).to.deep.equal([]);
        });
    });

    it("recupera y aplica el curso planificado de Introducción a la Computación como exonerado", () => {
        estadoInicial({
            exoneradas: ["GAL1"],
            storage: { FC: "true" },
            planificacion: [
                { semestre: "primero", materias: [{ nombre: "IC", resultado: "curso" }] },
                { semestre: "examenes", materias: [{ nombre: "IC", resultado: "exonerada" }] },
            ],
        });
        irAPlanificacion();
        const nombre = "Introducción a la Computación";
        materiasSeleccionadasPeriodo(0).contains("button", nombre).should("have.css", "background-color", COLOR.exonerada);
        periodo(0).find("> summary").should("contain", "5 créditos, total 14");
        materiasSeleccionadasPeriodo(1).should("not.contain", nombre);
        cy.reload();
        periodo(0).contains("button", "Aplicar al estado actual").click();
        cy.window().then((win) => {
            expect(JSON.parse(win.localStorage.getItem("materiasExoneradas"))).to.have.members(["GAL1", "IC"]);
        });
        periodo(0).find("> summary").should("contain", "0 créditos, total 14");
    });

    it("ofrece el examen libre de AGI y permite aprobar la cursada actual directamente", () => {
        const nombre = "Administración General para Ingenieros";
        estadoInicial({
            storage: { registros: JSON.stringify([{ area: "Total", creditos: 140 }]) },
            planificacion: [
                { semestre: "primero", materias: [{ nombre: "AGI", resultado: "habilitada" }] },
                { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
            ],
        });
        irAPlanificacion();
        const curso = () => materiasSeleccionadasPeriodo(0).contains("button", nombre);
        const examenes = () => periodo(1).find(".planificador-elegir-materias");
        examenes().contains("button", nombre).should("exist");
        curso().click();
        curso().should("have.css", "background-color", COLOR.exonerada);
        periodo(0).find("> summary").should("contain", "5 créditos, total 145");
        examenes().should("not.contain", nombre);
        curso().click();
        curso().should("have.css", "background-color", COLOR.habilitada);
        examenes().contains("button", nombre).click();
        materiasSeleccionadasPeriodo(1).contains("button", nombre).click();
        periodo(1).find("> summary").should("contain", "5 créditos, total 145");
    });

    it("conserva el curso histórico de AGI para cursar PAI y exige exonerar AGI para su examen", () => {
        const administracion = "Administración General para Ingenieros";
        const practica = "Práctica de Administración para Ingenieros";
        estadoInicial({
            storage: { registros: JSON.stringify([{ area: "Total", creditos: 140 }]) },
            planificacion: [
                { semestre: "segundo", materias: [], elegirMateriasAbierto: true },
                { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
                { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
            ],
        });
        colorMateria("AGI", COLOR.habilitada);
        cy.get("#PAI").click();
        cy.get("#popup-materia-contenido").should("contain", `Aprobar el curso de ${administracion}`)
            .and("contain", "Para rendir el examen")
            .and("contain", `Exonerar ${administracion}`);
        cy.get("#cerrar-popup").click();
        cy.get("#AGI").click();
        cy.reload();
        colorMateria("AGI", COLOR.aprobada);
        colorMateria("PAI", COLOR.habilitada);
        cy.get("#titulo-principal-texto").should("contain", "Créditos: 140");
        irAPlanificacion();
        periodo(0).find(".planificador-elegir-materias").contains("button", practica).should("exist");
        const primerExamen = () => periodo(1).find(".planificador-elegir-materias");
        const segundoExamen = () => periodo(2).find(".planificador-elegir-materias");
        primerExamen().should("not.contain", practica);
        segundoExamen().should("not.contain", practica);
        primerExamen().contains("button", administracion).click();
        materiasSeleccionadasPeriodo(1).contains("button", administracion).click();
        periodo(1).find("> summary").should("contain", "5 créditos, total 145");
        segundoExamen().contains("button", practica).click();
        materiasSeleccionadasPeriodo(2).contains("button", practica).click();
        periodo(2).find("> summary").should("contain", "5 créditos, total 150");
    });

    it("acredita Topología y Análisis Real al completar el curso con su oral", () => {
        const nombre = "Topología y Análisis Real";
        estadoInicial({
            exoneradas: ["CDIV", "CDIVV", "GAL1"],
            planificacion: [
                { semestre: "primero", materias: [{ nombre: "TAR", resultado: "habilitada" }] },
                { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
            ],
        });
        irAPlanificacion();
        periodo(1).find(".planificador-elegir-materias").should("not.contain", nombre);
        materiasSeleccionadasPeriodo(0).contains("button", nombre).click();
        materiasSeleccionadasPeriodo(0).contains("button", nombre).should("have.css", "background-color", COLOR.exonerada);
        periodo(0).find("> summary").should("contain", "10 créditos, total 45");
    });

    it("en Redes el curso habilita el examen y los créditos se suman en el período de examen", () => {
        const nombre = "Redes de Computadoras";
        const textoBase = `${nombre} (12)`;
        estadoInicial({
            exoneradas: ["CDIV", "GAL1", "MD1", "PI", "P2", "LG", "P3", "AC", "SO"],
            planificacion: [
                { semestre: "segundo", materias: [{ nombre: "RC", resultado: "habilitada" }] },
                { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
            ],
        });
        irAPlanificacion();
        const curso = () => materiasSeleccionadasPeriodo(0).contains("button", nombre);
        const disponibles = () => periodo(1).find(".planificador-elegir-materias");
        disponibles().should("not.contain", nombre);
        curso().click();
        curso().should("have.text", `${textoBase} (Curso ganado)`)
            .and("have.css", "background-color", COLOR.aprobada);
        periodo(0).find("> summary").should("contain", "0 créditos, total 102");
        disponibles().contains("button", nombre).should("exist");
        curso().click();
        curso().should("have.css", "background-color", COLOR.habilitada);
        disponibles().should("not.contain", nombre);
        curso().click();
        disponibles().contains("button", nombre).click();
        materiasSeleccionadasPeriodo(1).contains("button", nombre).click();
        cy.reload();
        curso().should("have.css", "background-color", COLOR.aprobada);
        materiasSeleccionadasPeriodo(1).contains("button", nombre)
            .should("have.text", textoBase)
            .and("have.css", "background-color", COLOR.exonerada);
        periodo(1).find("> summary").should("contain", "12 créditos, total 114");
    });

    [
        { id: "FO", nombre: "Fundamentos de Optimización", creditos: 6, previas: ["CDIV", "CDIVV", "GAL1", "GAL2", "PI"] },
        { id: "GSEAP", nombre: "Gestión de Software para Equipos Altamente Performantes", creditos: 9,
            previas: ["GAL1", "MD1", "CDIV", "PI", "P2", "P3", "P4", "MD2", "LG", "FBD", "TP", "IIS"] },
        { id: "EDA", nombre: "Estructuras de Datos y Algoritmos", creditos: 10, previas: ["PI"], marcaOpcional: "" },
    ].forEach(({ id, nombre, creditos, previas, marcaOpcional = "*" }) => {
        it(`permite aprobar ${nombre} durante el curso o por examen con curso ganado`, () => {
            estadoInicial({
                exoneradas: previas,
                planificacion: [
                    { semestre: "primero", materias: [{ nombre: id, resultado: "habilitada" }] },
                    { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
                ],
            });
            irAPlanificacion();
            const curso = () => materiasSeleccionadasPeriodo(0).contains("button", nombre);
            const disponibles = () => periodo(1).find(".planificador-elegir-materias");
            curso().should("have.text", `${nombre} (${creditos})${marcaOpcional}`);
            disponibles().should("not.contain", nombre);
            curso().click();
            curso().should("have.css", "background-color", COLOR.aprobada);
            periodo(0).find("> summary").should("contain", ", 0 créditos,");
            disponibles().contains("button", nombre).click();
            materiasSeleccionadasPeriodo(1).contains("button", nombre).click();
            periodo(1).find("> summary").should("contain", `, ${creditos} créditos,`);
            curso().click();
            curso().should("have.css", "background-color", COLOR.exonerada);
            periodo(0).find("> summary").should("contain", `, ${creditos} créditos,`);
            materiasSeleccionadasPeriodo(1).should("not.contain", nombre);
            periodo(1).find("> summary").should("contain", ", 0 créditos,");
        });
    });

    [
        { historial: "sin previas", cursos: [], completas: [], disponible: false },
        { historial: "con el curso de Programación 1", cursos: ["P1"], completas: [], disponible: false },
        { historial: "con Programación 1 exonerada", cursos: [], completas: ["P1"], disponible: true },
        { historial: "con el curso de Programación Imperativa", cursos: ["PI"], completas: [], disponible: true },
        { historial: "con los cursos de Imperativa y Programación 2", cursos: ["PI", "P2"], completas: [], disponible: true },
        { historial: "con Programación 2 exonerada", cursos: ["PI"], completas: ["P2"], disponible: false },
    ].forEach(({ historial, cursos, completas, disponible }) => {
        it(`determina si se puede planificar EDA ${historial}`, () => {
            estadoInicial({
                aprobadas: [...cursos, ...completas],
                exoneradas: completas,
                planificacion: [{ semestre: "primero", materias: [], elegirMateriasAbierto: true }],
            });
            irAPlanificacion();
            materiasParaElegir().contains("button", "Estructuras de Datos y Algoritmos")
                .should(disponible ? "exist" : "not.exist");
        });
    });

    it("en 2025 exige exonerar Imperativa para planificar el examen de EDA", () => {
        const nombre = "Estructuras de Datos y Algoritmos";
        estadoInicial({
            aprobadas: ["PI", "EDA"],
            storage: { FC: "true" },
            planificacion: [{ semestre: "examenes", materias: [], elegirMateriasAbierto: true }],
        });
        irAPlanificacion();
        materiasParaElegir().should("not.contain", nombre);
        cy.get("#materias").click();
        exonerarMateria("PI");
        irAPlanificacion();
        materiasParaElegir().contains("button", nombre).should("exist");
    });

    it("al pasar de 1997 a 2025, P1 sola deja de habilitar el curso y el examen de EDA", () => {
        const nombre = "Estructuras de Datos y Algoritmos";
        estadoInicial({
            exoneradas: ["P1"],
            planificacion: [
                { semestre: "primero", materias: [{ nombre: "EDA", resultado: "curso" }], elegirMateriasAbierto: true },
                { semestre: "examenes", materias: [], elegirMateriasAbierto: true },
            ],
        });
        irAPlanificacion();
        materiasSeleccionadasPeriodo(0).should("contain", nombre);
        periodo(1).find(".planificador-elegir-materias").should("contain", nombre);
        cy.get("#mi-toggle-plan").check({ force: true });
        materiasSeleccionadasPeriodo(0).should("not.contain", nombre);
        materiasParaElegir().should("not.contain", nombre);
        periodo(1).find(".planificador-elegir-materias").should("not.contain", nombre);
        cy.get("#mi-toggle-plan").uncheck({ force: true });
        materiasParaElegir().should("contain", nombre);
    });

    it("ofrece exámenes con curso ganado aunque haya terminado el dictado", () => {
        estadoInicial({ aprobadas: ["P1", "P2"] });
        irAPlanificacion();
        agregarPeriodo();
        primerPeriodo().find("select.selector-planificador").select("examenes");
        abrirElegirMaterias();
        materiasParaElegir().contains("button", /^Programaci.n 1 \(10\)$/).should("exist");
        materiasParaElegir().contains("button", /^Programaci.n 2 \(12\)$/).should("exist");
    });

    it("cuenta Legislación al aprobar su examen incluso en una planificación guardada", () => {
        estadoInicial({
            storage: { registros: JSON.stringify([{ area: "Total", creditos: 250 }]) },
            planificacion: [
                { semestre: "segundo", materias: [{ nombre: "LRI", resultado: "exonerada" }] },
                { semestre: "examenes", materias: [] },
            ],
        });
        irAPlanificacion();
        materiasSeleccionadas().contains("button", "Legislación y Relaciones Industriales")
            .should("be.disabled").and("have.text", "Legislación y Relaciones Industriales (6)*");
        periodo(0).find("summary").first().should("contain", "0 créditos, total 250");
        periodo(1).contains("summary", "Elegir materias").click();
        periodo(1).find(".planificador-elegir-materias").contains("button", "Legislación y Relaciones Industriales").click();
        materiasSeleccionadasPeriodo(1).contains("button", "Legislación y Relaciones Industriales").click();
        periodo(1).find("summary").first().should("contain", "6 créditos, total 256");
        cy.reload();
        periodo(0).find("summary").first().should("contain", "0 créditos, total 250");
        periodo(1).find("summary").first().should("contain", "6 créditos, total 256");
    });

    it("aplica el primer periodo al estado actual y elimina esa seccion", () => {
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();
        materiasParaElegir().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();
        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();
        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();

        primerPeriodo().contains("button", "Aplicar al estado actual").click();

        cy.get("#vista-planificacion").should("contain", "No hay semestres planificados");
        cy.get("#materias").click();
        colorMateria("CDIV", COLOR.exonerada);
        cy.get("#titulo-principal-texto").should("contain", "13");
    });

    it("oculta aplicar al estado actual cuando se empieza de cero", () => {
        irAPlanificacion();
        cy.get("#toggle-estado-actual-planificador").uncheck({ force: true });
        agregarPeriodo();

        primerPeriodo().contains("button", "Aplicar al estado actual").should("not.exist");
    });

    it("permite planificar desde cero con materias base sin cambiar el estado real", () => {
        irAPlanificacion();
        cy.get("#toggle-estado-actual-planificador").uncheck({ force: true });
        abrirMateriasExoneradasPlanificador();
        materiasExoneradasPlanificador().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();

        abrirMateriasExoneradasPlanificador();
        materiasExoneradasPlanificador().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/)
            .should("have.css", "background-color", COLOR.exonerada);

        agregarPeriodo();
        abrirElegirMaterias();
        materiasParaElegir().contains("button", /Cálculo Diferencial e Integral en Varias Variables \(13\)/).should("be.visible");

        cy.get("#materias").click();
        colorMateria("CDIV", COLOR.habilitada);
    });

    it("aplica cursos aprobados del primer periodo sin sumarlos como creditos", () => {
        irAPlanificacion();
        agregarPeriodo();
        abrirElegirMaterias();
        materiasParaElegir().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();
        materiasSeleccionadas().contains("button", /Cálculo Diferencial e Integral en una Variable \(13\)/).click();

        primerPeriodo().contains("button", "Aplicar al estado actual").click();

        cy.get("#materias").click();
        colorMateria("CDIV", COLOR.aprobada);
        cy.get("#titulo-principal-texto").should("contain", "0");
    });

    it("permite minimizar y eliminar periodos planificados", () => {
        irAPlanificacion();
        agregarPeriodo();

        primerPeriodo().find("> summary").click();
        primerPeriodo().should("not.have.attr", "open");

        cy.reload();

        primerPeriodo().should("not.have.attr", "open");
        primerPeriodo().find("> summary").click();
        primerPeriodo().contains("button", "Eliminar").click();
        cy.get("#vista-planificacion").should("contain", "No hay semestres planificados");
    });

    it("persiste periodos, tipo y materias al recargar", () => {
        irAPlanificacion();
        agregarPeriodo();
        primerPeriodo().find("select.selector-planificador").select("examenes");
        abrirElegirMaterias();
        materiasParaElegir().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/).click();
        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/).click();

        cy.reload();

        cy.get("#planificacion").should("have.class", "activo");
        primerPeriodo().find("select.selector-planificador").should("have.value", "examenes");
        materiasSeleccionadas().contains("button", /Geometr.a y .lgebra Lineal 1 \(9\)/)
            .should("have.css", "background-color", COLOR.exonerada);
    });
});

describe("Avance", () => {
    beforeEach(() => {
        estadoInicial();
    });

    it("muestra el avance de ingenieria y lo mantiene al recargar", () => {
        cy.get("#avance").click();

        cy.get("#avance").should("have.class", "activo");
        cy.get("#vista-avance").should("be.visible");
        cy.get("#seccion-aviso-avance").should("be.visible").and("contain", "Puede contener errores");
        cy.get("#seccion-informacion").should("not.be.visible");
        cy.get("#vista-avance").should("contain", "Créditos totales: 0/450");
        cy.get("#vista-avance").should("contain", "Faltan 450 créditos");
        cy.get("#vista-avance").should("contain", "Grupo de materias básicas");
        cy.get("#vista-avance").should("not.contain", "Grupo optativas").and("not.contain", "Créditos optativos");
        cy.get("#vista-avance").should("contain", "Unidades curriculares necesarias");
        cy.get("#config-titulo-avance").should("be.visible");
        cy.get("#config-avance-faltantes").should("be.visible");
        cy.get("#config-matematica-inicial").should("not.be.visible");
        cy.get("#config-plan-2025").should("be.visible");
        cy.get("#config-opcionales").should("not.be.visible");
        cy.get("#vista-avance #toggle-titulo-avance").should("not.exist");

        cy.reload();

        cy.get("#avance").should("have.class", "activo");
        cy.get("#vista-avance").should("be.visible");
        cy.get("#seccion-informacion").should("not.be.visible");
    });

    it("recalcula las áreas y los mínimos al cambiar de plan o título en Avance", () => {
        estadoInicial({ exoneradas: ["CDIV", "Ec", "F1"] });
        cy.get("#avance").click();
        cy.get("#vista-avance").should("contain", "Créditos totales: 30/450");
        cy.get("#mi-toggle-plan").check({ force: true });

        const creditosDe = (nombre, total) => cy.get("#vista-avance .avance-requisito-cabecera")
            .contains("span", nombre, { matchCase: true }).parent().find(".avance-requisito-creditos").should("have.text", total);
        cy.get("#vista-avance").should("contain", "(Plan 2025)").and("contain", "Créditos totales: 20/450")
            .and("contain", "Falta confirmar el aporte de 1 materia").and("not.contain", "Grupo de materias básicas");
        requisitoCurriculo("Ingeniería de Software Avanzada").should("contain", "Sin ficha");
        creditosDe("Matemática y Ciencias Experimentales", "13/50");
        creditosDe("Formación complementaria", "7/20");
        cy.get("#toggle-titulo-avance").check({ force: true });
        cy.get("#vista-avance").should("contain", "Créditos totales: 20/270");
        creditosDe("Matemática y Ciencias Experimentales", "13/20");
        cy.get("#mi-toggle-avance-faltantes").check({ force: true });
        cy.get("#vista-avance").should("not.contain", "Ingeniería y Sociedad");
        cy.reload();
        cy.get("#vista-avance").should("contain", "(Plan 2025)").and("contain", "Créditos totales: 20/270");
        cy.get("#mi-toggle-plan").uncheck({ force: true });
        cy.get("#vista-avance").should("contain", "(Plan 1997)").and("contain", "Créditos totales: 30/270");
    });

    it("permite plegar un grupo de créditos y recuerda su estado al recargar", () => {
        const botonBasicas = () => cy.contains("button.avance-requisito-grupo[aria-expanded]", "Grupo de materias básicas");
        const subareasBasicas = () => cy.get("#avance-subareas-basicas");

        cy.get("#avance").click();
        botonBasicas().should("have.attr", "aria-expanded", "true");
        subareasBasicas().should("be.visible").and("contain", "Materias de Matemática");

        botonBasicas().click();
        botonBasicas().should("have.attr", "aria-expanded", "false");
        subareasBasicas().should("not.be.visible");
        cy.get("#avance-subareas-basicoTecnologicas").should("be.visible").and("contain", "Materias de Programación");

        cy.reload();
        botonBasicas().should("have.attr", "aria-expanded", "false");
        subareasBasicas().should("not.be.visible");

        botonBasicas().click();
        botonBasicas().should("have.attr", "aria-expanded", "true");
        subareasBasicas().should("be.visible");
    });

    it("marca requisitos curriculares cumplidos con materias exoneradas", () => {
        estadoInicial({ exoneradas: ["CDIV"] });

        cy.get("#avance").click();

        cy.get("#vista-avance").should("contain", "Créditos totales: 13/450");
        requisitoCurriculo(/^Cálculo Diferencial e Integral en una Variable$/).should("have.class", "cumplido");

        cy.get("#mi-toggle-avance-faltantes").check({ force: true });

        requisitoCurriculo(/^Cálculo Diferencial e Integral en una Variable$/).should("not.exist");
        cy.contains(".avance-requisito", /Matem.tica/).within(() => {
            cy.contains("summary", /Materias de/).click();
            cy.contains("Materias ya hechas").should("not.exist");
            cy.contains("Materias pendientes del área");
        });

        cy.reload();

        cy.get("#mi-toggle-avance-faltantes").should("be.checked");
        requisitoCurriculo(/^Cálculo Diferencial e Integral en una Variable$/).should("not.exist");
    });

    it("reconoce las sustituciones de Discreta 1 y Programación 1 para los dos títulos de 1997", () => {
        estadoInicial({ exoneradas: ["FC", "PI"] });
        cy.get("#avance").click();
        const verificarSustituciones = () => {
            requisitoCurriculo(/Matemática Discreta 1 o Fundamentos de la [Cc]ombinatoria/).should("have.class", "cumplido");
            requisitoCurriculo("Programación 1 o Programación Imperativa").should("have.class", "cumplido");
        };
        verificarSustituciones();
        const materiasDelArea = area => cy.contains(".avance-materias-area > summary", "Materias de " + area).parent();
        materiasDelArea("Matemática").should("contain", "Fundamentos de la combinatoria").and("not.contain", "Matemática Discreta 1");
        materiasDelArea("Programación").should("contain", "Programación Imperativa").and("not.contain", "Programación 1");
        cy.get("#vista-avance").should("contain", "Créditos totales: 19/450");
        cy.get("#toggle-titulo-avance").check({ force: true });
        verificarSustituciones();
        cy.get("#vista-avance").should("contain", "Créditos totales: 19/270");
    });

    it("permite ver avance proyectado hasta un periodo planificado", () => {
        estadoInicial({
            exoneradas: ["GAL1"],
            planificacion: [
                {
                    semestre: "primero",
                    materias: [{ nombre: "CDIV", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });

        cy.get("#avance").click();

        cy.get("#vista-avance").should("contain", "Créditos totales: 9/450");
        cy.contains(".avance-selector-planificacion", "Ver avance").should("be.visible");
        cy.contains(".avance-radio-opcion", "Actual").find("input").should("be.checked");

        cy.contains(".avance-radio-opcion", /Hasta .*Semestre/).find("input").check();

        cy.get("#vista-avance").should("contain", "Créditos totales: 22/450");
        requisitoCurriculo(/^Cálculo Diferencial e Integral en una Variable$/).should("have.class", "cumplido");

        cy.reload();

        cy.contains(".avance-radio-opcion", /Hasta .*Semestre/).find("input").should("be.checked");
        cy.get("#vista-avance").should("contain", "Créditos totales: 22/450");

        cy.get("#mi-toggle-plan").check({ force: true });
        cy.contains(".avance-radio-opcion", /Hasta .*Semestre/).find("input").should("be.checked");
        cy.get("#vista-avance").should("contain", "(Plan 2025)").and("contain", "Créditos totales: 22/450");
        cy.contains(".avance-requisito-cabecera", "Matemática y Ciencias Experimentales").should("contain", "22/50");
    });

    it("descarta del avance proyectado materias que perdieron sus previas", () => {
        estadoInicial({
            aprobadas: ["CDIV"],
            planificacion: [
                {
                    semestre: "primero",
                    materias: [{ nombre: "CDIVV", resultado: "exonerada" }],
                    abierto: true,
                },
            ],
        });

        colorMateria("CDIV", COLOR.aprobada);
        cy.get("#CDIV").click().click();
        colorMateria("CDIV", COLOR.habilitada);

        cy.get("#avance").click();
        cy.contains(".avance-radio-opcion", /Hasta .*Semestre/).find("input").check();

        cy.get("#vista-avance").should("contain", "Créditos totales: 0/450");
        requisitoCurriculo(/^Cálculo Diferencial e Integral en Varias Variables$/).should("not.have.class", "cumplido");
        cy.window().then((win) => {
            const planificacion = JSON.parse(win.localStorage.getItem("planificacionSemestres"));
            expect(planificacion[0].materias).to.deep.equal([]);
        });
    });

    it("vuelve a avance actual si se elimina el periodo proyectado seleccionado", () => {
        estadoInicial({
            planificacion: [
                { semestre: "primero", materias: [], abierto: true },
                { semestre: "segundo", materias: [], abierto: true },
            ],
        });

        cy.get("#avance").click();
        cy.get(".avance-radio-opcion").last().find("input").check();

        cy.window().then((win) => {
            expect(win.localStorage.getItem("avancePlanificacion")).to.equal("planificacion-1");
        });

        cy.get("#planificacion").click();
        cy.get("#vista-planificacion .planificador-semestre").eq(1).contains("button", "Eliminar").click();

        cy.window().then((win) => {
            expect(win.localStorage.getItem("avancePlanificacion")).to.equal("actual");
        });

        cy.get("#avance").click();
        cy.contains(".avance-radio-opcion", "Actual").find("input").should("be.checked");
    });

    it("permite expandir las materias asociadas a un area", () => {
        estadoInicial({ exoneradas: ["CDIV"] });

        cy.get("#avance").click();
        cy.contains(".avance-requisito", /Matem.tica/).within(() => {
            cy.contains("summary", /Materias de Matem.tica/).click();
            cy.contains("Materias ya hechas");
            cy.contains(/Cálculo Diferencial e Integral en una Variable/);
            cy.contains("Materias pendientes del área");
        });
    });

    it("permite ver y persistir el avance de analista", () => {
        cy.get("#avance").click();
        cy.get("#toggle-titulo-avance").check({ force: true });

        cy.get("#vista-avance").should("contain", "Avance para Analista en Computación");
        cy.get("#vista-avance").should("contain", "Créditos totales: 0/270");
        cy.get("#vista-avance").should("contain", "Faltan 270 créditos");
        cy.get("#vista-avance").should("not.contain", "Grupo optativas");
        cy.contains(".avance-requisito", /Matem.tica/).within(() => {
            cy.contains(".avance-requisito-creditos", "0/0");
            cy.contains("summary", /Materias de Matem.tica/).click();
            cy.contains("Materias pendientes del área");
        });

        cy.reload();

        cy.get("#toggle-titulo-avance").should("be.checked");
        cy.get("#vista-avance").should("contain", "Créditos totales: 0/270");
    });
});

describe("Mobile", () => {
    beforeEach(() => {
        estadoInicial();
        cy.viewport(390, 800);
        cy.reload();
        cy.get("#CDIV").should("exist");
    });

    it("abre el menu sin empujar el contenido", () => {
        cy.get("#secciones").then(($secciones) => {
            const topAntes = $secciones[0].getBoundingClientRect().top;

            cy.get("#label-ham").click();

            cy.get("#navbar").should("be.visible").and("have.css", "position", "fixed");
            cy.get("#secciones").should(($actual) => {
                expect($actual[0].getBoundingClientRect().top).to.be.at.most(topAntes);
            });
        });
    });

    it("muestra ambas redes en una fila propia de la navbar", () => {
        cy.get("#label-ham").click();

        cy.get("#navbar").then(($navbar) => {
            cy.get("#redes-sociales").should("be.visible").then(($redes) => {
                const navbar = $navbar[0].getBoundingClientRect();
                const redes = $redes[0].getBoundingClientRect();
                expect(redes.width).to.be.closeTo(navbar.width, 1);
            });
        });

        cy.get("#redes-sociales .red-social-link").should("have.length", 2).then(($links) => {
            expect($links[0].getBoundingClientRect().width).to.be.closeTo($links[1].getBoundingClientRect().width, 1);
        });
    });

    it("mantiene el comportamiento mobile en el limite de 675px", () => {
        cy.viewport(675, 800);
        cy.reload();
        cy.get("#CDIV").should("exist");

        cy.get("#titulo-principal-checkbox-container").should("be.visible");
        cy.get("#navbar").should("not.be.visible");
        cy.get("#label-ham").click();
        cy.get("#navbar").should("be.visible");
    });
});
