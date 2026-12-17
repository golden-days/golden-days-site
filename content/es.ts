/**
 * Spanish (es-US) text for the website. It has the same shape as `en.ts`, so TypeScript
 * reports any string that is missing. When you change wording in `en.ts`, update
 * the matching line here too.
 *
 * Machine-assisted translation: have a fluent Spanish speaker read the whole
 * file before launch.
 */

import { en, phone, type Content } from "./en";

export const es: Content = {
  site: {
    name: "Golden Days Adult Day Health Care",
    shortName: "Golden Days",
    logoAlt: "Golden Days Adult Day Health Care",
    skipToContent: "Saltar al contenido principal",
  },

  contact: {
    phoneDisplay: phone.display,
    phoneHref: phone.href,
    phoneLabel: "Teléfono",
    email: "info@goldendaysadhc.net",
    emailHref: "mailto:info@goldendaysadhc.net",
    emailLabel: "Correo electrónico",
    addressLabel: "Dirección",
    addressLines: ["1215 Merkley Ave", "West Sacramento, CA 95691"],
    addressOneLine: "1215 Merkley Ave, West Sacramento, CA 95691",
    hoursLabel: "Horario",
    hours: "Horario del centro: de lunes a viernes, de 8:00 a. m. a 4:00 p. m.",
    enrollHours: "Inscripción y visitas: llame de 8:00 a. m. a 3:00 p. m.",
    programHours: "Horario del programa para participantes: de lunes a viernes, de 8:30 a. m. a 2:00 p. m.",
    hoursNote:
      "Cerrado los sábados y domingos. También cerramos el Día de Acción de Gracias, el día de Navidad, el Día de Año Nuevo y el 4 de julio.",
    mapTitle: "Mapa con la ubicación de Golden Days Adult Day Health Care",
    directionsLinkLabel: "Cómo llegar",
    languagesLabel: "Idiomas",
    languagesLine: "Hablamos inglés, ruso y ucraniano, y contamos con un intérprete de chino.",
  },

  nav: {
    menuLabel: "Menú",
    closeLabel: "Cerrar",
    ariaLabel: "Navegación principal",
    links: [
      { href: "/", label: "Inicio" },
      { href: "/about", label: "Quiénes somos" },
      { href: "/services", label: "Servicios" },
      { href: "/transportation", label: "Transporte" },
      { href: "/qualify", label: "¿Califico?" },
      { href: "/enrollment", label: "Inscripción" },
      { href: "/contact", label: "Contacto" },
    ],
  },

  buttons: {
    call: "Llámenos",
    callWithNumber: `Llamar al ${phone.display}`,
    scheduleTour: "Programe una visita",
    doIQualify: "¿Califico?",
    learnMore: "Más información",
  },

  footer: {
    aboutHeading: "Golden Days Adult Day Health Care",
    aboutText:
      "Un centro de cuidado de salud diurno para adultos en West Sacramento, California. Al servicio de las familias de la zona desde 2003.",
    contactHeading: "Contáctenos",
    hoursHeading: "Horario",
    copyright: "Golden Days Adult Day Health Care. Todos los derechos reservados.",
    privacyLabel: "Privacidad",
  },

  // ---------------------------------------------------------------- Home ---
  home: {
    meta: {
      title: "Cuidado de salud diurno para adultos (ADHC) en West Sacramento y Sacramento",
      description:
        "Golden Days Adult Day Health Care es un programa diurno para adultos en West Sacramento, California. Llámenos o programe una visita.",
    },
    hero: {
      heading: "Centro de salud diurno para adultos (ADHC / CBAS) en West Sacramento",
      intro:
        "Golden Days es un centro de salud diurno para adultos con licencia que atiende West Sacramento y Sacramento: enfermería, terapia, comidas y transporte para adultos, y apoyo para las familias que los cuidan.",
      photo: {
        kind: "building" as const,
        label: "Espacio para foto - exterior del edificio",
        alt: "El frente del centro Golden Days Adult Day Health Care, con su letrero de sol sobre la entrada y un cartel de Welcome to Golden Days en la ventana.",
        src: "/images/hero-straight.jpg",
        width: 1600,
        height: 900,
      },
    },
    whoWeServe: {
      heading: "A quién atendemos",
      paragraphs: [
        "Adultos de 18 años en adelante que desean mejorar o mantener su salud médica, cognitiva y mental, para elevar su bienestar general y su calidad de vida.",
      ],
    },
    services: {
      heading: "Lo que ofrecemos",
      intro: "Un día en Golden Days puede incluir cualquiera de los siguientes servicios.",
      linkLabel: "Ver todos los servicios",
      linkHref: "/services",
      tiles: [
        {
          icon: "nursing" as const,
          title: "Cuidado de enfermería",
          text: "Nuestro personal de enfermería revisa las necesidades de salud durante el día.",
        },
        {
          icon: "rehabilitation" as const,
          title: "Rehabilitación",
          text: "Sesiones de terapia para mejorar la fuerza, el equilibrio y el movimiento diario.",
        },
        {
          icon: "nutrition" as const,
          title: "Nutrición",
          text: "Desayuno y almuerzo todos los días, preparados por nuestro cocinero.",
        },
        {
          icon: "socialWork" as const,
          title: "Trabajo social",
          text: "Evaluaciones, planificación de la atención, defensa de derechos y recursos de la comunidad.",
        },
        {
          icon: "recreation" as const,
          title: "Recreación",
          text: "Música, juegos, manualidades, salidas y tiempo con otras personas.",
        },
        {
          icon: "transportation" as const,
          title: "Transporte",
          text: "Viajes de ida y vuelta al centro en los días del programa.",
        },
      ],
    },
    transportation: {
      heading: "Llegar hasta aquí también es parte del cuidado",
      paragraphs: [
        "Golden Days ofrece viajes de ida y vuelta al centro para las personas que asisten al programa, incluidas las que usan silla de ruedas o andador.",
        "Acordamos con su familia un margen de tiempo para la recogida, y le llamamos si es necesario cambiar el horario.",
      ],
      linkLabel: "Lea sobre el transporte",
      linkHref: "/transportation",
      photo: {
        kind: "bus" as const,
        label: "Espacio para foto - autobús de Golden Days",
        alt: "Un autobús blanco de Golden Days estacionado frente al centro, con la puerta de pasajeros abierta.",
        src: "/images/bus.jpg",
        width: 1200,
        height: 900,
      },
    },
    enrollment: {
      heading: "Cómo funciona la inscripción",
      intro: "Cuatro pasos, y le ayudamos en cada uno.",
      steps: [
        {
          title: "Llame o envíenos un mensaje",
          text: "Cuéntenos un poco sobre su ser querido y cómo son sus días ahora.",
        },
        {
          title: "Visite el centro",
          text: "Venga a conocer las instalaciones, al personal y pregunte lo que desee.",
        },
        {
          title: "Complete una evaluación",
          text: "Nuestro equipo revisa la salud y las necesidades diarias para ver si el programa es adecuado. Solo se puede hacer una evaluación con la aprobación de un médico.",
        },
        {
          title: "Comience a asistir",
          text: "Acordamos los días, organizamos los viajes y recibimos con cariño a su ser querido.",
        },
      ],
      linkLabel: "Vea la guía completa de inscripción",
      linkHref: "/enrollment",
    },
    cost: {
      heading: "¿Y el costo?",
      text: "Aceptamos Medi-Cal. También es posible pagar de su bolsillo. Llámenos y le explicaremos qué aplica a su familia.",
      linkLabel: "How Medi-Cal coverage works",
      linkHref: "/medi-cal",
    },
    trustStrip: en.home.trustStrip,
    dayLink: en.home.dayLink,
    trust: {
      text: "Al servicio de las familias de West Sacramento desde 2003. Negocio familiar desde 2007.",
      licenseText: "Con licencia del Departamento de Salud Pública de California. Número de licencia 070000633.",
    },
    contact: {
      heading: "Hable con nosotros",
      intro:
        "Envíe un mensaje y le responderemos, o llámenos durante el horario del centro.",
    },
  },

  // --------------------------------------------------------------- About ---
  about: {
    meta: {
      title: "Quiénes somos en Golden Days",
      description:
        "Golden Days Adult Day Health Care atiende a las familias de West Sacramento desde 2003, con los mismos dueños desde 2007.",
    },
    heading: "Quiénes somos en Golden Days",
    lead: "Golden Days Adult Day Health Care forma parte de West Sacramento desde 2003. Los mismos dueños dirigen el centro desde 2007.",
    photo: {
      kind: "interior" as const,
      label: "Personal de Golden Days",
      alt: "El personal de Golden Days, posando en dos filas frente a adelfas rosadas en flor.",
      src: "/images/staff-team.jpg",
      width: 1600,
      height: 1232,
    },
    story: {
      heading: "Nuestra historia",
      paragraphs: [
        "Golden Days abrió en West Sacramento en 2003 como un lugar donde los adultos podían pasar el día con atención cercana. Los mismos dueños dirigen el centro desde 2007.",
        "A lo largo de esos años hemos llegado a conocer a muchas familias de la zona. Algunas personas vienen unos días a la semana durante años, y sus familias también pasan a formar parte del centro.",
        "Unas 120 personas pasan el día con nosotros, y el personal aun así se toma el tiempo de aprender los nombres, las rutinas y lo que hace sentir cómoda a cada persona.",
      ],
      photo: {
        kind: "interior" as const,
        label: "Personal de Golden Days",
        alt: "Ocho integrantes del personal de Golden Days de pie juntos al aire libre en un día soleado.",
        src: "/images/staff-outdoors.jpg",
        width: 1600,
        height: 1129,
      },
    },
    values: {
      heading: "Lo que nos importa",
      items: [
        {
          title: "Primero, el respeto",
          text: "Todos los que vienen aquí son adultos, y así los tratamos.",
        },
        {
          title: "Respuestas claras",
          text: "Explicamos los costos, los trámites y los horarios en palabras sencillas.",
        },
        {
          title: "Rutinas estables",
          text: "Rostros conocidos y un día predecible ayudan a las personas a sentirse a gusto.",
        },
        {
          title: "La familia siempre informada",
          text: "Si algo cambia, le llamamos. Si tiene una pregunta, llámenos durante el horario del centro.",
        },
      ],
    },
    team: {
      heading: "Nuestro equipo",
      paragraphs: [
        "Nuestro personal incluye enfermeros, personal de terapia, una trabajadora social, líderes de actividades, conductores y personal de cocina.",
        "Muchos de ellos han trabajado en Golden Days por años y hablan más de un idioma.",
      ],
    },
    center: {
      heading: "El centro",
      paragraphs: [
        "El edificio tiene una sala de actividades, un comedor, salas tranquilas para descansar, un área de terapia y baños accesibles.",
        "Hay estacionamiento al frente, y la entrada está a nivel del suelo, sin escalones.",
      ],
      photo: {
        kind: "interior" as const,
        label: "Espacio para foto - comedor",
        alt: "El comedor de Golden Days, con mesas redondas preparadas para el almuerzo y flores frescas sobre las mesas.",
        src: "/images/dining-room.jpg",
        width: 1200,
        height: 900,
      },
    },
    licensing: {
      heading: "Con licencia en California",
      text: "Golden Days cuenta con licencia del Departamento de Salud Pública de California como centro de salud de día para adultos (Adult Day Health Center) y tiene una licencia comercial de la ciudad de West Sacramento.",
      items: [
        "Licencia estatal: Departamento de Salud Pública de California, Adult Day Health Center, número de licencia 070000633",
        "Licencia comercial de la ciudad de West Sacramento, número 12046",
      ],
    },
    cta: {
      heading: "Venga a conocernos",
      text: "Una visita dura cerca de media hora. Llámenos y buscaremos un horario.",
    },
  },

  // ------------------------------------------------------------ Services ---
  services: {
    meta: {
      title: "Servicios: enfermería, terapia y comidas",
      description:
        "Cuidado de enfermería, rehabilitación, nutrición, trabajo social, recreación y transporte en Golden Days, en West Sacramento.",
    },
    heading: "Servicios",
    lead: "Un día en Golden Days se basa en seis tipos de apoyo. Las familias eligen los días que mejor les convienen.",
    items: [
      {
        icon: "nursing" as const,
        title: "Cuidado de enfermería",
        summary: "Nuestro equipo de enfermería promueve la salud, la seguridad y la independencia. Las enfermeras controlan los signos vitales, la presión arterial y la glucosa (en participantes con diabetes), vigilan las condiciones de salud y brindan educación sobre la salud.",
      },
      {
        icon: "rehabilitation" as const,
        title: "Rehabilitación",
        summary: "Terapia diaria de ejercicio en grupo para mejorar la movilidad, la fuerza, el equilibrio y la resistencia. Terapeutas con licencia dan orientación individualizada, y la terapia de masaje y los tratamientos de parafina se incluyen sin costo adicional para los participantes adecuados.",
      },
      {
        icon: "nutrition" as const,
        title: "Nutrición",
        summary: "Desayuno, almuerzo y meriendas cada día de programa, preparados por nuestro cocinero con un menú rotativo que sigue las normas de nutrición estatales y federales. Revisamos con regularidad el historial de salud, el peso y cómo come y bebe cada persona, y ofrecemos asesoría de nutrición individual para los participantes y sus familias. Avísenos si tiene alergias alimentarias y nuestro cocinero las tendrá en cuenta.",
      },
      {
        icon: "socialWork" as const,
        title: "Trabajo social",
        summary: "Los trabajadores sociales son parte esencial del personal y se encargan de las evaluaciones psicosociales, la planificación de la atención, la defensa de los derechos y la coordinación de recursos de la comunidad para apoyar la salud, la seguridad y el bienestar de los participantes.",
      },
      {
        icon: "recreation" as const,
        title: "Recreación",
        summary: "Música, juegos y manualidades todos los días, en los que puede participar o no, además de cumpleaños y fiestas. Salidas hasta tres veces por semana sin costo adicional; las personas con movilidad reducida pueden ir.",
      },
      {
        icon: "transportation" as const,
        title: "Transporte",
        summary: "Traslados de ida y vuelta al centro en los días de programa, incluidos participantes que usan silla de ruedas o andador.",
      },
    ],
    photo: {
      kind: "interior" as const,
      label: "Photo - exercise room",
      alt: "The Golden Days exercise and therapy room, with a treadmill, exercise bikes, parallel bars and practice stairs.",
      src: "/images/activity-room.jpg",
      width: 1109,
      height: 832,
    },
    glanceHeading: "Servicios de un vistazo",
    glanceIntro: "Nuestro objetivo es mantener su salud en el nivel más alto posible. Nuestro equipo de profesionales de la salud ofrece servicios como:",
    glanceItems: [
      "Evaluación y valoración",
      "Asesoría nutricional",
      "Enfermería y cuidado personal",
      "Monitoreo del estado de salud",
      "Ayuda con los medicamentos",
      "Terapia física",
      "Ejercicios en grupo y grupos de caminata",
      "Terapia del habla",
      "Terapia ocupacional",
      "Asesoría con un trabajador social",
      "Evaluación psicológica",
      "Desayuno y almuerzo calientes",
      "Salidas",
      "Celebraciones de días festivos",
      "Juegos de mesa y clases",
      "Transporte de ida y vuelta al centro",
    ],
    dayHeading: "Cómo es un día",
    daySchedule: [
      { time: "8:30 a. m.", text: "Bienvenida" },
      { time: "9:00 a. m.", text: "Ejercicio de rehabilitación" },
      { time: "9:30 a. m.", text: "Desayuno / Noticias del día en la televisión" },
      { time: "10:00 a. m.", text: "Educación para la salud / Fisioterapia individual" },
      { time: "10:30 a. m.", text: "Ejercicio de rehabilitación / Club de caminata / Excursión" },
      { time: "11:00 a. m.", text: "Ejercicios de rehabilitación / Terapia de grupo" },
      { time: "11:30 a. m.", text: "Ejercicio de rehabilitación / Grupo para mejorar la memoria / Juego de actividad / Grupo espiritual" },
      { time: "12:00 p. m.", text: "Invitados y conferencistas / Fisioterapia individual" },
      { time: "12:30 p. m.", text: "Terapia ocupacional individual" },
      { time: "1:00 p. m.", text: "Almuerzo" },
      { time: "1:30 p. m.", text: "Película / Conversación" },
    ],
    rotatingHeading: "Actividades rotativas",
    rotatingIntro: "Las actividades rotan durante la semana. El bingo se juega varias veces por semana y hacemos salidas a tiendas, mercados y parques de la zona.",
    rotatingActivities: [
      "Clase de inglés",
      "Bingo",
      "Salidas a tiendas, mercados y parques",
      "Celebraciones de cumpleaños",
    ],
  },

  // ------------------------------------------------------ Transportation ---
  transportation: {
    meta: {
      title: "Transporte de puerta a puerta",
      description:
        "Viajes a Golden Days en West Sacramento, incluidos vehículos accesibles para sillas de ruedas.",
    },
    heading: "Transporte",
    lead: "Llegar al centro no debería ser lo difícil. Golden Days ofrece viajes de ida y vuelta al programa para las personas que los necesitan.",
    photo: {
      kind: "bus" as const,
      label: "Espacio para foto - interior del autobús de Golden Days",
      alt: "Interior de un autobús de Golden Days: filas de asientos azules a ambos lados de un pasillo ancho, con símbolos de accesibilidad para sillas de ruedas en la pared.",
      src: "/images/bus-inside.jpg",
      width: 1600,
      height: 900,
    },
    sections: [
      {
        heading: "Zona de servicio",
        paragraphs: [
          "Ofrecemos viajes en West Sacramento y los vecindarios cercanos.",
          "Algunas direcciones fuera de esa zona podrían funcionar, según el día y la ruta. Si su zona no aparece en la lista, llámenos con su dirección y lo verificaremos.",
        ],
        list: {
          label: "Zonas que atendemos normalmente:",
          items: [
            "West Sacramento",
            "Bryte y Broderick",
            "Southport",
            "Partes de Sacramento cerca del río",
            "Antelope",
            "Elk Grove",
            "Natomas",
            "Carmichael",
            "Rancho Cordova",
          ],
        },
        secondList: en.transportation.sections[0].secondList!,
      },
      {
        heading: "Recogida y regreso",
        paragraphs: [
          "En casa, un cuidador ayuda al participante a subir al autobús, y en el centro nuestros conductores lo ayudan a bajar.",
        ],
      },
      {
        heading: "Acceso para sillas de ruedas y movilidad",
        paragraphs: [
          "Nuestros vehículos pueden transportar a participantes que usan silla de ruedas, andador o bastón.",
        ],
      },
    ],
    rideArea: en.transportation.rideArea,
    secondPhoto: {
      kind: "bus" as const,
      label: "Espacio para foto - elevador para silla de ruedas en un autobús de Golden Days",
      alt: "El elevador para sillas de ruedas en la parte trasera de un autobús de Golden Days, con la plataforma levantada dentro de las puertas traseras abiertas.",
      src: "/images/wheelchair-lift.jpg",
      width: 1600,
      height: 900,
    },
    cta: {
      heading: "¿Preguntas sobre una recogida?",
      text: "Llame a la oficina y pida el horario de transporte.",
    },
  },

  // Medi-Cal page: not translated; this language is switched off.
  coverage: en.coverage,

  // ---------------------------------------------------------- Enrollment ---
  enrollment: {
    meta: {
      title: "Cómo inscribirse (Medi-Cal / CBAS)",
      description:
        "Quién califica para Golden Days, quién paga, qué traer y los pasos para inscribirse en West Sacramento.",
    },
    heading: "Inscripción",
    lead: "Inscribirse requiere unas cuantas conversaciones, no una montaña de papeleo. Así es como funciona.",
    qualifies: {
      heading: "Quién califica",
      purpose: "Estamos aquí para ayudar a mejorar la salud de los participantes, tanto física como mental. No ofrecemos atención individual uno a uno.",
      intro: "Golden Days suele ser adecuado para un adulto de 18 años o más que:",
      items: [
        "Tiene una condición médica que requiere tratamiento o rehabilitación indicados por un médico",
        "Tiene una discapacidad física o mental, pero no necesita atención constante",
        "Corre el riesgo de necesitar más atención",
        "Puede participar en un programa diurno en grupo",
      ],
      note: "Solo se puede hacer una evaluación con la aprobación de un médico. Llámenos y le diremos cuál es el siguiente paso.",
    },
    pays: {
      heading: "Quién paga",
      intro: "Las familias suelen pagar de una de estas maneras:",
      linkLabel: "See which Medi-Cal plans we accept",
      linkHref: "/medi-cal",
      value: "La atención médica diurna para adultos suele costar mucho menos que una hospitalización más adelante, así que inscribirse temprano puede ayudar.",
      items: [
        {
          title: "Medi-Cal",
          text: "Aceptamos Medi-Cal a través de estos planes de salud: Partnership HealthPlan, Anthem Blue Cross, Health Net, Molina, Kaiser. Llámenos y revisaremos su plan.",
        },
        {
          title: "Pago particular",
          text: "Las familias también pueden pagar directamente.",
        },
      ],
      note: "Medicare no cubre este programa. Nada de lo que aparece en esta página es una promesa de cobertura ni un precio. Llámenos para obtener información actualizada sobre su situación.",
    },
    bring: {
      heading: "Qué traer",
      intro: "Traiga lo que tenga. Nosotros le ayudamos con el resto.",
      items: [
        "Identificación con foto",
        "Tarjeta de Medi-Cal",
      ],
    },
    steps: {
      heading: "Los pasos",
      items: [
        {
          title: "Llame o envíenos un mensaje",
          text: "Cuéntenos sobre su ser querido, los días que desea y cualquier preocupación. Esta llamada dura unos diez minutos.",
        },
        {
          title: "Conozca el centro",
          text: "Visítenos durante el horario del programa, de preferencia antes de la 1:30 p. m., para ver un día normal. Traiga a su ser querido si le resulta cómodo.",
        },
        {
          title: "Complete una evaluación",
          text: "Nuestro equipo revisa la salud y las necesidades diarias para ver si el programa es adecuado. Solo se puede hacer una evaluación con la aprobación de un médico.",
        },
        {
          title: "Comience a asistir",
          text: "Acordamos los días, organizamos los viajes y recibimos con cariño a su ser querido.",
        },
      ],
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        {
          question: "¿Cuántos días a la semana puede venir mi ser querido?",
          answer: "Los horarios van de uno a cinco días a la semana. Lo fijaremos junto con usted.",
        },
        {
          question: "¿Cuánto tarda la inscripción?",
          answer: "Depende de los trámites y de la cobertura. Le daremos un plazo realista en la primera llamada.",
        },
        {
          question: "¿Podemos probar primero?",
          answer: "Empiece con una visita. Pregúntenos por un día de prueba cuando venga.",
        },
        {
          question: "¿Qué pasa si mi ser querido no quiere venir?",
          answer: "Eso es común. Una visita y una primera semana corta suelen ayudar. Lo hemos hecho muchas veces.",
        },
      ],
    },
    qualifyPrompt: {
      heading: "¿No está seguro de si es lo adecuado?",
      text: "Responda cuatro preguntas breves y le diremos cuál es el siguiente paso. Toma alrededor de un minuto.",
    },
    cta: {
      heading: "¿Listo para comenzar?",
      text: "Llámenos o programe una visita. Hacer preguntas no tiene costo.",
    },
  },

  // ------------------------------------------------- Do I qualify? check ---
  // Five questions, one per screen. Nothing here is stored or sent anywhere;
  // the answers only live in the browser while the page is open.
  referrals: en.referrals,

  qualify: {
    meta: {
      title: "¿Califico?",
      description:
        "Responda cuatro preguntas breves para saber si Golden Days, en West Sacramento, puede ser una buena opción.",
    },
    intro: {
      heading: "Vea si Golden Days puede ser lo adecuado para usted o su ser querido.",
      reassurance:
        "Esto toma cerca de un minuto. No es una solicitud ni una decisión final. No le pedimos su nombre ni ninguna información de salud, y sus respuestas se quedan en esta página. No las recopilamos ni las guardamos.",
      startLabel: "Comenzar las preguntas",
    },
    progressLabel: "Pregunta {current} de {total}",
    progressBarLabel: "Cuánto lleva avanzado",
    backLabel: "Volver",
    helpLabel: "¿Qué significa esto?",
    answers: {
      yes: "Sí",
      no: "No",
      notSure: "No estoy seguro/a",
    },
    answerGroupLabel: "Elija una respuesta",
    questions: [
      {
        text: "¿La persona tiene 18 años o más?",
        help: "Golden Days es un programa para adultos. Si está preguntando por un padre, una madre o un cónyuge, responda por esa persona.",
      },
      {
        text: "¿Vive en West Sacramento o en una zona cercana que atendemos?",
        help: "Atendemos West Sacramento y zonas cercanas, incluidas Sacramento, Natomas, Elk Grove, Carmichael, Rancho Cordova y Antelope. Si no está seguro, elija No estoy seguro y lo verificaremos.",
      },
      {
        text: "¿Puede participar en actividades de grupo durante el día sin necesitar ayuda individual uno a uno?",
        help: "Las actividades de grupo incluyen música, juegos y comidas en compañía. No ofrecemos atención individual uno a uno. Cada persona participa a su manera, y algunas también necesitan atención médica durante el día. Si no está seguro/a de que pueda desenvolverse en un grupo, elija «No estoy seguro/a».",
      },
      {
        text: "¿Tiene Medi-Cal?",
        help: "Aceptamos Medi-Cal. También es posible pagar de su bolsillo, así que si no tiene Medi-Cal, elija «No» y llámenos para conversarlo. Si no está seguro/a, elija «No estoy seguro/a».",
      },
    ],
    results: {
      announcement: "Aquí están sus resultados.",
      goodFit: {
        heading: "Buenas noticias. Golden Days es adecuado para usted.",
        text: "Llámenos o programe una visita, y le ayudaremos con los siguientes pasos.",
      },
      notFit: {
        heading: "Es posible que Golden Days no sea lo adecuado.",
        text: "Gracias por verificarlo. Si desea hablarlo, llámenos y con gusto le ayudaremos.",
      },
      unsure: {
        heading: "Todavía no estamos seguros, y no hay problema.",
        text: "Muchas familias no están seguras al principio. Llámenos y revisaremos su situación juntos. Algunas respuestas pueden cambiar con los documentos o la cobertura adecuados. Si todas las respuestas son sí, Golden Days es adecuado para usted.",
      },
      enrollmentLinkLabel: "Lea cómo funciona la inscripción",
      startOverLabel: "Empezar de nuevo",
    },
  },

  // ------------------------------------------------------------- Contact ---
  contactPage: {
    meta: {
      title: "Contacto",
      description:
        "Llame a Golden Days Adult Day Health Care en West Sacramento, envíe un mensaje o programe una visita.",
    },
    heading: "Contáctenos",
    lead: "Llámenos durante el horario del centro, o envíe un mensaje y le responderemos.",
    detailsHeading: "Visítenos o llámenos",
    directionsHeading: "Cómo encontrarnos",
    directionsText:
      "La entrada está a nivel del suelo y el estacionamiento está frente al edificio.",
    photo: {
      kind: "building" as const,
      label: "Espacio para foto - entrada del edificio",
      alt: "La entrada de Golden Days en 1215 Merkley Ave, con el letrero sobre la puerta y un camino plano al frente.",
      src: "/images/entrance-straight.jpg",
      width: 1200,
      height: 900,
    },
    tourHeading: "Programe una visita",
    tourText:
      "Las visitas se hacen durante el horario del programa, de preferencia antes de la 1:30 p. m., para que pueda ver un día normal. Llámenos o use el formulario y diga que desea una visita.",
  },

  form: {
    heading: "Envíenos un mensaje",
    responseTime: "Un miembro de nuestro equipo le llamará en un plazo de un día hábil.",
    callAlternativeLead: "¿Prefiere hablar?",
    callAlternativeLinkPrefix: "Llámenos al",
    medicalNote: "Por favor, no incluya información médica en este formulario.",
    fields: {
      name: { label: "Su nombre", placeholder: "Nombre y apellido" },
      phone: { label: "Número de teléfono", placeholder: "(916) 555-0123" },
      email: { label: "Correo electrónico (opcional)", placeholder: "you@example.com" },
      message: {
        label: "¿En qué podemos ayudarle? (opcional)",
        placeholder: "Cuéntenos un poco sobre la persona que necesita el cuidado.",
      },
      language: { label: "Language to call you in", default: "English", options: ["English", "Русский", "中文"] },
      honeypot: { label: "Deje este campo vacío" },
    },
    required: "Obligatorio",
    submit: "Enviar mensaje",
    submitting: "Enviando...",
    successHeading: "Gracias. Su mensaje ha sido enviado.",
    successText:
      "Le responderemos durante el horario del centro. Si necesita una respuesta más pronto, por favor llámenos.",
    successAgain: "Enviar otro mensaje",
    errorHeading: "Su mensaje no se pudo enviar.",
    errorText: "Por favor, inténtelo de nuevo o llámenos.",
    notConfiguredHeading: "El formulario de mensajes aún no está conectado.",
    notConfiguredText:
      "Este sitio no tiene una dirección de formulario configurada, así que no se envió nada. Configure NEXT_PUBLIC_FORM_ENDPOINT con una dirección de Formspree para activar el formulario. Mientras tanto, por favor llámenos.",
    validation: {
      name: "Por favor, escriba su nombre.",
      phone: "Por favor, escriba un número de teléfono al que podamos llamar.",
    },
  },

  // ------------------------------------------------------------- Privacy ---
  privacy: {
    meta: {
      title: "Privacidad",
      description:
        "Lo que el sitio web de Golden Days hace y no hace con su información.",
    },
    heading: "Privacidad",
    lead: "Esta página explica con palabras sencillas qué hace este sitio web con su información.",
    updated: "Última actualización: octubre de 2026",
    sections: [
      {
        heading: "Si nos envía un mensaje",
        paragraphs: [
          "El formulario de contacto pide su nombre y su número de teléfono. Su correo electrónico y su mensaje son opcionales. Usamos lo que nos envía solo para responderle. No lo vendemos.",
          "Formspree, un servicio que maneja los formularios de sitios web, entrega los mensajes al correo electrónico de nuestro centro.",
          "Por favor, no escriba información médica ni de salud en el formulario. Llámenos.",
        ],
      },
      {
        heading: "Las preguntas de “¿Califico?”",
        paragraphs: [
          "Sus respuestas se quedan en su navegador mientras la página está abierta. No las recopilamos, no las enviamos ni las guardamos.",
        ],
      },
      {
        heading: "Conteo de visitantes",
        paragraphs: [
          "Usamos Vercel Analytics para contar las visitas. Registra qué páginas se vieron, el país, el tipo de dispositivo y de navegador, y qué sitio web envió al visitante. No usa cookies, no muestra anuncios y no lo sigue a otros sitios web.",
        ],
      },
      {
        heading: "Mapas y cookies",
        paragraphs: [
          "La página de inicio y la página de contacto muestran un mapa de Google. Cuando el mapa se carga, Google puede recibir su dirección IP y puede colocar cookies, según la política de privacidad de Google. Este sitio web no coloca otras cookies propias.",
        ],
      },
      {
        heading: "No vendemos su información",
        paragraphs: [
          "No vendemos su información ni la compartimos con fines de publicidad.",
        ],
      },
      {
        heading: "Preguntas o solicitudes",
        paragraphs: [
          "Para pedirnos que borremos un mensaje que usted envió, o si tiene alguna pregunta sobre esta página, llámenos o envíenos un correo electrónico. Nuestro teléfono y nuestro correo electrónico están al final de cada página.",
          "Si cambiamos lo que este sitio web hace con la información, actualizaremos esta página.",
        ],
      },
    ],
  },

  language: {
    label: "Idioma",
  },

  a11y: {
    stepLabel: "Paso {number}: ",
  },

  notFound: {
    metaTitle: "Página no encontrada",
    heading: "No pudimos encontrar esa página",
    text: "Es posible que la página se haya movido. Pruebe el menú en la parte superior de la pantalla, o llámenos y le ayudaremos.",
    homeLabel: "Ir a la página de inicio",
  },

  photoPlaceholderNote: "Imagen provisional. Reemplácela con una foto real antes del lanzamiento.",
};
