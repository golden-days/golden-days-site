/**
 * Tagalog (Filipino) text for the website. It has the same shape as `en.ts`, so
 * TypeScript reports any string that is missing. When you change wording in
 * `en.ts`, update the matching line here too.
 *
 * Machine-assisted translation: have a fluent Tagalog speaker read the whole
 * file before launch.
 */

import { en, phone, type Content } from "./en";

export const tl: Content = {
  site: {
    name: "Golden Days Adult Day Health Care",
    shortName: "Golden Days",
    logoAlt: "Golden Days Adult Day Health Care",
    skipToContent: "Lumaktaw sa pangunahing nilalaman",
  },

  contact: {
    phoneDisplay: phone.display,
    phoneHref: phone.href,
    phoneLabel: "Telepono",
    email: "info@goldendaysadhc.net",
    emailHref: "mailto:info@goldendaysadhc.net",
    emailLabel: "Email",
    addressLabel: "Address",
    addressLines: ["1215 Merkley Ave", "West Sacramento, CA 95691"],
    addressOneLine: "1215 Merkley Ave, West Sacramento, CA 95691",
    hoursLabel: "Oras",
    hours: "Oras ng pasilidad: Lunes hanggang Biyernes, 8:00 n.u. hanggang 4:00 n.h.",
    enrollHours: "Pagpapatala at pagbisita: tumawag mula 8:00 n.u. hanggang 3:00 n.h.",
    programHours: "Oras ng programa para sa mga kalahok: Lunes hanggang Biyernes, 8:30 n.u. hanggang 2:00 n.h.",
    hoursNote:
      "Sarado kapag Sabado at Linggo. Sarado rin kapag Thanksgiving, Araw ng Pasko, Bagong Taon, at Ikaapat ng Hulyo.",
    mapTitle: "Mapa na nagpapakita ng lokasyon ng Golden Days Adult Day Health Care",
    directionsLinkLabel: "Kumuha ng direksyon",
    languagesLabel: "Mga wika",
    languagesLine: "Nagsasalita kami ng Ingles, Ruso, at Ukranyano, at may interpreter para sa Chinese.",
  },

  nav: {
    menuLabel: "Menu",
    closeLabel: "Isara",
    ariaLabel: "Pangunahing nabigasyon",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "Tungkol sa Amin" },
      { href: "/services", label: "Mga Serbisyo" },
      { href: "/transportation", label: "Transportasyon" },
      { href: "/qualify", label: "Kwalipikado ba Ako?" },
      { href: "/enrollment", label: "Pagpapatala" },
      { href: "/contact", label: "Makipag-ugnayan" },
    ],
  },

  buttons: {
    call: "Tawagan kami",
    callWithNumber: `Tawagan ang ${phone.display}`,
    scheduleTour: "Mag-iskedyul ng tour",
    doIQualify: "Kwalipikado ba Ako?",
    learnMore: "Alamin pa",
  },

  footer: {
    aboutHeading: "Golden Days Adult Day Health Care",
    aboutText:
      "Isang adult day health care center sa West Sacramento, California. Naglilingkod sa mga pamilya sa aming lugar mula pa noong 2003.",
    contactHeading: "Makipag-ugnayan sa amin",
    hoursHeading: "Oras",
    copyright: "Golden Days Adult Day Health Care. Lahat ng karapatan ay nakalaan.",
    privacyLabel: "Privacy",
  },

  // ---------------------------------------------------------------- Home ---
  home: {
    meta: {
      title: "Adult Day Health Care (ADHC) sa West Sacramento at Sacramento",
      description:
        "Ang Golden Days Adult Day Health Care ay isang day program para sa mga nasa hustong gulang sa West Sacramento, California. Tawagan kami o mag-iskedyul ng tour.",
    },
    hero: {
      heading: "Adult Day Health Care (ADHC / CBAS) sa West Sacramento",
      intro:
        "Ang Golden Days ay isang lisensyadong adult day health care center na naglilingkod sa West Sacramento at Sacramento: nars, therapy, pagkain at sundo-hatid para sa mga nasa hustong gulang, at suporta para sa mga pamilyang nag-aalaga sa kanila.",
      photo: {
        kind: "building" as const,
        label: "Placeholder ng larawan - labas ng gusali",
        alt: "Harap ng Golden Days Adult Day Health Care Center, na may sunburst na karatula sa itaas ng pasukan at karatulang Welcome to Golden Days sa bintana.",
        src: "/images/hero-straight.jpg",
        width: 1600,
        height: 900,
      },
    },
    whoWeServe: {
      heading: "Sino ang aming pinaglilingkuran",
      paragraphs: [
        "Mga adult na 18 taong gulang pataas na nais pagbutihin o panatilihin ang kanilang kalusugang medikal, pangkaisipan, at mental, upang mapabuti ang pangkalahatang kapakanan at kalidad ng buhay.",
      ],
    },
    services: {
      heading: "Ang aming iniaalok",
      intro: "Ang isang araw sa Golden Days ay maaaring magsama ng alinman sa mga sumusunod.",
      linkLabel: "Tingnan ang lahat ng serbisyo",
      linkHref: "/services",
      tiles: [
        {
          icon: "nursing" as const,
          title: "Pangangalaga ng Nurse",
          text: "Sinusuri ng aming mga nurse ang pangangailangang pangkalusugan sa buong araw.",
        },
        {
          icon: "rehabilitation" as const,
          title: "Rehabilitasyon",
          text: "Mga sesyon ng therapy para sa lakas, balanse, at araw-araw na paggalaw.",
        },
        {
          icon: "nutrition" as const,
          title: "Nutrisyon",
          text: "Almusal at tanghalian araw-araw, na inihahanda ng aming kusinero.",
        },
        {
          icon: "socialWork" as const,
          title: "Social Work",
          text: "Assessment, pagpaplano ng pangangalaga, adbokasiya, at mga mapagkukunan ng komunidad.",
        },
        {
          icon: "recreation" as const,
          title: "Libangan",
          text: "Musika, laro, crafts, pamamasyal, at oras na kasama ang ibang tao.",
        },
        {
          icon: "transportation" as const,
          title: "Transportasyon",
          text: "Sakay papunta at pauwi mula sa center sa mga araw ng programa.",
        },
      ],
    },
    transportation: {
      heading: "Bahagi ng pangangalaga ang pagpunta rito",
      paragraphs: [
        "Nag-aalok ang Golden Days ng sakay papunta at pauwi mula sa center para sa mga dumadalo sa programa, kasama ang mga gumagamit ng wheelchair o walker.",
        "Magkasama naming itinatakda sa inyong pamilya ang saklaw na oras ng sundo, at tinatawagan namin kayo kung may kailangang baguhin sa iskedyul.",
      ],
      linkLabel: "Basahin ang tungkol sa transportasyon",
      linkHref: "/transportation",
      photo: {
        kind: "bus" as const,
        label: "Placeholder ng larawan - bus ng Golden Days",
        alt: "Isang puting bus ng Golden Days na nakaparada sa labas ng center, na bukas ang pinto ng pasahero.",
        src: "/images/bus.jpg",
        width: 1200,
        height: 900,
      },
    },
    enrollment: {
      heading: "Paano ang pagpapatala",
      intro: "Apat na hakbang, at tutulungan namin kayo sa bawat isa.",
      steps: [
        {
          title: "Tumawag o magpadala ng mensahe",
          text: "Ikuwento sa amin ang inyong mahal sa buhay at kung ano ang itsura ng kanilang mga araw ngayon.",
        },
        {
          title: "Bisitahin ang center",
          text: "Pumunta at tingnan ang pasilidad, makilala ang mga staff, at magtanong ng anumang gusto ninyo.",
        },
        {
          title: "Kumpletuhin ang assessment",
          text: "Sinusuri ng aming team ang kalusugan at pang-araw-araw na pangangailangan upang malaman kung angkop ang programa. Magagawa lamang ang assessment kung aprubado ito ng doktor.",
        },
        {
          title: "Simulan ang pagdalo",
          text: "Pinagkakasunduan natin ang mga araw, inaayos ang sakay, at malugod naming tinatanggap ang inyong mahal sa buhay.",
        },
      ],
      linkLabel: "Tingnan ang buong gabay sa pagpapatala",
      linkHref: "/enrollment",
    },
    cost: {
      heading: "Paano ang gastos?",
      text: "Tumatanggap kami ng Medi-Cal. Maaari ring magbayad nang direkta. Tawagan kami at ipapaliwanag namin kung ano ang naaangkop sa inyong pamilya.",
      linkLabel: "How Medi-Cal coverage works",
      linkHref: "/medi-cal",
    },
    trustStrip: en.home.trustStrip,
    dayLink: en.home.dayLink,
    trust: {
      text: "Naglilingkod sa mga pamilya sa West Sacramento mula pa noong 2003. Negosyong pag-aari ng pamilya mula noong 2007.",
      licenseText: "May lisensya mula sa California Department of Public Health. Numero ng lisensya 070000633.",
    },
    contact: {
      heading: "Makipag-usap sa amin",
      intro:
        "Magpadala ng mensahe at sasagutin namin kayo, o tumawag sa oras ng pasilidad.",
    },
  },

  // --------------------------------------------------------------- About ---
  about: {
    meta: {
      title: "Tungkol sa Golden Days",
      description:
        "Naglingkod na ang Golden Days Adult Day Health Care sa mga pamilya sa West Sacramento mula pa noong 2003, na may parehong may-ari mula noong 2007.",
    },
    heading: "Tungkol sa Golden Days",
    lead: "Bahagi na ng West Sacramento ang Golden Days Adult Day Health Care mula pa noong 2003. Ang parehong mga may-ari ang namamahala sa center mula noong 2007.",
    photo: {
      kind: "interior" as const,
      label: "Staff ng Golden Days",
      alt: "Ang staff ng Golden Days, nakahanay sa dalawang hilera sa harap ng namumulaklak na pink na oleander.",
      src: "/images/staff-team.jpg",
      width: 1600,
      height: 1232,
    },
    story: {
      heading: "Ang aming kuwento",
      paragraphs: [
        "Nagbukas ang Golden Days sa West Sacramento noong 2003 bilang isang lugar kung saan maaaring magpalipas ng araw ang mga nasa hustong gulang na may malapit na pangangalaga. Ang parehong mga may-ari ang namamahala sa center mula noong 2007.",
        "Sa paglipas ng mga taon, nakilala namin ang maraming pamilya sa aming lugar. May mga taong pumupunta sa amin ng ilang araw sa isang linggo sa loob ng maraming taon, at ang kanilang mga pamilya ay nagiging bahagi rin ng center.",
        "Mga 120 katao ang gumugugol ng araw sa amin, at naglalaan pa rin ng oras ang mga staff para kilalanin ang mga pangalan, gawain, at kung ano ang nagpapagaan ng pakiramdam ng bawat tao.",
      ],
      photo: {
        kind: "interior" as const,
        label: "Staff ng Golden Days",
        alt: "Walong miyembro ng staff ng Golden Days na magkakasamang nakatayo sa labas sa isang maaraw na araw.",
        src: "/images/staff-outdoors.jpg",
        width: 1600,
        height: 1129,
      },
    },
    values: {
      heading: "Ang mahalaga sa amin",
      items: [
        {
          title: "Paggalang muna",
          text: "Lahat ng pumupunta rito ay nasa hustong gulang, at ganoon namin sila itinuturing.",
        },
        {
          title: "Tuwirang sagot",
          text: "Ipinapaliwanag namin ang gastos, papeles, at iskedyul sa simpleng salita.",
        },
        {
          title: "Pare-parehong gawain",
          text: "Ang pamilyar na mga mukha at maayos na takbo ng araw ay nakatutulong para makapag-adjust ang mga tao.",
        },
        {
          title: "Laging may alam ang pamilya",
          text: "Kapag may nagbago, tatawagan namin kayo. Kung may tanong kayo, tawagan kami sa oras ng center.",
        },
      ],
    },
    team: {
      heading: "Ang aming team",
      paragraphs: [
        "Kasama sa aming mga staff ang mga nurse, mga therapy staff, isang social worker, mga activity leader, mga driver, at mga staff sa kusina.",
        "Marami sa kanila ang ilang taon nang nagtatrabaho sa Golden Days at nagsasalita ng higit sa isang wika.",
      ],
    },
    center: {
      heading: "Ang center",
      paragraphs: [
        "Ang gusali ay may activity room, dining room, tahimik na mga silid pahingahan, therapy area, at mga accessible na banyo.",
        "May paradahan sa harap, at ang pasukan ay nasa antas ng lupa, walang hagdan.",
      ],
      photo: {
        kind: "interior" as const,
        label: "Placeholder ng larawan - dining room",
        alt: "Ang dining room ng Golden Days, na may mga bilog na mesang nakahanda para sa tanghalian at sariwang bulaklak sa mga mesa.",
        src: "/images/dining-room.jpg",
        width: 1200,
        height: 900,
      },
    },
    licensing: {
      heading: "May lisensya sa California",
      text: "May lisensya ang Golden Days mula sa California Department of Public Health bilang Adult Day Health Center, at may business license mula sa City of West Sacramento.",
      items: [
        "Lisensya ng estado: California Department of Public Health, Adult Day Health Center, numero ng lisensya 070000633",
        "Business license ng City of West Sacramento, numero 12046",
      ],
    },
    cta: {
      heading: "Pumunta at tingnan ninyo mismo",
      text: "Mga kalahating oras lang ang pagbisita. Tawagan kami at hahanap tayo ng oras.",
    },
  },

  // ------------------------------------------------------------ Services ---
  services: {
    meta: {
      title: "Mga Serbisyo: nars, therapy at pagkain",
      description:
        "Pangangalaga ng nurse, rehabilitasyon, nutrisyon, social work, libangan, at transportasyon sa Golden Days sa West Sacramento.",
    },
    heading: "Mga Serbisyo",
    lead: "Ang isang araw sa Golden Days ay binuo sa anim na uri ng suporta. Pinipili ng mga pamilya ang mga araw na akma sa kanila.",
    items: [
      {
        icon: "nursing" as const,
        title: "Pangangalaga ng Nurse",
        summary: "Itinataguyod ng aming nursing team ang kalusugan, kaligtasan, at kalayaan. Sinusuri ng mga nurse ang vital signs, blood pressure, at blood glucose (para sa mga kalahok na may diabetes), binabantayan ang mga kondisyong pangkalusugan, at nagbibigay ng edukasyon sa kalusugan.",
      },
      {
        icon: "rehabilitation" as const,
        title: "Rehabilitasyon",
        summary: "Pang-araw-araw na group exercise therapy upang mapabuti ang mobility, lakas, balanse, at tibay. Nagbibigay ng indibidwal na gabay ang mga lisensyadong therapist, at kasama nang walang dagdag na bayad ang massage at paraffin wax treatment para sa mga angkop na kalahok.",
      },
      {
        icon: "nutrition" as const,
        title: "Nutrisyon",
        summary: "Almusal, tanghalian, at meryenda sa bawat araw ng programa, na inihahanda ng aming kusinero mula sa nag-iibang menu na sumusunod sa mga patakaran sa nutrisyon ng estado at pederal. Regular naming tinitingnan ang kasaysayan ng kalusugan, timbang, at pagkain at pag-inom ng bawat tao, at nag-aalok kami ng one-on-one na nutrition counseling para sa mga kalahok at kanilang pamilya. Ipaalam po sa amin kung may allergy sa pagkain, at isasaalang-alang ito ng aming kusinero.",
      },
      {
        icon: "socialWork" as const,
        title: "Social Work",
        summary: "Ang mga social worker ay pangunahing staff na may responsibilidad sa psychosocial assessment, pagpaplano ng pangangalaga, adbokasiya, at pag-uugnay ng mga mapagkukunan ng komunidad upang suportahan ang kalusugan, kaligtasan, at kapakanan ng mga kalahok.",
      },
      {
        icon: "recreation" as const,
        title: "Libangan",
        summary: "Araw-araw na musika, laro, at crafts na maaaring salihan o laktawan, pati ang mga holiday at kaarawan. Pamamasyal hanggang tatlong beses sa isang linggo, walang dagdag na bayad, at maaaring sumama ang may kahirapan sa paggalaw.",
      },
      {
        icon: "transportation" as const,
        title: "Transportasyon",
        summary: "Sakay papunta at pabalik sa center sa mga araw ng programa, kasama ang mga kalahok na gumagamit ng wheelchair o walker.",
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
    glanceHeading: "Mga serbisyo sa isang tingin",
    glanceIntro: "Layunin naming panatilihin ang inyong kalusugan sa pinakamataas na antas na posible. Ang aming team ng mga health care professional ay nag-aalok ng mga serbisyo tulad ng:",
    glanceItems: [
      "Evaluation at assessment",
      "Nutritional counseling",
      "Nursing at personal na pangangalaga",
      "Pagsubaybay sa kalagayan ng kalusugan",
      "Tulong sa pag-inom ng gamot",
      "Physical therapy",
      "Group exercise at walking group",
      "Speech therapy",
      "Occupational therapy",
      "Pagpapayo sa social worker",
      "Psychological assessment",
      "Mainit na almusal at tanghalian",
      "Pamamasyal",
      "Pagdiriwang ng mga holiday",
      "Table game at mga klase",
      "Transportasyon papunta at pabalik sa center",
    ],
    dayHeading: "Ano ang itsura ng isang araw",
    daySchedule: [
      { time: "8:30 n.u.", text: "Pagsalubong" },
      { time: "9:00 n.u.", text: "Ehersisyo sa Rehabilitasyon" },
      { time: "9:30 n.u.", text: "Almusal / Balita sa TV" },
      { time: "10:00 n.u.", text: "Edukasyon sa Kalusugan / Individual na Physical Therapy" },
      { time: "10:30 n.u.", text: "Ehersisyo sa Rehabilitasyon / Walking Club / Field Trip" },
      { time: "11:00 n.u.", text: "Mga Ehersisyo sa Rehabilitasyon / Group Therapy" },
      { time: "11:30 n.u.", text: "Ehersisyo sa Rehabilitasyon / Grupo sa Memorya / Larong Aktibidad / Spiritual na Grupo" },
      { time: "12:00 n.h.", text: "Mga Bisita at Tagapagsalita / Individual na Physical Therapy" },
      { time: "12:30 n.h.", text: "Individual na Occupational Therapy" },
      { time: "1:00 n.h.", text: "Tanghalian" },
      { time: "1:30 n.h.", text: "Pelikula / Talakayan" },
    ],
    rotatingHeading: "Mga umiikot na aktibidad",
    rotatingIntro: "Umiikot ang mga aktibidad sa buong linggo. Ilang beses sa isang linggo ang bingo, at namamasyal kami sa mga lokal na tindahan, palengke, at parke.",
    rotatingActivities: [
      "Klase sa Ingles",
      "Bingo",
      "Pamamasyal sa mga tindahan, palengke, at parke",
      "Pagdiriwang ng kaarawan",
    ],
  },

  // ------------------------------------------------------ Transportation ---
  transportation: {
    meta: {
      title: "Sundo at hatid mula sa bahay",
      description:
        "Sakay papunta sa Golden Days sa West Sacramento, kasama ang mga sasakyang accessible sa wheelchair.",
    },
    heading: "Transportasyon",
    lead: "Hindi dapat maging mahirap ang pagpunta sa center. Nag-aalok ang Golden Days ng sakay papunta at pauwi mula sa programa para sa mga nangangailangan nito.",
    photo: {
      kind: "bus" as const,
      label: "Placeholder ng larawan - loob ng bus ng Golden Days",
      alt: "Loob ng bus ng Golden Days: mga hanay ng asul na upuan sa magkabilang gilid ng malapad na pasilyo, na may mga simbolo ng wheelchair accessibility sa dingding.",
      src: "/images/bus-inside.jpg",
      width: 1600,
      height: 900,
    },
    sections: [
      {
        heading: "Service area",
        paragraphs: [
          "Nagbibigay kami ng sakay sa West Sacramento at sa mga kalapit na lugar.",
          "Maaari pa ring magawa ang ilang address sa labas ng lugar na iyon depende sa araw at sa ruta. Kung wala sa listahan ang inyong lugar, tawagan kami at ibigay ang inyong address, at titingnan namin.",
        ],
        list: {
          label: "Mga lugar na karaniwan naming pinaglilingkuran:",
          items: [
            "West Sacramento",
            "Bryte at Broderick",
            "Southport",
            "Mga bahagi ng Sacramento malapit sa ilog",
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
        heading: "Sundo at hatid",
        paragraphs: [
          "Sa bahay, tinutulungan ng caregiver ang kalahok na sumakay sa bus, at sa center, tinutulungan sila ng aming mga driver na bumaba.",
        ],
      },
      {
        heading: "Access para sa wheelchair at may kahirapan sa paggalaw",
        paragraphs: [
          "Maaaring isakay sa aming mga sasakyan ang mga kalahok na gumagamit ng wheelchair, walker, o tungkod.",
        ],
      },
    ],
    rideArea: en.transportation.rideArea,
    secondPhoto: {
      kind: "bus" as const,
      label: "Placeholder ng larawan - wheelchair lift sa bus ng Golden Days",
      alt: "Ang wheelchair lift sa likod ng bus ng Golden Days, na nakataas ang platform sa loob ng nakabukas na pinto sa likod.",
      src: "/images/wheelchair-lift.jpg",
      width: 1600,
      height: 900,
    },
    cta: {
      heading: "May tanong tungkol sa sundo?",
      text: "Tawagan ang opisina at hingin ang iskedyul ng transportasyon.",
    },
  },

  // Medi-Cal page: not translated; this language is switched off.
  coverage: en.coverage,

  // ---------------------------------------------------------- Enrollment ---
  enrollment: {
    meta: {
      title: "Paano magpatala (Medi-Cal / CBAS)",
      description:
        "Sino ang kwalipikado sa Golden Days, sino ang nagbabayad, ano ang dadalhin, at ang mga hakbang sa pagpapatala sa West Sacramento.",
    },
    heading: "Pagpapatala",
    lead: "Ang pagpapatala ay ilang pag-uusap lang, hindi bundok ng papeles. Ganito ang proseso.",
    qualifies: {
      heading: "Sino ang kwalipikado",
      purpose: "Narito kami upang tumulong na mapabuti ang kalusugan ng mga kalahok, pisikal man o mental. Hindi kami nagbibigay ng one-on-one na pangangalaga.",
      intro: "Karaniwang angkop ang Golden Days para sa adult na 18 taong gulang pataas na:",
      items: [
        "May kondisyong medikal na nangangailangan ng paggamot o rehabilitasyon na inireseta ng doktor",
        "May pisikal o mental na kapansanan ngunit hindi nangangailangan ng patuloy na pangangalaga",
        "Nasa panganib na mangailangan ng mas maraming pangangalaga",
        "Kayang makilahok sa group day program",
      ],
      note: "Magagawa lamang ang assessment kung aprubado ito ng doktor. Tawagan kami at sasabihin namin kung ano ang susunod na hakbang.",
    },
    pays: {
      heading: "Sino ang nagbabayad",
      intro: "Karaniwang nagbabayad ang mga pamilya sa isa sa mga paraang ito:",
      linkLabel: "See which Medi-Cal plans we accept",
      linkHref: "/medi-cal",
      value: "Karaniwang mas mura ang adult day health care kaysa sa pagpapaospital sa susunod, kaya makakatulong ang maagang pag-enroll.",
      items: [
        {
          title: "Medi-Cal",
          text: "Tumatanggap kami ng Medi-Cal sa mga health plan na ito: Partnership HealthPlan, Anthem Blue Cross, Health Net, Molina, Kaiser. Tawagan kami at susuriin namin ang inyong plan.",
        },
        {
          title: "Private pay",
          text: "Maaari ring direktang magbayad ang mga pamilya.",
        },
      ],
      note: "Hindi sakop ng Medicare ang programang ito. Walang nasa pahinang ito ang pangako ng saklaw o presyo. Tawagan kami para sa kasalukuyang impormasyon tungkol sa inyong sitwasyon.",
    },
    bring: {
      heading: "Ano ang dadalhin",
      intro: "Dalhin ang mayroon kayo. Tutulungan namin kayo sa iba pa.",
      items: [
        "Photo ID",
        "Medi-Cal card",
      ],
    },
    steps: {
      heading: "Ang mga hakbang",
      items: [
        {
          title: "Tumawag o magpadala ng mensahe",
          text: "Ikuwento sa amin ang inyong mahal sa buhay, ang mga araw na inaasahan ninyo, at anumang alalahanin. Mga sampung minuto ang tawag na ito.",
        },
        {
          title: "Libutin ang center",
          text: "Bumisita sa oras ng programa, mas mabuti bago mag-1:30 n.h., para makita ninyo ang karaniwang araw. Isama ang inyong mahal sa buhay kung komportable siya.",
        },
        {
          title: "Kumpletuhin ang assessment",
          text: "Sinusuri ng aming team ang kalusugan at pang-araw-araw na pangangailangan upang malaman kung angkop ang programa. Magagawa lamang ang assessment kung aprubado ito ng doktor.",
        },
        {
          title: "Simulan ang pagdalo",
          text: "Pinagkakasunduan natin ang mga araw, inaayos ang sakay, at malugod naming tinatanggap ang inyong mahal sa buhay.",
        },
      ],
    },
    faq: {
      heading: "Mga karaniwang tanong",
      items: [
        {
          question: "Ilang araw sa isang linggo maaaring pumunta ang aking mahal sa buhay?",
          answer: "Mula isang araw hanggang limang araw sa isang linggo ang iskedyul. Itatakda namin ito kasama kayo.",
        },
        {
          question: "Gaano katagal ang pagpapatala?",
          answer: "Depende ito sa papeles at coverage. Bibigyan namin kayo ng makatotohanang timeline sa unang tawag.",
        },
        {
          question: "Maaari ba naming subukan muna?",
          answer: "Magsimula sa isang tour. Itanong sa amin ang tungkol sa trial day kapag bumisita kayo.",
        },
        {
          question: "Paano kung ayaw pumunta ng aking mahal sa buhay?",
          answer: "Karaniwan iyan. Madalas nakatutulong ang isang tour at maikling unang linggo. Ilang beses na naming ginawa ito.",
        },
      ],
    },
    qualifyPrompt: {
      heading: "Hindi sigurado kung angkop ito?",
      text: "Sagutin ang apat na maikling tanong at sasabihin namin ang susunod na hakbang. Mga isang minuto lang ito.",
    },
    cta: {
      heading: "Handa na bang magsimula?",
      text: "Tawagan kami o mag-iskedyul ng tour. Walang bayad ang magtanong.",
    },
  },

  // ------------------------------------------------- Do I qualify? check ---
  // Five questions, one per screen. Nothing here is stored or sent anywhere;
  // the answers only live in the browser while the page is open.
  referrals: en.referrals,

  qualify: {
    meta: {
      title: "Kwalipikado ba Ako?",
      description:
        "Sagutin ang apat na maikling tanong upang malaman kung maaaring angkop ang Golden Days sa West Sacramento.",
    },
    intro: {
      heading: "Alamin kung angkop ang Golden Days para sa inyo o sa inyong mahal sa buhay.",
      reassurance:
        "Mga isang minuto lang ito. Hindi ito aplikasyon at hindi pinal na desisyon. Hindi namin hinihingi ang inyong pangalan o anumang impormasyon tungkol sa kalusugan, at nananatili sa pahinang ito ang inyong mga sagot. Hindi namin ito kinokolekta o iniimbak.",
      startLabel: "Simulan ang mga tanong",
    },
    progressLabel: "Tanong {current} ng {total}",
    progressBarLabel: "Gaano na kayo kalayo",
    backLabel: "Bumalik",
    helpLabel: "Ano ang ibig sabihin nito?",
    answers: {
      yes: "Oo",
      no: "Hindi",
      notSure: "Hindi sigurado",
    },
    answerGroupLabel: "Pumili ng isang sagot",
    questions: [
      {
        text: "18 taong gulang o mas matanda na ba ang tao?",
        help: "Ang Golden Days ay programa para sa mga nasa hustong gulang. Kung nagtatanong kayo para sa magulang o asawa, sagutin para sa taong iyon.",
      },
      {
        text: "Nakatira ba sila sa West Sacramento o sa kalapit na lugar na aming pinaglilingkuran?",
        help: "Pinaglilingkuran namin ang West Sacramento at mga kalapit na lugar, kabilang ang Sacramento, Natomas, Elk Grove, Carmichael, Rancho Cordova, at Antelope. Kung hindi kayo sigurado, piliin ang Hindi sigurado at titingnan namin.",
      },
      {
        text: "Makakasali ba siya sa mga group activity sa araw nang hindi nangangailangan ng one-on-one na tulong?",
        help: "Kasama sa mga group activity ang musika, laro, at sama-samang pagkain. Hindi kami nagbibigay ng one-on-one na pangangalaga. Iba-iba ang paraan ng pagsali ng bawat tao, at may ilan ding nangangailangan ng medikal na atensyon sa araw. Kung hindi kayo sigurado na kaya niya sa grupo, piliin ang «Hindi sigurado».",
      },
      {
        text: "May Medi-Cal ba siya?",
        help: "Tumatanggap kami ng Medi-Cal. Maaari ring magbayad nang direkta, kaya kung wala siyang Medi-Cal, piliin ang «Hindi» at tawagan kami para pag-usapan. Kung hindi kayo sigurado, piliin ang «Hindi sigurado».",
      },
    ],
    results: {
      announcement: "Narito ang inyong mga resulta.",
      goodFit: {
        heading: "Magandang balita. Angkop kayo sa Golden Days.",
        text: "Tawagan kami o mag-iskedyul ng tour, at tutulungan namin kayo sa susunod na mga hakbang.",
      },
      notFit: {
        heading: "Maaaring hindi angkop ang Golden Days.",
        text: "Salamat sa pagsuri. Kung nais ninyong pag-usapan ito, mangyaring tawagan kami at malugod kaming tutulong.",
      },
      unsure: {
        heading: "Hindi pa kami sigurado, at ayos lang iyon.",
        text: "Maraming pamilya ang hindi sigurado sa simula. Tawagan kami at sabay nating pag-aaralan ang inyong sitwasyon. Maaaring magbago ang ilang sagot kung may tamang papeles o coverage. Kung Oo ang bawat sagot, angkop kayo.",
      },
      enrollmentLinkLabel: "Basahin kung paano ang pagpapatala",
      startOverLabel: "Magsimulang muli",
    },
  },

  // ------------------------------------------------------------- Contact ---
  contactPage: {
    meta: {
      title: "Makipag-ugnayan",
      description:
        "Tawagan ang Golden Days Adult Day Health Care sa West Sacramento, magpadala ng mensahe, o mag-iskedyul ng tour.",
    },
    heading: "Makipag-ugnayan sa amin",
    lead: "Tawagan kami sa oras ng pasilidad, o magpadala ng mensahe at sasagutin namin kayo.",
    detailsHeading: "Bumisita o tumawag",
    directionsHeading: "Hanapin kami",
    directionsText:
      "Ang pasukan ay nasa antas ng lupa at ang paradahan ay nasa harap ng gusali.",
    photo: {
      kind: "building" as const,
      label: "Placeholder ng larawan - pasukan ng gusali",
      alt: "Ang pasukan ng Golden Days sa 1215 Merkley Ave, na may karatula sa itaas ng pinto at patag na daanan sa harap.",
      src: "/images/entrance-straight.jpg",
      width: 1200,
      height: 900,
    },
    tourHeading: "Mag-iskedyul ng tour",
    tourText:
      "Ginaganap ang mga tour sa oras ng programa, mas mabuti bago mag-1:30 n.h., para makita ninyo ang karaniwang araw. Tawagan kami o gamitin ang form at sabihing gusto ninyong mag-tour.",
  },

  form: {
    heading: "Magpadala ng mensahe sa amin",
    responseTime: "Tatawagan kayo ng isang miyembro ng aming team sa loob ng isang araw ng trabaho.",
    callAlternativeLead: "Mas gusto bang makipag-usap?",
    callAlternativeLinkPrefix: "Tawagan kami sa",
    medicalNote: "Mangyaring huwag maglagay ng medikal na impormasyon sa form na ito.",
    fields: {
      name: { label: "Ang inyong pangalan", placeholder: "Pangalan at apelyido" },
      phone: { label: "Numero ng telepono", placeholder: "(916) 555-0123" },
      email: { label: "Email (opsyonal)", placeholder: "you@example.com" },
      message: {
        label: "Paano kami makatutulong? (opsyonal)",
        placeholder: "Ikuwento sa amin kung para kanino ang pangangalaga.",
      },
      language: { label: "Language to call you in", default: "English", options: ["English", "Русский", "中文"] },
      honeypot: { label: "Iwanang blangko ang field na ito" },
    },
    required: "Kailangan",
    submit: "Ipadala ang mensahe",
    submitting: "Ipinapadala...",
    successHeading: "Salamat. Naipadala na ang inyong mensahe.",
    successText:
      "Sasagutin namin kayo sa oras ng pasilidad. Kung kailangan ninyo ng mas mabilis na sagot, mangyaring tawagan kami.",
    successAgain: "Magpadala ng isa pang mensahe",
    errorHeading: "Hindi naipadala ang inyong mensahe.",
    errorText: "Pakisubukang muli, o tawagan na lang kami.",
    notConfiguredHeading: "Hindi pa nakakonekta ang message form.",
    notConfiguredText:
      "Walang nakatakdang address ng form ang site na ito, kaya walang naipadala. Itakda ang NEXT_PUBLIC_FORM_ENDPOINT sa isang Formspree address para paganahin ang form. Sa ngayon, mangyaring tawagan kami.",
    validation: {
      name: "Pakilagay ang inyong pangalan.",
      phone: "Pakilagay ang numero ng telepono na maaari naming tawagan.",
    },
  },

  // ------------------------------------------------------------- Privacy ---
  privacy: {
    meta: {
      title: "Privacy",
      description:
        "Ang ginagawa at hindi ginagawa ng website ng Golden Days sa inyong impormasyon.",
    },
    heading: "Privacy",
    lead: "Ipinapaliwanag ng pahinang ito sa simpleng salita kung ano ang ginagawa ng website na ito sa inyong impormasyon.",
    updated: "Huling na-update: Oktubre 2026",
    sections: [
      {
        heading: "Kung magpapadala kayo ng mensahe",
        paragraphs: [
          "Hinihingi ng contact form ang inyong pangalan at numero ng telepono. Opsyonal ang inyong email address at mensahe. Ginagamit lang namin ang ipinapadala ninyo para sagutin kayo. Hindi namin ito ibinebenta.",
          "Ang mga mensahe ay inihahatid sa email ng aming center ng Formspree, isang serbisyong humahawak ng mga form sa website.",
          "Mangyaring huwag maglagay ng impormasyong pangkalusugan o medikal sa form. Tawagan na lang kami.",
        ],
      },
      {
        heading: "Ang mga tanong na “Kwalipikado ba Ako?”",
        paragraphs: [
          "Nananatili sa inyong browser ang inyong mga sagot habang bukas ang pahina. Hindi namin ito kinokolekta, ipinapadala, o sine-save.",
        ],
      },
      {
        heading: "Bilang ng bumibisita",
        paragraphs: [
          "Gumagamit kami ng Vercel Analytics para bilangin ang mga bisita. Itinatala nito kung aling mga pahina ang tiningnan, ang bansa, ang uri ng device at browser, at kung aling website ang nagdala sa bisita. Hindi ito gumagamit ng cookies, hindi nagpapakita ng ads, at hindi kayo sinusundan sa ibang website.",
        ],
      },
      {
        heading: "Mga mapa at cookies",
        paragraphs: [
          "Ang home page at ang contact page ay may Google Map. Kapag nag-load ang mapa, maaaring matanggap ng Google ang inyong IP address at maaaring maglagay ng cookies, ayon sa sariling privacy policy ng Google. Walang ibang cookies na inilalagay ang website na ito mismo.",
        ],
      },
      {
        heading: "Hindi namin ibinebenta ang inyong impormasyon",
        paragraphs: [
          "Hindi namin ibinebenta ang inyong impormasyon o ibinabahagi para sa advertising.",
        ],
      },
      {
        heading: "Mga tanong o kahilingan",
        paragraphs: [
          "Para hilingin sa amin na burahin ang mensaheng ipinadala ninyo, o kung may tanong kayo tungkol sa pahinang ito, tawagan kami o magpadala ng email. Nasa ibaba ng bawat pahina ang aming numero ng telepono at email.",
          "Kung may babaguhin sa ginagawa ng website na ito sa impormasyon, ia-update namin ang pahinang ito.",
        ],
      },
    ],
  },

  language: {
    label: "Wika",
  },

  a11y: {
    stepLabel: "Hakbang {number}: ",
  },

  notFound: {
    metaTitle: "Hindi nahanap ang pahina",
    heading: "Hindi namin mahanap ang pahinang iyon",
    text: "Maaaring nailipat ang pahina. Subukan ang menu sa itaas ng screen, o tawagan kami at tutulungan namin kayo.",
    homeLabel: "Pumunta sa home page",
  },

  photoPlaceholderNote: "Placeholder na larawan. Palitan ng tunay na litrato bago ang paglulunsad.",
};
