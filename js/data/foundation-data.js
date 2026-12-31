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
    phoneDisplay: "0985288465",
    phoneInternational: "+593985288465",
    whatsappUrl: "https://wa.me/593985288465",
    email: "contacto@manitosqueayudan.org.ec",
    institutionalEmails: [
      {
        label: "Contacto y Donaciones",
        email: "contacto@manitosqueayudan.org.ec"
      },
      {
        label: "Información y Proyectos",
        email: "info@manitosqueayudan.org.ec"
      },
      {
        label: "Presidencia Nacional",
        email: "presidencia@manitosqueayudan.org.ec"
      }
    ]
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
  {
    role: "Presidenta Nacional y Representante Legal",
    name: "Carmen Cristina Rivero Reina",
    idMasked: "080299***-* (verificable en Oficio MIES)"
  }
];

export const FOUNDING_MEMBERS_2019 = [];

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

export const ESMERALDAS_CAMPAIGN = {
  eyebrow: "Campaña Humanitaria Activa · Emergencia Invernal en Ecuador",
  title: "Esmeraldas Nos Necesita: Ayuda Urgente a Familias Damnificadas",
  slogan:
    "“Esmeraldas Nos Necesita: Juntos devolvemos agua segura, alimento y abrigo a quienes el agua les quitó todo.”",
  lead: "Las intensas lluvias invernales provocaron el desbordamiento de ríos y deslizamientos de tierra en la provincia de Esmeraldas, dejando al menos 17 personas fallecidas, vías cerradas en la red E15 y cientos de familias damnificadas que perdieron sus víveres, colchones, ropa y acceso a agua segura. Tu aporte voluntario —del valor que nazca de tu solidaridad— permite llevar alivio inmediato.",
  purposeLabel: "Campaña Humanitaria: Esmeraldas Nos Necesita (Inundaciones)",
  whatHappened: [
    "Desbordamiento de los ríos Esmeraldas, Teaone, Atacames, San Francisco y Sucio, inundando barrios enteros y comunidades rurales.",
    "Deslizamientos de tierra y colapso de estructuras que dejaron víctimas mortales y bloqueos temporales en la vía principal E15 (sectores como Colope, Winchele y Atacames).",
    "Cortes de agua potable y energía eléctrica, obligando a habilitar alojamientos temporales para niñas, niños, adultos mayores y personas con discapacidad."
  ],
  affectedZones: [
    {
      canton: "Cantón Esmeraldas (Capital)",
      detail:
        "Anegamientos por crecida de los ríos Esmeraldas y Teaone en sectores como La Tolita 1 y 2, La Propicia, Gatazo, 50 Casas, Las Acacias, San Pedro, El Embudo, Parroquia 5 de Agosto e Isla Luis Vargas Torres."
    },
    {
      canton: "Atacames",
      detail:
        "Desbordamiento del río Atacames y deslaves viales que afectaron viviendas y zonas costeras como Same, Súa y Tonsupa."
    },
    {
      canton: "Muisne",
      detail:
        "Crecida de los ríos San Francisco y Sucio con inundaciones en comunidades rurales, pérdida de enseres domésticos e interrupción de servicios básicos."
    },
    {
      canton: "Rioverde, Quinindé y Eloy Alfaro",
      detail:
        "Activación de Comités de Operaciones de Emergencia (COE) por comunidades ribereñas aisladas, daños agrícolas y afectación en puentes y vías rurales."
    }
  ],
  collage: [
    {
      title: "Asistencia en lancha hacia sectores anegados",
      badge: "Ilustración de campaña",
      desc: "Brigadas solidarias trasladando agua embotellada y cajas de víveres por calles inundadas en comunidades costeras de Esmeraldas.",
      src: "./assets/img/campana-esmeraldas-calles-inundadas.jpg",
      width: 1152,
      height: 864,
      featured: true
    },
    {
      title: "Entrega ribereña de agua y alimentos",
      badge: "Ilustración de campaña",
      desc: "Distribución de paquetes alimentarios y botellones de agua segura directamente en viviendas ribereñas.",
      src: "./assets/img/campana-esmeraldas-banner.jpg",
      width: 1344,
      height: 756,
      featured: false
    },
    {
      title: "Colchonetas, cobijas y abrigo en albergues",
      badge: "Ilustración de campaña",
      desc: "Atención a madres, niñas, niños y adultos mayores desplazados en alojamientos temporales con frazadas y colchonetas limpias.",
      src: "./assets/img/campana-esmeraldas-albergue-solidario.jpg",
      width: 1152,
      height: 864,
      featured: false
    },
    {
      title: "Raciones de víveres no perecibles",
      badge: "Ilustración de campaña",
      desc: "Arroz, lentejas, fréjol, aceite, avena, atún y agua segura listos para distribución familiar.",
      src: "./assets/img/campana-esmeraldas-alimentos-kit.jpg",
      width: 1152,
      height: 864,
      featured: false
    },
    {
      title: "Kits de higiene, pañales y repelente",
      badge: "Ilustración de campaña",
      desc: "Protección sanitaria frente a humedad y mosquitos para familias en recuperación.",
      src: "./assets/img/campana-esmeraldas-aseo-abrigo.jpg",
      width: 1152,
      height: 864,
      featured: false
    },
    {
      title: "Trabajo previo de la Fundación en Esmeraldas",
      badge: "Fotografía real",
      desc: "Registro documental real de entregas solidarias realizadas por la Presidenta Carmen Rivero junto a aliados cívicos en Esmeraldas.",
      src: "./assets/img/galeria-05-entrega-solidaria.jpg",
      width: 960,
      height: 1280,
      featured: false
    }
  ],
  banner: {
    src: "./assets/img/campana-esmeraldas-banner.jpg",
    width: 1344,
    height: 756,
    alt: "Ilustración de campaña solidaria mostrando entrega de víveres y agua segura en canoa a familias afectadas por inundaciones en Esmeraldas",
    caption: "Ilustración editorial de campaña solidaria: entrega de víveres y agua segura a familias afectadas por las inundaciones."
  },
  storyCards: [
    {
      title: "1. Alimentos y Agua Segura",
      subtitle: "Canastas básicas para familias que perdieron sus despensas",
      description:
        "Las crecidas de ríos dejaron hogares incomunicados y sin acceso a alimentos ni agua potable. Tu donación ayuda a armar raciones completas no perecibles de entrega inmediata.",
      image: {
        src: "./assets/img/campana-esmeraldas-alimentos-kit.jpg",
        width: 1152,
        height: 864,
        alt: "Ilustración referencial de caja de ayuda humanitaria con arroz, lentejas, aceite, avena, enlatados y agua embotellada",
        caption: "Ilustración referencial de kit alimentario."
      },
      items: [
        "Arroz, lentejas y fréjol",
        "Aceite, mantequilla y avena",
        "Harinas para coladas y máchica",
        "Fideo, atún y sardinas",
        "Azúcar, sal, leche, galletas y café",
        "Agua embotellada y alimentos enlatados (cualquier tipo)"
      ]
    },
    {
      title: "2. Aseo, Abrigo y Primera Necesidad",
      subtitle: "Higiene, descanso y protección para niñez y adultos",
      description:
        "El agua estancada incrementa riesgos de salud y humedad en los albergues y viviendas. Recolectamos insumos urgentes de higiene, ropa seca y descanso para cada hogar.",
      image: {
        src: "./assets/img/campana-esmeraldas-aseo-abrigo.jpg",
        width: 1152,
        height: 864,
        alt: "Ilustración referencial de kit de primera necesidad con frazadas dobladas, almohadas, jabones, cepillos dentales y repelente",
        caption: "Ilustración referencial de kit de aseo y abrigo."
      },
      items: [
        "Pasta de dientes, cepillos dentales y jabón de olor",
        "Toallas sanitarias y pañales para niños y adultos",
        "Leche de fórmula para lactantes",
        "Ropa, sábanas, cobijas y calzado en buen estado",
        "Toallas, colchones, almohadas y juguetes",
        "Repelente para mosquitos"
      ]
    }
  ],
  howItWorks: [
    {
      step: "Paso 1 · Aporta el monto que desees",
      detail: "Elige tu aporte económico abierto en dólares (USD) con tarjeta o saldo PayPhone, o transfiere directamente a nuestra cuenta corriente oficial en BanEcuador."
    },
    {
      step: "Paso 2 · Conversión en víveres e insumos reales",
      detail: "Los recursos recaudados se destinan a la adquisición y logística de alimentos no perecibles, agua segura y artículos de higiene y abrigo para las familias damnificadas."
    },
    {
      step: "Paso 3 · Coordinación directa y transparencia",
      detail: "Si deseas entregar donaciones físicas o enviar tu comprobante bancario, coordina de inmediato por nuestro canal oficial de WhatsApp (+593 98 528 8465)."
    }
  ],
  posters: [
    {
      title: "Flyer oficial Dual QR: PayPhone y Deuna! Negocios (RUC)",
      desc: "Gráfica oficial 1080×1350 con QR de PayPhone y QR oficial Deuna! Negocios de Fundación Manitos Que Ayudan (RUC 1591727784001 → Pichincha 2215471373 Rep. Legal) más BanEcuador 3001704037.",
      src: "./assets/img/flyer-qr-payphone-esmeraldas.png",
      width: 1080,
      height: 1350
    },
    {
      title: "Afiche oficial: Lista completa de alimentos y primera necesidad",
      desc: "Detalle de víveres, artículos de aseo y enseres urgentes para Esmeraldas.",
      src: "./assets/img/campana-esmeraldas-alimentos-aseo.jpg",
      width: 864,
      height: 1152
    },
    {
      title: "Afiche oficial: Ayuda por inundaciones en Esmeraldas",
      desc: "Gráfica oficial de campaña con imagen ilustrativa y canales verificados de donación.",
      src: "./assets/img/campana-esmeraldas-que-donar.jpg",
      width: 1122,
      height: 1402
    },
    {
      title: "Afiche oficial: Aporte solidario para agua y alimentos",
      desc: "Gráfica oficial de campaña comunitaria (imagen ilustrativa) con cuenta BanEcuador y WhatsApp.",
      src: "./assets/img/campana-esmeraldas-dona-1-dolar.jpg",
      width: 1122,
      height: 1402
    }
  ],
  faqs: [
    {
      question: "¿Quién respalda y administra los aportes de esta campaña?",
      answer: "Fundación Manitos Que Ayudan (RUC 1591727784001, Personería Jurídica MIES Res. Nro. 0007-2019-CZ-2-DDT-MIES). Todos los aportes ingresan directamente a la cuenta corriente institucional BanEcuador 3001704037 o mediante la pasarela PayPhone de la Fundación."
    },
    {
      question: "¿Existe un monto fijo o alguna suscripción oculta para donar?",
      answer: "No. Tu donación es totalmente abierta y voluntaria: puedes aportar el valor en USD que esté a tu alcance mediante PayPhone o transferencia directa a BanEcuador, sin cobros recurrentes ni registro obligatorio."
    },
    {
      question: "¿Cómo coordino la entrega de víveres, ropa o envío mi comprobante?",
      answer: "Escríbenos directamente por WhatsApp oficial al +593 98 528 8465 para coordinar recepción de donaciones en especie o confirmar tu aporte."
    }
  ]
};
