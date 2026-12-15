/**
 * Única fuente de verdad con datos institucionales 100% verificados.
 * Fuentes:
 *  - Oficio Nro. MIES-CZ-2-2024-1145-OF (22/11/2024)
 *  - Resolución Nro. 0007-2019-CZ-2-DDT-MIES / Oficio MIES-CZ-2-DDT-2019-0446-OF (29-30/07/2019)
 *  - Certificado RUC SRI Nro. 1591727784001 (Emitido 10/09/2026)
 *  - Material gráfico y fotográfico oficial de la Fundación
 *
 * REGLA ISO / INTEGRIDAD: Cero datos simulados, cero cifras inventadas.
 */

export const FOUNDATION_INFO = {
  legalName: "FUNDACIÓN MANITOS QUE AYUDAN",
  shortName: "Manitos que Ayudan",
  slogan: "Actitud y amor por una vida digna",
  hashtag: "#ayudanos_ayudar",
  ruc: "1591727784001",
  status: "ACTIVO",
  regime: "GENERAL",
  entityType: "SOCIEDADES (Organización Social sin Fines de Lucro)",
  accountingRequired: "SI",
  miesResolution: "Nro. 0007-2019-CZ-2-DDT-MIES",
  constitutionDate: "29 de julio de 2019",
  sriStartDate: "21 de septiembre de 2021",
  activeEstablishments: 2,
  jurisdiction: "Zona 2 / Napo / Tena, Ecuador",
  contact: {
    phoneDisplay: "0991709144",
    phoneInternational: "+593991709144",
    whatsappUrl: "https://wa.me/593991709144",
    email: "manitosayudan-01@hotmail.com"
  },
  addresses: [
    {
      label: "Domicilio registrado ante el MIES (Oficio 2024)",
      detail:
        "Avenida del Chofer No. 495, intersección Llanganates, barrio Vista Hermosa, Parroquia Tena, Cantón Tena, Provincia de Napo, Ecuador."
    },
    {
      label: "Domicilio tributario registrado en el SRI (RUC)",
      detail:
        "Barrio Gil Ramírez Dávalos, Calle Augusto Ruedas e intersección 12 de Febrero (diagonal a la Cooperativa de Ahorro y Crédito OSCUS), Parroquia Tena, Cantón Tena, Provincia de Napo, Ecuador."
    }
  ]
};

export const MISSION_AND_VISION = {
  mission: {
    text: "Apoyar a todos nuestros guerreros, quienes presentan enfermedades catastróficas y discapacidades, para que puedan desarrollarse dentro de un ámbito integral y de esta manera mejorar sus condiciones de vida.",
    source: "Cita textual del material institucional oficial de Fundación Manitos Que Ayudan (afiche #ayudanos_ayudar)."
  },
  vision: {
    text: "Consolidar y operar el Centro del Día \"Manitos que Ayudan\" como un espacio integral de atención, rehabilitación física, acompañamiento psicológico, educación, talleres, comedor comunitario y albergue temporal en Ecuador, ampliando la red de socios solidarios con transparencia legal, contable y humana.",
    source: "Síntesis basada estrictamente en el Proyecto Social Centro del Día y las actividades CIIU Q87900101 / Q87900102 registradas en el RUC."
  },
  sriActivities: [
    {
      code: "Q87900101",
      title: "Asistencia social integral las 24 horas (hogares y albergues)",
      detail:
        "Actividades destinadas a proporcionar asistencia social las 24 horas del día a niños y a determinadas categorías de personas que no pueden valerse plenamente por sí mismas, incluyendo hogares, albergues infantiles y albergues temporales."
    },
    {
      code: "Q87900102",
      title: "Atención a madres solteras y a sus hijos",
      detail:
        "Actividades destinadas a proporcionar asistencia social las 24 horas del día a niños y personas en situación de vulnerabilidad en instituciones que atienden a madres solteras y a sus hijos."
    }
  ]
};

export const PRESIDENT_BIO = {
  fullName: "Carmen Cristina Rivero Reina",
  title: "Presidenta Nacional y Representante Legal",
  period: "Período vigente registrado: 01 de noviembre de 2024 – 01 de noviembre de 2029",
  photo: {
    src: "./assets/img/presidenta-carmen-rivero.jpg",
    width: 640,
    height: 640,
    alt: "Retrato oficial de Carmen Cristina Rivero Reina, Presidenta Nacional de Fundación Manitos Que Ayudan"
  },
  summary:
    "Fundadora, gestora social y Representante Legal de la Fundación Manitos Que Ayudan en Ecuador. Desde 2019 encabeza las gestiones jurídicas, administrativas y territoriales para brindar acompañamiento integral a personas con enfermedades catastróficas, discapacidades, niñez y familias en situación de vulnerabilidad.",
  verifiedMilestones: [
    {
      period: "Abril – Julio 2019",
      text: "Lideró como Presidenta Provisional la Asamblea General de Socios Fundadores (15 de abril de 2019) y suscribió la solicitud ante el MIES que culminó con el otorgamiento de la Personería Jurídica mediante Resolución Nro. 0007-2019-CZ-2-DDT-MIES."
    },
    {
      period: "Septiembre 2021 – Actualidad",
      text: "Figura como Representante Legal titular ante el Servicio de Rentas Internas (SRI) bajo el RUC 1591727784001, manteniendo el estado ACTIVO, Régimen General con contabilidad obligatoria y dos establecimientos abiertos."
    },
    {
      period: "Gestión Territorial y Alianzas (2021–2024)",
      text: "Ha dirigido jornadas solidarias en campo, entrega de canastas de víveres, inspecciones de infraestructura para el futuro Centro del Día y alianzas comunitarias en provincias como Napo y Esmeraldas (incluyendo actividades junto a la Reina del Cacao Esmeraldas 2021–2022 y voluntariado local)."
    },
    {
      period: "Octubre – Noviembre 2024 (Mandato hasta 2029)",
      text: "Reelecta en Asamblea General Ordinaria del 28 de octubre de 2024 y registrada oficialmente por la Coordinación Zonal 2 del MIES mediante Oficio Nro. MIES-CZ-2-2024-1145-OF para el período 2024–2029."
    }
  ]
};

export const BOARD_2024_2029 = [
  { role: "Presidente/a", name: "Carmen Cristina Rivero Reina", idMasked: "080299***-* (verificable en Oficio MIES)" },
  { role: "Vicepresidente/a", name: "Erick Paul Pazmiño Ramírez", idMasked: "080250***-* (verificable en Oficio MIES)" },
  { role: "Secretario/a", name: "Juan Eduardo Ramírez Rivero", idMasked: "080269***-* (verificable en Oficio MIES)" },
  { role: "Tesorero/a", name: "Leonel Isidro Arreaga Portez", idMasked: "080210***-* (verificable en Oficio MIES)" }
];

export const FOUNDING_MEMBERS_2019 = [
  "Carmen Cristina Rivero Reina",
  "Jessica del Rocío Capurro Vera",
  "Leonel Isidro Arreaga Portez",
  "Juan Eduardo Ramírez Rivero",
  "Erik Eduardo Pazmiño Ramírez",
  "Yolanda Susana Lujano Santana"
];

export const TIMELINE_HISTORY = [
  {
    date: "15 Abr 2019",
    title: "Asamblea Constitutiva",
    desc: "Seis socios fundadores discuten y aprueban internamente el Estatuto Social de la organización.",
    ref: "Res. 0007-2019 (Considerando 14)"
  },
  {
    date: "29 Jul 2019",
    title: "Personería Jurídica MIES",
    desc: "La Dirección Distrital Tena del MIES aprueba el Estatuto y otorga personalidad jurídica oficial.",
    ref: "Res. Nro. 0007-2019-CZ-2-DDT-MIES"
  },
  {
    date: "21 Sep 2021",
    title: "Registro Tributario SRI",
    desc: "Inicio formal de actividades en el SRI bajo Régimen General, con contabilidad obligatoria y 2 establecimientos.",
    ref: "RUC 1591727784001"
  },
  {
    date: "22 Nov 2024",
    title: "Registro Directiva 2024–2029",
    desc: "La Coordinación Zonal 2 del MIES registra la nueva Directiva electa el 28 de octubre de 2024.",
    ref: "Oficio MIES-CZ-2-2024-1145-OF"
  },
  {
    date: "10 Sep 2026",
    title: "Vigencia Tributaria Verificada",
    desc: "Certificado RUC emitido en estado ACTIVO con obligaciones societarias y código de verificación SRI.",
    ref: "Código RCR1789055355037513"
  }
];

export const CENTRO_DEL_DIA_AREAS = [
  {
    title: "Psicología",
    desc: "Soporte emocional y atención psicológica especializada para pacientes guerreros y sus núcleos familiares."
  },
  {
    title: "Talleres",
    desc: "Espacios formativos, ocupacionales y recreativos orientados al desarrollo de destrezas e inclusión social."
  },
  {
    title: "Clases para Niños",
    desc: "Refuerzo escolar y acompañamiento educativo adaptado para niñas y niños beneficiarios."
  },
  {
    title: "Centro Diurno",
    desc: "Atención integral durante la jornada diurna para personas que requieren cuidado, contención y seguimiento."
  },
  {
    title: "Espacio de Terapia Física",
    desc: "Área dedicada a rehabilitación motriz, ejercicios terapéuticos y mejora de autonomía funcional."
  },
  {
    title: "Piscina",
    desc: "Infraestructura acuática contemplada en el plano del proyecto para hidroterapia y recreación terapéutica."
  },
  {
    title: "Comedor",
    desc: "Servicio de alimentación digna y nutritiva para asistentes del Centro del Día y jornadas comunitarias."
  },
  {
    title: "Bienestar & Ayuda",
    desc: "Gestión de donaciones, entrega de canastas de víveres, insumos médicos/movilidad y trabajo social."
  }
];

export const OFFICIAL_DOCUMENTS = [
  {
    id: "mies-directiva-2024",
    code: "Oficio Nro. MIES-CZ-2-2024-1145-OF",
    title: "Registro de Directiva Período 2024–2029",
    issuer: "Ministerio de Inclusión Económica y Social — Coordinación Zonal 2 (Tena)",
    date: "22 de noviembre de 2024",
    signer: "Mgs. Jimena Gabriela Landázuri León (Firma electrónica Quipux)",
    summary:
      "Certifica el registro de la Directiva elegida el 28 de octubre de 2024 para el período del 01 de noviembre de 2024 al 01 de noviembre de 2029, respaldado por Memorando Jurídico MIES-CZ-2-2024-12948-M.",
    pdfUrl: "./docs/pdf/MIES-CZ-2-2024-1145-OF.pdf"
  },
  {
    id: "mies-personeria-2019",
    code: "Resolución Nro. 0007-2019-CZ-2-DDT-MIES",
    title: "Aprobación de Estatuto y Personería Jurídica",
    issuer: "MIES — Dirección Distrital Tena (Oficio MIES-CZ-2-DDT-2019-0446-OF)",
    date: "29 y 30 de julio de 2019",
    signer: "Psic. Neiva Dayana Fernández Bernal, Directora Distrital Tena",
    summary:
      "Concede personalidad jurídica de derecho privado sin fines de lucro a la Fundación Manitos Que Ayudan y registra a sus seis miembros fundadores.",
    pdfUrl: "./docs/pdf/RESOLUCION-0007-2019-MIES.pdf"
  },
  {
    id: "sri-ruc-2026",
    code: "RUC 1591727784001 · Verif. RCR1789055355037513",
    title: "Certificado de Registro Único de Contribuyentes (SRI)",
    issuer: "Servicio de Rentas Internas del Ecuador (www.sri.gob.ec)",
    date: "Emisión: 10 de septiembre de 2026 · Inicio: 21/09/2021",
    signer: "Documento electrónico válido según Res. NAC-DGERCGC15-00000217",
    summary:
      "Estado ACTIVO, Régimen General, Obligado a llevar contabilidad (SI), 2 establecimientos abiertos y actividades económicas CIIU Q87900101 y Q87900102.",
    pdfUrl: "./docs/pdf/RUC-1591727784001-SRI.pdf"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "gal-08",
    category: "proyecto",
    categoryLabel: "Proyecto Centro del Día",
    title: "Jornada comunitaria con la maqueta del Centro del Día",
    desc: "Familias, niños, voluntariado, equipo de salud y la Presidenta Carmen Rivero junto a la maqueta física del Centro del Día Manitos que Ayudan.",
    src: "./assets/img/galeria-08-jornada-maqueta-centro-dia.jpg",
    width: 1600,
    height: 946
  },
  {
    id: "gal-07",
    category: "asistencia",
    categoryLabel: "Asistencia Social",
    title: "Voluntarios preparando canastas de víveres",
    desc: "Jóvenes voluntarios uniformados de la Fundación frente al mural #ayudanos_ayudar con canastas de alimentos y bastones de apoyo técnico.",
    src: "./assets/img/galeria-07-voluntarios-viveres.jpg",
    width: 2048,
    height: 1536
  },
  {
    id: "gal-04",
    category: "asistencia",
    categoryLabel: "Asistencia Social",
    title: "Entrega directa de kits en la comunidad",
    desc: "Integrante del Centro del Día Manitos que Ayudan realizando entrega presencial de insumos a una beneficiaria.",
    src: "./assets/img/galeria-04-entrega-kit-centro-dia.jpg",
    width: 1200,
    height: 1600
  },
  {
    id: "gal-06",
    category: "comunidad",
    categoryLabel: "Encuentros Inclusivos",
    title: "Celebración inclusiva con niños y familias",
    desc: "Actividad comunitaria junto a niños, personas con discapacidad en silla de ruedas, familias, Carmen Rivero y la Reina del Cacao Esmeraldas.",
    src: "./assets/img/galeria-06-encuentro-inclusivo.jpg",
    width: 1280,
    height: 960
  },
  {
    id: "gal-05",
    category: "comunidad",
    categoryLabel: "Encuentros Inclusivos",
    title: "Entrega solidaria junto a aliados cívicos",
    desc: "La Presidenta Carmen Rivero y la Reina del Cacao Esmeraldas 2021–2022 entregando presentes durante una jornada festiva solidaria.",
    src: "./assets/img/galeria-05-entrega-solidaria.jpg",
    width: 960,
    height: 1280
  },
  {
    id: "gal-02",
    category: "proyecto",
    categoryLabel: "Proyecto Centro del Día",
    title: "Inspección de infraestructura en campo",
    desc: "Recorrido técnico de verificación de instalaciones para la proyección del Centro del Día y espacios comunitarios.",
    src: "./assets/img/galeria-02-inspeccion-infraestructura.jpg",
    width: 1040,
    height: 780
  },
  {
    id: "gal-03",
    category: "proyecto",
    categoryLabel: "Proyecto Centro del Día",
    title: "Visita institucional al predio del proyecto",
    desc: "Equipo de trabajo, liderazgo territorial y Reina del Cacao Esmeraldas durante recorrido institucional en instalaciones.",
    src: "./assets/img/galeria-03-visita-institucional.jpg",
    width: 1600,
    height: 1200
  },
  {
    id: "gal-01",
    category: "comunidad",
    categoryLabel: "Gestión Territorial",
    title: "Mesa de trabajo y coordinación comunitaria",
    desc: "Reunión de planificación y diálogo comunitario encabezada por Carmen Cristina Rivero Reina junto a miembros y colaboradores.",
    src: "./assets/img/galeria-01-reunion-comunitaria.jpg",
    width: 2048,
    height: 1536
  },
  {
    id: "gal-afiche",
    category: "institucional",
    categoryLabel: "Material Institucional",
    title: "Afiche oficial: Misión y Red de Socios",
    desc: "Pieza informativa oficial bajo el lema \"Actitud y amor por una vida digna\" con el texto íntegro de la misión institucional.",
    src: "./assets/img/mision-socios-afiche.jpg",
    width: 945,
    height: 1431
  }
];

export const ISO_COMPLIANCE_ITEMS = [
  {
    standard: "ISO/IEC 25010",
    title: "Calidad del Producto Software",
    detail: "Arquitectura modular desacoplada (datos, configuración, pasarelas y vista), compatibilidad móvil/escritorio y tolerancia a fallos."
  },
  {
    standard: "ISO/IEC 40500 (WCAG 2.2 AA)",
    title: "Accesibilidad Universal",
    detail: "Contraste verificado, navegación íntegra por teclado, diálogos modales nativos, etiquetas ARIA y soporte para movimiento reducido."
  },
  {
    standard: "ISO/IEC 27001 / LOPDP",
    title: "Seguridad y Protección de Datos",
    detail: "Cero llaves privadas en frontend, enmascaramiento de cédulas personales en vista pública y enlaces con rel=\"noopener noreferrer\"."
  },
  {
    standard: "ISO 9001",
    title: "Trazabilidad Documental Real",
    detail: "Cada afirmación, fecha y registro enlaza con los documentos oficiales PDF del MIES y del SRI sin métricas simuladas."
  }
];
