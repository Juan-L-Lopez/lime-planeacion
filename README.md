# Planeador LIME

Aplicación web estática, enfocada en la trayectoria de la Licenciatura en Ingeniería Mecánica de la Universidad de Guanajuato, DICIS, para la revisión IS75LI0103 de enero de 2015.

## Uso

Abre `index.html` en un navegador moderno o visita la versión publicada con GitHub Pages.

- **Mi avance** muestra créditos acreditados, promedio ponderado de materias acreditadas con nota numérica y avance por área.
- **Materias** permite registrar estados individuales, evaluaciones y el semestre real. El editor de historial facilita la captura de trayectorias avanzadas y el prellenado opcional de materias anteriores. Las diez plazas optativas se pueden vincular a una UDA real sin duplicar créditos.
- **Red curricular** muestra las inscripciones sugeridas y las dependencias documentadas.
- **Planeación** simula futuras inscripciones consecutivas, ofrece advertencias por dependencias y permite estimar notas.
- **Egreso y datos** registra créditos de actividades, requisitos de egreso y respaldos JSON.

El semestre actual, el historial, las evaluaciones, los vínculos de plazas y los escenarios se guardan mediante almacenamiento local del navegador. Los respaldos de la versión anterior se pueden importar. No hay servidor de datos, cuenta, recopilación analítica ni integración con SIIAE. Una copia se puede descargar e importar desde Egreso y datos.

## Datos curriculares

`curriculum.js` contiene exclusivamente información académica general del plan: 51 UDA obligatorias, 15 optativas, 10 plazas optativas, ocho áreas y 51 relaciones directas documentadas. Las 76 claves coinciden con el PDF de revisión del Kárdex. La red SIIAE se consultó el 22 de diciembre de 2026 para revisar las seriaciones de las UDA y las plazas. Se contrastaron las relaciones salientes de materias con nivel asignado para cubrir también las optativas sin nivel. Los créditos oficiales suman 270: 234 obligatorios, 23 optativos y 13 de actividades. Los créditos computables de cada componente se limitan a la meta del área.

El promedio mostrado es una estimación ponderada de las calificaciones numéricas de las UDA acreditadas. Las evaluaciones cualitativas o sin nota se excluyen. Las proyecciones suponen que se acreditan las UDA planeadas sin bloqueos conocidos, incluso aquellas cuya seriación está pendiente de confirmación. Una nota proyectada menor de 7 no produce avance ni desbloquea dependencias. La oferta de horarios, requisitos no documentados y condiciones de inscripción deben confirmarse con la Universidad.

### Revisión de seriaciones del 22 de diciembre de 2026

Además de las relaciones registradas en la primera versión, SIIAE mostró las siguientes dependencias. Los requisitos de las optativas sin nivel se contrastaron seleccionando las materias que las habilitan en el mapa oficial.

| UDA | Requisito adicional documentado |
|---|---|
| Circuitos hidráulicos y neumáticos | Termodinámica |
| Procesos de corte | Ciencia de materiales para ingeniería mecánica |
| Fuentes no convencionales de energía | Termodinámica |
| Diseño y aplicaciones con materiales compuestos | Ciencia de materiales para ingeniería mecánica |
| Introducción al elemento finito | Mecánica de sólidos avanzada |
| Introducción al volumen finito | Transferencia de calor |
| Laboratorio de dinámica y vibraciones | Vibraciones mecánicas |
| Mecánica vehicular | Diseño de elementos de máquinas |
| Métodos experimentales en termofluidos | Mecánica de fluidos y Transferencia de calor |
| Taller de diseño | Diseño de elementos de máquinas |
| Termoeconomía | Ingeniería económica y Termodinámica |

### Fuentes

- [Plan de estudios de Ingeniería Mecánica](https://www.ugto.mx/images/planes/licenciatura-en-ingenieria-mecanica.pdf)
- [Red curricular de SIIAE](https://www.dae.ugto.mx/SIIAEAlumnos/Main/Kardex/wfAvancePlanEstudios.aspx)
- [Reglamento Académico](https://www.ugto.mx/gacetauniversitaria/images/normatividad-2021/reglamento-academico-de-la-universidad-de-guanajuato.pdf)

## Mantenimiento

El proyecto es HTML, CSS y JavaScript nativo sin dependencias de ejecución. Actualiza el catálogo en `curriculum.js` cuando exista una revisión oficial del plan. El modelo de cálculo reside en `model.js` y la interfaz en `app.js`. La fuente Raleway está distribuida bajo OFL (véase `assets/raleway-ofl.txt`).

Para publicar con GitHub Pages, utiliza la rama principal y la raíz del repositorio.

