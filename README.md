# materias-app

Es una página web para ayudar a estudiantes de Ingeniería en Computación de la UdelaR a llevar el registro de las materias, ver los créditos obtenidos y planificar qué cursar.

No es una herramienta oficial de la UdelaR. La información de avance se debe utilizar como guía, ya que puede contener errores o quedar desactualizada.

## Funcionalidades

### Materias

1. Las materias se muestran con un color según su estado:

   - Gris: no está habilitada.
   - Rojo: está habilitada para cursar.
   - Celeste: curso aprobado, sin créditos.
   - Verde: materia exonerada, con créditos.

2. En una materia habilitada, cada clic avanza al siguiente estado. Si se puede aprobar el curso por separado, el primer clic registra el curso aprobado y el segundo marca la materia como exonerada. En las demás materias, el primer clic marca la materia como exonerada. Un clic en una materia verde vuelve al estado inicial.
3. Dar clic a una materia deshabilitada abre sus previas. Mantener el clic o tap apretado en cualquier materia abre toda su información.
4. La ventana de una materia permite ver sus previas, de qué materias es previa, el EVA, el programa y las áreas a las que aporta créditos.
5. Dar clic al nombre de un área dentro de esa ventana muestra las materias asociadas a esa área.
6. Los créditos se suman al marcar una materia como exonerada y se descuentan al desmarcarla.
7. Se pueden buscar materias por nombre o sigla, y filtrarlas por semestre, calidad de libre o área de créditos.
8. Se puede elegir entre el Plan 1997 y el Plan 2025, mostrar u ocultar Matemática Inicial y mostrar u ocultar materias opcionales.
9. Las materias opcionales tienen un indicador propio.
10. La página tiene modo oscuro.

### Planificación

1. La vista **Planificar** permite armar una planificación por semestres y períodos de exámenes.
2. Se puede empezar desde el estado actual de las materias o planificar desde cero, eligiendo las materias que ya se dan por exoneradas al inicio.
3. Cada período se puede renombrar, cambiar entre semestre impar, semestre par o período de exámenes, y eliminar cuando ya no sea necesario.
4. La página muestra qué materias estarían habilitadas en cada período según las previas y los resultados elegidos en períodos anteriores.
5. Cada semestre ofrece los resultados que admite la materia. En los períodos de exámenes aparecen las materias con examen que se pueden rendir libres o cuyo curso ya se ganó. Los créditos se cuentan una sola vez, al marcar la materia como exonerada.
   Cuando Bedelías todavía no publica las previas de una materia para el Plan 2025, se usan las del Plan 1997 como referencia. La ficha identifica ese plan.
6. Se pueden mostrar u ocultar materias opcionales y materias que normalmente no se dictan en ese semestre.
7. Cada período muestra un resumen de las materias, los créditos planificados y el total acumulado.
8. Si la planificación usa el estado actual, el primer período se puede aplicar al progreso real cuando termine.

### Avance

1. La vista **Avance** muestra los créditos totales, los mínimos por área y las unidades curriculares necesarias.
2. Se puede consultar el avance para Ingeniería en Computación o para Analista en Computación.
3. Se puede mostrar todo o únicamente los requisitos que todavía faltan.
4. También se puede proyectar el avance hasta cualquiera de los períodos agregados en la planificación.

Avance utiliza el plan seleccionado. Para el Plan 2025 muestra los mínimos publicados de Ingeniería o de Analista en Montevideo. Los créditos con un valor publicado en Bedelías o en la trayectoria de Montevideo cuentan en el total. Las materias con área identificada también cuentan para el mínimo de esa área. Si una materia exonerada todavía no tiene créditos publicados para el Plan 2025, queda pendiente de cómputo. El listado de requisitos curriculares se actualiza a medida que la carrera confirma las unidades requeridas. [Plan 2025](https://www.fing.edu.uy/sites/default/files/diario-oficial-plan-estudio-ingenieria-en-computacion.pdf) y [trayectoria de Montevideo](https://eva.fing.edu.uy/mod/resource/view.php?id=72912).

### Guardado de datos

1. El progreso, la planificación, los créditos ajustados y la configuración se mantienen al recargar la página. En Materias se conserva el semestre seleccionado. La búsqueda queda vacía y el filtro de área vuelve a «Todas».
2. **Copiar datos** genera un respaldo en formato JSON y lo copia al portapapeles.
3. **Cargar datos** permite restaurar ese respaldo. La página valida el JSON completo y conserva el estado actual si encuentra un error. En el formato del respaldo, los códigos de `materiasExoneradas` también deben figurar en `materiasAprobadas`.
4. **Cuenta (Opcional)** permite crear una cuenta con email y contraseña para sincronizar los cursos aprobados, las materias exoneradas, la planificación, los ajustes de créditos y la configuración del plan de estudios. Cada dispositivo recuerda la vista, el tema, el semestre seleccionado y los períodos desplegados.
5. Si una sola copia cambió desde la última sincronización, se actualiza la otra automáticamente. Si el dispositivo y la cuenta tienen cambios académicos distintos, la página indica qué difiere y permite elegir la copia que se quiere conservar.
6. También se puede cerrar sesión o pedir un email para cambiar la contraseña.

### Otras opciones

1. **Ajustar créditos** permite agregar o quitar créditos manualmente por área. Sirve para materias que todavía no están contempladas o para casos especiales.
2. **Reset** pide confirmación antes de borrar el progreso y volver al estado inicial.
3. **Hacer sugerencia** abre un formulario para enviar dudas, errores o materias que faltan.
4. **Respuestas** muestra aclaraciones a sugerencias que ya fueron recibidas.
