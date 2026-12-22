const CURRICULUM = {
  "revision": "IS75LI0103 · enero de 2015",
  "total": 270,
  "areas": [
    {
      "name": "Área básica disciplinar",
      "required": 127,
      "elective": 0,
      "activities": 0
    },
    {
      "name": "Área básica común",
      "required": 58,
      "elective": 0,
      "activities": 0
    },
    {
      "name": "Área de profundización",
      "required": 23,
      "elective": 20,
      "activities": 0
    },
    {
      "name": "Área complementaria",
      "required": 13,
      "elective": 3,
      "activities": 5
    },
    {
      "name": "Desarrollo personal",
      "required": 4,
      "elective": 0,
      "activities": 2
    },
    {
      "name": "Creatividad y espíritu emprendedor",
      "required": 3,
      "elective": 0,
      "activities": 2
    },
    {
      "name": "Formación cultural e intercultural",
      "required": 3,
      "elective": 0,
      "activities": 2
    },
    {
      "name": "Responsabilidad social",
      "required": 3,
      "elective": 0,
      "activities": 2
    }
  ],
  "courses": [
    {
      "code": "NELI06002",
      "name": "Cálculo diferencial",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 1,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "SHLI03009",
      "name": "Desarrollo humano y comunicación",
      "area": "Desarrollo personal",
      "credits": 3,
      "elective": false,
      "level": 1,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04040",
      "name": "Dibujo de ingeniería",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "SHLI01041",
      "name": "Integración a la vida universitaria",
      "area": "Desarrollo personal",
      "credits": 1,
      "elective": false,
      "level": 1,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "NELI06016",
      "name": "Química universitaria",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 1,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "NELI06001",
      "name": "Álgebra lineal",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 1,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI06018",
      "name": "Ciencia de materiales para ingeniería",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": [
        "NELI06016"
      ]
    },
    {
      "code": "NELI06003",
      "name": "Cálculo integral",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": [
        "NELI06002"
      ]
    },
    {
      "code": "EALI03009",
      "name": "Espíritu emprendedor",
      "area": "Creatividad y espíritu emprendedor",
      "credits": 3,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "SHLI03019",
      "name": "Formación cultural e intercultural",
      "area": "Formación cultural e intercultural",
      "credits": 3,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI06061",
      "name": "Fundamentos de los sistemas de información",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI02075",
      "name": "Laboratorio de mediciones",
      "area": "Área básica disciplinar",
      "credits": 2,
      "elective": false,
      "level": 2,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "SHLI03063",
      "name": "Responsabilidad social",
      "area": "Responsabilidad social",
      "credits": 3,
      "elective": false,
      "level": 3,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04017",
      "name": "Ciencia de materiales para ingeniería mecánica",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 3,
      "verified": true,
      "prerequisites": [
        "IILI06018"
      ]
    },
    {
      "code": "NELI06004",
      "name": "Cálculo vectorial y multivariable",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 3,
      "verified": true,
      "prerequisites": [
        "NELI06003"
      ]
    },
    {
      "code": "NELI06005",
      "name": "Ecuaciones diferenciales",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 3,
      "verified": true,
      "prerequisites": [
        "NELI06003"
      ]
    },
    {
      "code": "NELI06006",
      "name": "Electromagnetismo y ondas",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 1,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04055",
      "name": "Estática",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 3,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI06130",
      "name": "Termodinámica",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 4,
      "verified": true,
      "prerequisites": [
        "NELI06003"
      ]
    },
    {
      "code": "IILI04042",
      "name": "Dinámica de la partícula",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 4,
      "verified": true,
      "prerequisites": [
        "IILI04055"
      ]
    },
    {
      "code": "IILI06060",
      "name": "Fundamentos de ingeniería eléctrica",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 4,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI06083",
      "name": "Mecánica de fluidos",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 4,
      "verified": true,
      "prerequisites": [
        "NELI06005"
      ]
    },
    {
      "code": "IILI06084",
      "name": "Mecánica de sólidos",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 4,
      "verified": true,
      "prerequisites": [
        "IILI04055"
      ]
    },
    {
      "code": "NELI04011",
      "name": "Métodos numéricos",
      "area": "Área básica común",
      "credits": 4,
      "elective": false,
      "level": 4,
      "verified": true,
      "prerequisites": [
        "NELI06003"
      ]
    },
    {
      "code": "IILI04099",
      "name": "Procesos de manufactura",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": [
        "IILI04017"
      ]
    },
    {
      "code": "SHLI03061",
      "name": "Redacción de artículos científicos en inglés",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "level": 8,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04033",
      "name": "Controladores lógicos programables",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": [
        "IILI06060"
      ]
    },
    {
      "code": "IILI04041",
      "name": "Dinámica de cuerpo rígido",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": [
        "IILI04042"
      ]
    },
    {
      "code": "IILI06048",
      "name": "Diseño mecánico",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 6,
      "verified": true,
      "prerequisites": [
        "IILI06084"
      ]
    },
    {
      "code": "EALI03014",
      "name": "Ingeniería económica",
      "area": "Área básica disciplinar",
      "credits": 3,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03085",
      "name": "Mecánica de sólidos avanzada",
      "area": "Área básica disciplinar",
      "credits": 3,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": [
        "IILI06084"
      ]
    },
    {
      "code": "IILI06138",
      "name": "Transferencia de calor",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": [
        "NELI06005",
        "IILI06130"
      ]
    },
    {
      "code": "IILI03023",
      "name": "Circuitos hidráulicos y neumáticos",
      "area": "Área básica disciplinar",
      "credits": 3,
      "elective": false,
      "level": 6,
      "verified": true,
      "prerequisites": [
        "IILI06083",
        "IILI06130"
      ]
    },
    {
      "code": "IILI03058",
      "name": "Fuentes no convencionales de energía",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": 8,
      "verified": true,
      "prerequisites": [
        "IILI06130"
      ]
    },
    {
      "code": "IILI04070",
      "name": "Instalaciones industriales",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 6,
      "verified": true,
      "prerequisites": [
        "IILI04040",
        "IILI04099",
        "IILI06138"
      ]
    },
    {
      "code": "IILI03078",
      "name": "Manufactura avanzada",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": 6,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04092",
      "name": "Motores de combustión interna",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 6,
      "verified": true,
      "prerequisites": [
        "IILI06130"
      ]
    },
    {
      "code": "NELI06014",
      "name": "Probabilidad y estadística",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 3,
      "verified": true,
      "prerequisites": [
        "NELI06003"
      ]
    },
    {
      "code": "IILI04010",
      "name": "Análisis y síntesis de mecanismos",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 6,
      "verified": true,
      "prerequisites": [
        "IILI04041"
      ]
    },
    {
      "code": "IILI04045",
      "name": "Diseño de elementos de máquinas",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 7,
      "verified": true,
      "prerequisites": [
        "IILI06048"
      ]
    },
    {
      "code": "EALI04016",
      "name": "Ingeniería industrial y métodos",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 8,
      "verified": true,
      "prerequisites": [
        "NELI06001",
        "EALI03014"
      ]
    },
    {
      "code": "IILI06094",
      "name": "Plantas térmicas y uso racional de la energía",
      "area": "Área de profundización",
      "credits": 6,
      "elective": false,
      "level": 8,
      "verified": true,
      "prerequisites": [
        "IILI06083",
        "IILI06130"
      ]
    },
    {
      "code": "IILI04098",
      "name": "Procesos de corte",
      "area": "Área de profundización",
      "credits": 4,
      "elective": false,
      "level": 5,
      "verified": true,
      "prerequisites": [
        "IILI04017"
      ]
    },
    {
      "code": "EALI06037",
      "name": "Proyectos en ingeniería",
      "area": "Área básica común",
      "credits": 6,
      "elective": false,
      "level": 8,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "SHLI03001",
      "name": "Administración de proyecto de tesis",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03002",
      "name": "Aire acondicionado y refrigeración",
      "area": "Área básica disciplinar",
      "credits": 3,
      "elective": false,
      "level": 7,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04043",
      "name": "Dinámica de maquinaria",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 8,
      "verified": true,
      "prerequisites": [
        "IILI04041"
      ]
    },
    {
      "code": "IILI04046",
      "name": "Diseño de experimentos y probabilístico",
      "area": "Área de profundización",
      "credits": 4,
      "elective": false,
      "level": 7,
      "verified": true,
      "prerequisites": [
        "NELI06014",
        "IILI06048"
      ]
    },
    {
      "code": "IILI04168",
      "name": "Diseño y aplicaciones con materiales compuestos",
      "area": "Área de profundización",
      "credits": 4,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI04017"
      ]
    },
    {
      "code": "SHLI03018",
      "name": "Expresión verbal en ambiente profesional",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "level": 8,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03065",
      "name": "Impacto ambiental",
      "area": "Área básica disciplinar",
      "credits": 3,
      "elective": false,
      "level": 7,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "ACLI10001",
      "name": "Inmersión en el ambiente laboral",
      "area": "Área complementaria",
      "credits": 10,
      "elective": false,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03166",
      "name": "Introducción al elemento finito",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI03085"
      ]
    },
    {
      "code": "IILI03167",
      "name": "Introducción al volumen finito",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI06138"
      ]
    },
    {
      "code": "IILI03162",
      "name": "Laboratorio de dinámica y vibraciones",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI06143"
      ]
    },
    {
      "code": "IILI03163",
      "name": "Mecánica vehicular",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI04045"
      ]
    },
    {
      "code": "IILI03081",
      "name": "Máquinas hidráulicas y neumáticas",
      "area": "Área de profundización",
      "credits": 3,
      "elective": false,
      "level": 6,
      "verified": true,
      "prerequisites": [
        "IILI06083",
        "IILI06130"
      ]
    },
    {
      "code": "IILI04169",
      "name": "Métodos experimentales en termofluidos",
      "area": "Área de profundización",
      "credits": 4,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI06083",
        "IILI06138"
      ]
    },
    {
      "code": "SHLI03062",
      "name": "Redacción de CV y entrevista de trabajo",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "level": 8,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04112",
      "name": "Robótica",
      "area": "Área de profundización",
      "credits": 4,
      "elective": true,
      "level": 7,
      "verified": true,
      "prerequisites": [
        "IILI04010"
      ]
    },
    {
      "code": "SHLI03065",
      "name": "Seminario de proyecto de titulación",
      "area": "Área complementaria",
      "credits": 3,
      "elective": false,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI04120",
      "name": "Sistemas de control",
      "area": "Área básica disciplinar",
      "credits": 4,
      "elective": false,
      "level": 8,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03165",
      "name": "Taller de diseño",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "IILI04045"
      ]
    },
    {
      "code": "IILI03164",
      "name": "Termoeconomía",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "level": null,
      "verified": true,
      "prerequisites": [
        "EALI03014",
        "IILI06130"
      ]
    },
    {
      "code": "IILI06142",
      "name": "Turbomáquinas y equipos térmicos",
      "area": "Área de profundización",
      "credits": 6,
      "elective": false,
      "level": 7,
      "verified": true,
      "prerequisites": [
        "IILI06083",
        "IILI06138"
      ]
    },
    {
      "code": "IILI06143",
      "name": "Vibraciones mecánicas",
      "area": "Área básica disciplinar",
      "credits": 6,
      "elective": false,
      "level": 7,
      "verified": true,
      "prerequisites": [
        "IILI04041"
      ]
    }
  ],
  "slots": [
    {
      "code": "IILI03159",
      "name": "Optativa V",
      "area": "Área de profundización",
      "credits": 4,
      "elective": true,
      "slot": true,
      "level": 10,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "SHLI03082",
      "name": "Optativa complementaria II",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03158",
      "name": "Optativa IV",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI02160",
      "name": "Optativa transversal I",
      "area": "Área de profundización",
      "credits": 2,
      "elective": true,
      "slot": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI02161",
      "name": "Optativa transversal II",
      "area": "Área de profundización",
      "credits": 2,
      "elective": true,
      "slot": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "NELI03019",
      "name": "Optativa complementaria I",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03170",
      "name": "Optativa complementaria III",
      "area": "Área complementaria",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 9,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03157",
      "name": "Optativa III",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 8,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03156",
      "name": "Optativa II",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 7,
      "verified": true,
      "prerequisites": []
    },
    {
      "code": "IILI03155",
      "name": "Optativa I",
      "area": "Área de profundización",
      "credits": 3,
      "elective": true,
      "slot": true,
      "level": 6,
      "verified": true,
      "prerequisites": []
    }
  ],
  "reviewedAt": "2026-12-22",
  "officialNetwork": "https://www.dae.ugto.mx/SIIAEAlumnos/Main/Kardex/wfAvancePlanEstudios.aspx"
};
