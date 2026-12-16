/**
 * All English text for the website lives in this one file.
 *
 * To change wording on the site, edit the strings here. You do not need to
 * touch the page files.
 *
 * Draft copy rule: every fact that was invented for this draft ends with the
 * placeholder marker (see `scripts/check-placeholders.mjs`) so it is obvious on
 * the page. Run `npm run check-placeholders` to list everything that still needs
 * real information.
 *
 * Other languages live next to this file (`ru.ts`, ...). Each one has the same
 * shape as this file, so TypeScript tells you if a string is missing. To add a
 * language, see "Adding a language" in the README.
 */

export const phone = {
  display: "(916) 371-6011",
  href: "tel:+19163716011",
};

/** The center's fax number (from the owners' business card, 11/06). Shown on the For referring providers page. */
export const fax = {
  display: "(916) 371-6061",
  href: "tel:+19163716061",
};

export const en = {
  site: {
    name: "Golden Days Adult Day Health Care",
    shortName: "Golden Days",
    logoAlt: "Golden Days Adult Day Health Care",
    skipToContent: "Skip to main content",
  },

  contact: {
    phoneDisplay: phone.display,
    phoneHref: phone.href,
    phoneLabel: "Phone",
    email: "info@goldendaysadhc.net",
    emailHref: "mailto:info@goldendaysadhc.net",
    emailLabel: "Email",
    addressLabel: "Address",
    addressLines: ["1215 Merkley Ave", "West Sacramento, CA 95691"],
    addressOneLine: "1215 Merkley Ave, West Sacramento, CA 95691",
    hoursLabel: "Hours",
    hours: "Facility hours: Monday to Friday, 8:00 AM to 4:00 PM",
    enrollHours: "Enrollment and tours: please call 8:00 AM to 4:00 PM",
    programHours: "Program hours for participants: Monday to Friday, 8:30 AM to 2:00 PM",
    hoursNote: "Closed Saturday and Sunday. Also closed on Thanksgiving, Christmas Day, New Year's Day, and the Fourth of July.",
    mapTitle: "Map showing the Golden Days Adult Day Health Care location",
    directionsLinkLabel: "Get directions",
    languagesLabel: "Languages",
    languagesLine: "We speak English and Russian, and a Chinese interpreter is available.",
  },

  nav: {
    menuLabel: "Menu",
    closeLabel: "Close",
    ariaLabel: "Main navigation",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/services", label: "Services" },
      { href: "/transportation", label: "Transportation" },
      { href: "/qualify", label: "Do I qualify?" },
      { href: "/enrollment", label: "Enrollment" },
      { href: "/contact", label: "Contact" },
    ],
  },

  buttons: {
    call: "Call us",
    callWithNumber: `Call ${phone.display}`,
    scheduleTour: "Schedule a tour",
    doIQualify: "Do I qualify?",
    learnMore: "Learn more",
  },

  footer: {
    aboutHeading: "Golden Days Adult Day Health Care",
    aboutText:
      "An adult day health care center in West Sacramento, California. Serving local families since 2003.",
    contactHeading: "Contact us",
    hoursHeading: "Hours",
    copyright: "Golden Days Adult Day Health Care. All rights reserved.",
    privacyLabel: "Privacy",
  },

  // ---------------------------------------------------------------- Home ---
  home: {
    meta: {
      title: "Adult Day Health Care (ADHC) in West Sacramento and Sacramento",
      description:
        "Golden Days is an adult day health care center (ADHC, also called CBAS) in West Sacramento that also serves Sacramento. Nursing, therapy, meals and rides. Medi-Cal health plans accepted. Russian-speaking staff. Call us or schedule a tour.",
    },
    hero: {
      heading: "Adult Day Health Care (ADHC / CBAS) in West Sacramento",
      intro:
        "Golden Days is a licensed adult day health care center serving West Sacramento and Sacramento: nursing, therapy, meals and rides for adults, and support for the families who care for them.",
      photo: {
        kind: "building" as const,
        label: "Photo placeholder - building exterior",
        alt: "The front of the Golden Days Adult Day Health Care Center, with its sunburst sign above the entrance and a Welcome to Golden Days sign in the window.",
        src: "/images/hero-straight.jpg",
        width: 1600,
        height: 900,
      },
    },
    whoWeServe: {
      heading: "Who we serve",
      paragraphs: [
        "Adults ages 18 and older who want to improve or maintain their medical, cognitive, and mental health conditions to enhance overall well-being and quality of life.",
      ],
    },
    services: {
      heading: "What we offer",
      intro: "A day at Golden Days can include any of the following.",
      linkLabel: "See all services",
      linkHref: "/services",
      tiles: [
        {
          icon: "nursing" as const,
          title: "Nursing Care",
          text: "Our nursing staff checks in on health needs during the day.",
        },
        {
          icon: "rehabilitation" as const,
          title: "Rehabilitation",
          text: "Therapy sessions to help with strength, balance, and daily movement.",
        },
        {
          icon: "nutrition" as const,
          title: "Nutrition",
          text: "Breakfast and lunch each day, made by our cook.",
        },
        {
          icon: "socialWork" as const,
          title: "Social Work",
          text: "Assessments, care planning, advocacy, and community resources.",
        },
        {
          icon: "recreation" as const,
          title: "Recreation",
          text: "Music, games, crafts, field trips, and time with other people.",
        },
        {
          icon: "transportation" as const,
          title: "Transportation",
          text: "Rides to and from the center on program days.",
        },
      ],
    },
    transportation: {
      heading: "Getting here is part of the care",
      paragraphs: [
        "Golden Days offers rides to and from the center for people who attend the program, including participants who use a wheelchair or a walker.",
        "We work out a pickup window with your family, and we call if a schedule needs to change.",
      ],
      linkLabel: "Read about transportation",
      linkHref: "/transportation",
      photo: {
        kind: "bus" as const,
        label: "Photo placeholder - Golden Days bus",
        alt: "A white Golden Days bus parked outside the center, with its passenger door open.",
        src: "/images/bus.jpg",
        width: 1200,
        height: 900,
      },
    },
    enrollment: {
      heading: "How enrollment works",
      intro: "Four steps, and we help with each one.",
      steps: [
        {
          title: "Call or send a message",
          text: "Tell us a little about your loved one and what the days look like now.",
        },
        {
          title: "Visit the center",
          text: "Come see the facility, meet the staff, and ask anything you want.",
        },
        {
          title: "Complete an assessment",
          text: "Our team reviews health and daily needs to see whether the program fits. An assessment can only be done with a doctor's approval.",
        },
        {
          title: "Start attending",
          text: "We agree on days, arrange rides, and welcome your loved one in.",
        },
      ],
      linkLabel: "See the full enrollment guide",
      linkHref: "/enrollment",
    },
    cost: {
      heading: "What about cost?",
      text: "We accept Medi-Cal through Partnership HealthPlan (Yolo County) and Anthem Blue Cross, Health Net, Molina and Kaiser (Sacramento County). Private pay is also an option. Call us and we will explain what applies to your family.",
      linkLabel: "How Medi-Cal coverage works",
      linkHref: "/medi-cal",
    },
    trustStrip: ["Serving West Sacramento since 2003", "State license 070000633", "Russian-speaking staff", "Door-to-door rides"],
    dayLink: { label: "See what a day at Golden Days looks like", href: "/services#day" },
    trust: {
      text: "Serving West Sacramento families since 2003. Family owned since 2007.",
      licenseText: "Licensed by the California Department of Public Health. License number 070000633.",
    },
    contact: {
      heading: "Talk with us",
      intro:
        "Send a message and we will get back to you, or call during facility hours.",
    },
  },

  // --------------------------------------------------------------- About ---
  about: {
    meta: {
      title: "About Golden Days",
      description:
        "Golden Days Adult Day Health Care has served West Sacramento families since 2003, with the same owners since 2007.",
    },
    heading: "About Golden Days",
    lead: "Golden Days Adult Day Health Care has been part of West Sacramento since 2003. The same owners have run the center since 2007.",
    photo: {
      kind: "interior" as const,
      label: "Golden Days staff",
      alt: "The Golden Days staff, posed in two rows in front of blooming pink oleanders.",
      src: "/images/staff-team.jpg",
      width: 1600,
      height: 1232,
    },
    story: {
      heading: "Our story",
      paragraphs: [
        "Golden Days opened in West Sacramento in 2003 as a place where adults could spend the day with care close at hand. The same owners have run the center since 2007.",
        "Over those years we have come to know many local families. Some people come to us a few days a week for years, and their families become part of the center too.",
        "Around 120 people spend the day with us, and staff still take the time to learn names, routines, and what makes each person comfortable.",
      ],
      photo: {
        kind: "interior" as const,
        label: "Golden Days staff",
        alt: "Eight Golden Days staff members standing together outside on a sunny day.",
        src: "/images/staff-outdoors.jpg",
        width: 1600,
        height: 1129,
      },
    },
    values: {
      heading: "What matters to us",
      items: [
        {
          title: "Respect first",
          text: "Everyone who comes here is an adult, and we treat them that way.",
        },
        {
          title: "Plain answers",
          text: "We explain costs, paperwork, and schedules in plain language.",
        },
        {
          title: "Steady routines",
          text: "Familiar faces and a predictable day help people settle in.",
        },
        {
          title: "Family in the loop",
          text: "If something changes, we call you. If you have a question, call us during facility hours.",
        },
      ],
    },
    team: {
      heading: "Our team",
      paragraphs: [
        "Our staff includes nurses, therapy staff, a social worker, activity leaders, drivers, and kitchen staff.",
        "Many of them have worked at Golden Days for years and speak more than one language.",
      ],
    },
    center: {
      heading: "The center",
      paragraphs: [
        "The building has an activity room, a dining room, quiet rooms for rest, a therapy area, and accessible restrooms.",
        "Parking is available in front, and the entrance is at ground level with no stairs.",
      ],
      photo: {
        kind: "interior" as const,
        label: "Photo placeholder - dining room",
        alt: "The Golden Days dining room, with round tables set for lunch and fresh flowers on the tables.",
        src: "/images/dining-room.jpg",
        width: 1200,
        height: 900,
      },
    },
    licensing: {
      heading: "Licensed in California",
      text: "Golden Days is licensed by the California Department of Public Health as an Adult Day Health Center, and holds a City of West Sacramento business license.",
      items: [
        "State license: California Department of Public Health, Adult Day Health Center, license number 070000633",
        "City of West Sacramento business license, number 12046",
      ],
    },
    cta: {
      heading: "Come see it for yourself",
      text: "A visit takes about half an hour. Call us and we will find a time.",
    },
  },

  // ------------------------------------------------------------ Services ---
  services: {
    meta: {
      title: "Services: Nursing, Therapy and Meals",
      description:
        "Nursing care, rehabilitation, nutrition, social work, recreation, and transportation at Golden Days in West Sacramento.",
    },
    heading: "Services",
    lead: "A day at Golden Days is built around six kinds of support. Families choose the days that work for them.",
    items: [
      {
        icon: "nursing" as const,
        title: "Nursing Care",
        summary: "Our nursing team promotes health, safety, and independence. Nurses check vital signs, blood pressure, and blood glucose (for diabetic participants), monitor health conditions, and provide health education.",
      },
      {
        icon: "rehabilitation" as const,
        title: "Rehabilitation",
        summary: "Daily group exercise therapy to improve mobility, strength, balance, and endurance. Licensed therapists give individualized guidance, and massage and paraffin wax treatments are included at no extra charge for suitable participants.",
      },
      {
        icon: "nutrition" as const,
        title: "Nutrition",
        summary: "Breakfast, lunch, and snacks every program day, made by our cook from a rotating menu that follows state and federal nutrition guidelines. We regularly check each person's health history, weight, and how well they are eating and drinking, and offer one-on-one nutrition counseling for participants and their families. Let us know about any food allergies, and our cook will keep them in mind.",
      },
      {
        icon: "socialWork" as const,
        title: "Social Work",
        summary: "Social workers are core staff responsible for psychosocial assessments, care planning, advocacy, and coordinating community resources to support participants' health, safety, and well-being.",
      },
      {
        icon: "recreation" as const,
        title: "Recreation",
        summary: "Daily music, games, and crafts you can join or skip, plus holidays and birthdays. Field trips up to three times a week at no extra cost, and people with mobility needs can come along.",
      },
      {
        icon: "transportation" as const,
        title: "Transportation",
        summary: "Rides to and from the center on program days, including for participants who use a wheelchair or a walker.",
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
    glanceHeading: "Services at a glance",
    glanceIntro: "Our goal is to keep your health at the highest possible level. Our team of health care professionals offers services such as:",
    glanceItems: [
      "Evaluation and assessment",
      "Nutritional counseling",
      "Nursing and personal care",
      "Health status monitoring",
      "Assistance with medication",
      "Physical therapy",
      "Group exercise and walking groups",
      "Speech therapy",
      "Occupational therapy",
      "Counseling with a social worker",
      "Psychological assessment",
      "Hot breakfast and lunch",
      "Field trips",
      "Holiday celebrations",
      "Table games and classes",
      "Transportation to and from the center",
    ],
    dayHeading: "What a day looks like",
    daySchedule: [
      { time: "8:30 AM", text: "Greeting" },
      { time: "9:00 AM", text: "Rehabilitation Exercise" },
      { time: "9:30 AM", text: "Breakfast / Current Events on TV" },
      { time: "10:00 AM", text: "Health Education / Individual Physical Therapy" },
      { time: "10:30 AM", text: "Walking Club / Field Trip" },
      { time: "11:00 AM", text: "Group Therapy / Bingo and Table Games" },
      { time: "11:30 AM", text: "Memory Group / Spiritual Group / English Lesson" },
      { time: "12:00 PM", text: "Guests and Speakers / Music / Individual Physical Therapy" },
      { time: "12:30 PM", text: "Crafts / Individual Occupational Therapy" },
      { time: "1:00 PM", text: "Lunch" },
      { time: "1:30 PM", text: "Movie / Discussion; first rides home leave" },
    ],
    rotatingHeading: "Rotating activities",
    rotatingIntro: "Activities rotate through the week. Bingo happens several times a week, and we go on outings to local stores, markets, and parks.",
    rotatingActivities: [
      "English Lesson",
      "Bingo",
      "Outings to stores, markets, and parks",
      "Birthday celebrations",
    ],
    thisMonth: {
      heading: "This month: December 2026",
      intro: "Outings and special days from the board at the center. Daily activities from the schedule above happen every day too.",
      days: [
        { day: "Tue", date: "Dec 1", text: "Bingo" },
        { day: "Wed", date: "Dec 2", text: "English lesson" },
        { day: "Thu", date: "Dec 3", text: "Trip to a Chinese grocery store" },
        { day: "Fri", date: "Dec 4", text: "Bingo" },
        { day: "Mon", date: "Dec 7", text: "Bingo" },
        { day: "Tue", date: "Dec 8", text: "Trip to WinCo" },
        { day: "Wed", date: "Dec 9", text: "English lesson" },
        { day: "Thu", date: "Dec 10", text: "Bingo" },
        { day: "Fri", date: "Dec 11", text: "Trip to a thrift store in West Sacramento" },
        { day: "Mon", date: "Dec 14", text: "Trip to Dollar Tree" },
        { day: "Tue", date: "Dec 15", text: "Bingo" },
        { day: "Wed", date: "Dec 16", text: "English lesson" },
        { day: "Thu", date: "Dec 17", text: "Trip to a Korean grocery store" },
        { day: "Fri", date: "Dec 18", text: "Bingo" },
        { day: "Mon", date: "Dec 21", text: "Bingo" },
        { day: "Tue", date: "Dec 22", text: "Trip to the new Russian store on Watt Ave" },
        { day: "Wed", date: "Dec 23", text: "Christmas celebration" },
        { day: "Thu", date: "Dec 24", text: "Trip to 99 Ranch Market" },
        { day: "Fri", date: "Dec 25", text: "Closed for Christmas" },
        { day: "Mon", date: "Dec 28", text: "Trip to Grocery Outlet" },
        { day: "Tue", date: "Dec 29", text: "Trip to Ross" },
        { day: "Wed", date: "Dec 30", text: "Birthday celebration" },
        { day: "Thu", date: "Dec 31", text: "New Year celebration" },
        { day: "Fri", date: "Jan 1", text: "Closed for New Year's Day" },
      ],
    },
  },

  // ------------------------------------------------------ Transportation ---
  transportation: {
    meta: {
      title: "Door-to-Door Rides",
      description:
        "Rides to Golden Days in West Sacramento, including wheelchair accessible vehicles.",
    },
    heading: "Transportation",
    lead: "Getting to the center should not be the hard part. Golden Days offers rides to and from the program for people who need them.",
    photo: {
      kind: "bus" as const,
      label: "Photo placeholder - inside the Golden Days bus",
      alt: "Inside a Golden Days bus: rows of blue seats on both sides of a wide aisle, with wheelchair accessibility symbols on the wall.",
      src: "/images/bus-inside.jpg",
      width: 1600,
      height: 900,
    },
    sections: [
      {
        heading: "Service area",
        paragraphs: [
          "We provide rides in West Sacramento and nearby neighborhoods.",
          "Some addresses outside that area may still work depending on the day and the route. If your area is not listed, call us with your address and we will check.",
        ],
        list: {
          label: "Areas we usually serve:",
          items: [
            "West Sacramento, including Bryte, Broderick and Southport",
            "Sacramento, including Natomas and South Sacramento",
            "Carmichael",
            "North Highlands and Rio Linda",
          ],
        },
        secondList: {
          label: "Sometimes, depending on the day's route (please call to check):",
          items: ["Antelope", "Rancho Cordova and Mather", "Roseville", "Elk Grove"],
        },
      },
      {
        heading: "Pickup and drop-off",
        paragraphs: [
          "At home, a caregiver helps the participant onto the bus, and at the center our drivers help them off.",
        ],
      },
      {
        heading: "Wheelchair and mobility access",
        paragraphs: [
          "Our vehicles can carry participants who use a wheelchair, a walker, or a cane.",
        ],
      },
    ],
    rideArea: {
      heading: "Do we drive to your area?",
      intro: "Type your ZIP code or city to see if it is on our usual routes. The map shows the ZIP codes we drive to.",
      inputLabel: "Your ZIP code or city",
      button: "Check",
      invalid: "Please enter a 5-digit ZIP code or the name of your city.",
      found: "Yes. We usually drive to {town} ({zip}).",
      foundNext: "Call us to set up rides:",
      maybe: "We sometimes drive to {town} ({zip}). It depends on the day's route, so please call us to check:",
      foundTown: "Yes. We usually drive to {town}.",
      maybeTown: "We sometimes drive to {town}. It depends on the day's route, so please call us to check:",
      notFound: "{zip} is not on our usual routes, but we may still be able to help. Call us with your address and we will check:",
      mapLabel: "Map of the ZIP codes Golden Days usually drives to, around the center in West Sacramento.",
      mapCaption: "Each dot is the middle of a ZIP code, not a home address. Map: OpenStreetMap.",
      centerLabel: "Golden Days",
      legendCenter: "Golden Days (the center)",
      legendOther: "Areas we usually drive to",
      legendMaybe: "Sometimes, call to check",
    },
    secondPhoto: {
      kind: "bus" as const,
      label: "Photo placeholder - wheelchair lift on a Golden Days bus",
      alt: "The wheelchair lift at the back of a Golden Days bus, with the platform raised inside the open rear doors.",
      src: "/images/wheelchair-lift.jpg",
      width: 1600,
      height: 900,
    },
    cta: {
      heading: "Questions about a pickup?",
      text: "Call the office and ask for the transportation schedule.",
    },
  },

  // ------------------------------------------------------------ Medi-Cal ---
  coverage: {
    meta: {
      title: "Does Medi-Cal Cover Adult Day Health Care (CBAS)?",
      description:
        "Yes, through Medi-Cal health plans. Which plans Golden Days accepts in Yolo and Sacramento counties, who qualifies for CBAS, what it costs, and how to start.",
    },
    heading: "Does Medi-Cal cover adult day health care?",
    lead: "Usually, yes. Adult day health care is a Medi-Cal benefit called CBAS (Community-Based Adult Services). It is paid through your Medi-Cal health plan. Here is how it works at Golden Days.",
    sections: [
      {
        heading: "What is adult day health care (ADHC / CBAS)?",
        paragraphs: [
          "Adult day health care is a daytime program for adults who live at home but need nursing care, therapy or supervision during the day. In California, the Medi-Cal version is called CBAS.",
          "At Golden Days, participants come on their approved days, see our nurses and therapists, eat meals that follow their medical diet, take part in activities, and ride our buses to and from home. They sleep in their own bed every night.",
        ],
      },
      {
        heading: "Health plans we accept",
        paragraphs: [
          "Medi-Cal pays for CBAS through a Medi-Cal health plan, not on its own.",
          "Not sure which plan you have? Look at your health plan card, or call us and we will check.",
        ],
        list: {
          label: "Plans we accept:",
          items: [
            "Yolo County (West Sacramento): Partnership HealthPlan",
            "Sacramento County: Anthem Blue Cross, Health Net, Molina Healthcare, Kaiser Permanente",
          ],
        },
      },
      {
        heading: "Who qualifies",
        paragraphs: [
          "CBAS is for adults 18 and older who have Medi-Cal and a health condition that makes it hard to stay safe at home without daytime care. Examples include memory loss, recovery from a stroke, diabetes, heart disease, or needing help with daily activities.",
          "Your health plan decides eligibility after a face-to-face assessment. We help you with the paperwork and the request.",
        ],
      },
      {
        heading: "What does it cost?",
        paragraphs: [
          "When your Medi-Cal health plan approves CBAS, the plan pays for your approved days, including rides to and from the center.",
          "Medicare does not cover adult day health care. If you do not have Medi-Cal, private pay is possible. Call us and we will explain the cost.",
        ],
      },
    ],
    faq: {
      heading: "Common questions",
      items: [
        {
          question: "What does ADHC mean? Is it the same as CBAS?",
          answer: "ADHC stands for adult day health care. In California, the Medi-Cal benefit that pays for it is called CBAS (Community-Based Adult Services). Golden Days is a licensed ADHC center that provides CBAS.",
        },
        {
          question: "What is the difference between adult day care and adult day health care?",
          answer: "Adult day care (sometimes called senior day care) is mostly activities and supervision, and families usually pay for it themselves. Adult day health care adds nurses, therapists and social workers, is licensed by the state, and can be covered by Medi-Cal.",
        },
        {
          question: "Does Medicare pay for adult day care?",
          answer: "No. Medicare does not cover adult day care or adult day health care. Medi-Cal can, through CBAS. If you have both Medicare and Medi-Cal, CBAS can be covered through your Medi-Cal health plan.",
        },
        {
          question: "Do you help people with dementia or memory loss?",
          answer: "Yes. Many of our participants live with memory loss or dementia. Staff supervise them throughout the day, and a memory group is part of the daily schedule. It also gives family caregivers a break (respite) during the day. Call us to talk about your loved one's needs.",
        },
        {
          question: "How is this different from assisted living or a nursing home?",
          answer: "Your loved one keeps living at home. They come to the center during the day and go home in the afternoon.",
        },
        {
          question: "Do you speak Russian or Chinese?",
          answer: "Our staff speak Russian and English. A Chinese interpreter is available.",
        },
      ],
    },
    cta: {
      heading: "Check your coverage",
      text: "Call us with your health plan card nearby. We will tell you what applies to your family.",
    },
  },

  // ---------------------------------------------------------- Enrollment ---
  enrollment: {
    meta: {
      title: "How to Enroll (Medi-Cal / CBAS)",
      description:
        "Who qualifies for Golden Days, who pays, what to bring, and the steps to enroll in West Sacramento.",
    },
    heading: "Enrollment",
    lead: "Enrolling takes a few conversations, not a mountain of paperwork. Here is how it goes.",
    qualifies: {
      heading: "Who qualifies",
      purpose: "We are here to help improve participants' health, both physically and mentally. We do not provide one-on-one care.",
      intro: "Golden Days is generally a fit for an adult, age 18 or older, who:",
      items: [
        "Has a medical condition that needs treatment or rehabilitation prescribed by a physician",
        "Has a physical or mental impairment but does not need constant care",
        "Is at risk of needing more care",
        "Can take part in a group day program",
      ],
      note: "An assessment can only be done with a doctor's approval. Call us and we will tell you what the next step looks like.",
    },
    pays: {
      heading: "Who pays",
      intro: "Families usually pay in one of these ways:",
      linkLabel: "See which Medi-Cal plans we accept",
      linkHref: "/medi-cal",
      value: "Adult day health care usually costs much less than a hospital stay later on, so enrolling early can help.",
      items: [
        {
          title: "Medi-Cal",
          text: "We accept Medi-Cal through these health plans: Partnership HealthPlan, Anthem Blue Cross, Health Net, Molina, Kaiser. Call us and we will check your plan.",
        },
        {
          title: "Private pay",
          text: "Families can also pay directly.",
        },
      ],
      note: "Medicare does not cover this program. Nothing on this page is a promise of coverage or a price. Call us for current information about your situation.",
    },
    bring: {
      heading: "What to bring",
      intro: "Bring what you have. We will help with the rest.",
      items: [
        "Photo identification",
        "Medi-Cal card",
      ],
    },
    steps: {
      heading: "The steps",
      items: [
        {
          title: "Call or send a message",
          text: "Tell us about your loved one, the days you are hoping for, and any concerns. This call takes about ten minutes.",
        },
        {
          title: "Tour the center",
          text: "Visit during program hours, preferably before 1:30 PM, so you can see a normal day. Bring your loved one if that is comfortable.",
        },
        {
          title: "Complete an assessment",
          text: "Our team reviews health and daily needs to see whether the program fits. An assessment can only be done with a doctor's approval.",
        },
        {
          title: "Start attending",
          text: "We agree on days, arrange rides, and welcome your loved one in.",
        },
      ],
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          question: "Do I need a doctor's referral?",
          answer: "Not to call us or take a tour. An assessment can only be done with a doctor's approval, and we will tell you what is needed.",
        },
        {
          question: "How many days a week can my loved one come?",
          answer: "Your health plan approves a number of days a week, from one to five. We choose the days together with you.",
        },
        {
          question: "How long does enrollment take?",
          answer: "It depends on the health plan and your doctor's paperwork. We will give you a realistic timeline on the first call.",
        },
        {
          question: "Can we try it first?",
          answer: "Start with a tour. Ask us about a trial day when you visit.",
        },
        {
          question: "What if my loved one does not want to go?",
          answer: "That is common. A tour and a short first week often help. We have done this many times.",
        },
      ],
    },
    qualifyPrompt: {
      heading: "Not sure if this is a fit?",
      text: "Answer four short questions and we will point you to the next step. It takes about a minute.",
    },
    cta: {
      heading: "Ready to start?",
      text: "Call us or schedule a tour. There is no cost to ask questions.",
    },
  },

  // ------------------------------------------------- Do I qualify? check ---
  // Five questions, one per screen. Nothing here is stored or sent anywhere;
  // the answers only live in the browser while the page is open.
  // ------------------------------------------------------- Referrals ---
  referrals: {
    meta: {
      title: "For Referring Providers: CBAS in West Sacramento",
      description:
        "How doctors, case managers and hospital discharge planners can refer patients to Golden Days, a licensed adult day health care (CBAS) center in West Sacramento, Yolo County.",
    },
    footerLabel: "For referring providers",
    heading: "For referring providers",
    lead: "For doctors, case managers and hospital discharge planners. Golden Days is a licensed adult day health care (CBAS) center in West Sacramento, Yolo County. Here is who we serve and how to refer.",
    printLabel: "Print this page",
    fitHeading: "Who is a good fit",
    provideHeading: "What we provide",
    provideNote: "Breakfast and lunch are made daily. Rides are door to door, and our vehicles carry wheelchairs and walkers.",
    privatePay: "Private pay is also available.",
    referHeading: "How to refer",
    steps: [
      {
        title: "Call us",
        text: "Tell us the person's Medi-Cal health plan and the best family or caregiver contact.",
      },
      {
        title: "We reach out",
        text: "We contact the person or family, answer their questions and set up a tour.",
      },
      {
        title: "Doctor's approval",
        text: "An assessment can only be done with a doctor's approval. We will tell you what is needed.",
      },
      {
        title: "Health plan assessment",
        text: "The Medi-Cal health plan does a face-to-face assessment and decides which days are approved. We help with the paperwork.",
      },
    ],
    privacyNote: "Please do not send patient health information by email. Call us instead.",
    contactHeading: "Contact",
    faxLabel: "Fax",
  },

  qualify: {
    meta: {
      title: "Do I qualify?",
      description:
        "Answer four short questions to see whether Golden Days in West Sacramento may be a good fit.",
    },
    intro: {
      heading: "See if Golden Days may be right for you or your loved one.",
      reassurance:
        "This takes about a minute. It is not an application and not a final decision. We do not ask for your name or any health information, and your answers stay on this page. We do not collect or store them.",
      startLabel: "Start the questions",
    },
    progressLabel: "Question {current} of {total}",
    progressBarLabel: "How far along you are",
    backLabel: "Go back",
    helpLabel: "What does this mean?",
    answers: {
      yes: "Yes",
      no: "No",
      notSure: "Not sure",
    },
    answerGroupLabel: "Choose one answer",
    questions: [
      {
        text: "Is the person 18 or older?",
        help: "Golden Days is a program for adults. If you are asking for a parent or a spouse, answer for that person.",
      },
      {
        text: "Do they live in West Sacramento or a nearby area we serve?",
        help: "We usually serve West Sacramento, Sacramento (including Natomas), Carmichael, North Highlands and Rio Linda. Farther areas such as Elk Grove, Roseville, Rancho Cordova or Antelope depend on the day's route. If you are not sure, choose Not sure and we will check.",
      },
      {
        text: "Can they take part in group activities during the day without needing one-on-one help?",
        help: "Group activities include music, games, and meals together. We do not provide one-on-one care. People take part in their own way, and some also need medical attention during the day. If you are not sure they could manage a group setting, choose Not sure.",
      },
      {
        text: "Do they have Medi-Cal?",
        help: "We accept Medi-Cal. Private pay is also an option, so if they do not have Medi-Cal, choose No and call us to talk it over. If you are not sure, choose Not sure.",
      },
    ],
    results: {
      announcement: "Here are your results.",
      goodFit: {
        heading: "Good news. You are a good fit for Golden Days.",
        text: "Call us or schedule a tour, and we will help with the next steps.",
      },
      notFit: {
        heading: "Golden Days may not be the right fit.",
        text: "Thank you for checking. If you would like to talk it over, please call us and we will be glad to help.",
      },
      unsure: {
        heading: "We are not sure yet, and that is okay.",
        text: "Many families are unsure at the start. Call us and we will go through your situation together. Some answers can change with the right paperwork or coverage. If every answer is yes, you are a good fit.",
      },
      enrollmentLinkLabel: "Read how enrollment works",
      startOverLabel: "Start over",
    },
  },

  // ------------------------------------------------------------- Contact ---
  contactPage: {
    meta: {
      title: "Contact",
      description:
        "Call Golden Days Adult Day Health Care in West Sacramento, send a message, or schedule a tour.",
    },
    heading: "Contact us",
    lead: "Call us during facility hours, or send a message and we will get back to you.",
    detailsHeading: "Visit or call",
    directionsHeading: "Find us",
    directionsText:
      "The entrance is at ground level and parking is in front of the building.",
    photo: {
      kind: "building" as const,
      label: "Photo placeholder - building entrance",
      alt: "The entrance to Golden Days at 1215 Merkley Ave, with the sign above the door and a level walkway in front.",
      src: "/images/entrance-straight.jpg",
      width: 1200,
      height: 900,
    },
    tourHeading: "Schedule a tour",
    tourText:
      "Tours happen during program hours, preferably before 1:30 PM, so you can see a normal day. Call us or use the form and say that you would like a tour.",
  },

  form: {
    heading: "Send us a message",
    responseTime: "A member of our team will call you within one business day.",
    callAlternativeLead: "Prefer to talk?",
    callAlternativeLinkPrefix: "Call us at",
    medicalNote: "Please do not include medical information in this form.",
    fields: {
      name: { label: "Your name", placeholder: "First and last name" },
      phone: { label: "Phone number", placeholder: "(916) 555-0123" },
      email: { label: "Email (optional)", placeholder: "you@example.com" },
      message: {
        label: "How can we help? (optional)",
        placeholder: "Tell us a little about who the care is for.",
      },
      honeypot: { label: "Leave this field empty" },
    },
    required: "Required",
    submit: "Send message",
    submitting: "Sending...",
    successHeading: "Thank you. Your message has been sent.",
    successText:
      "We will get back to you during facility hours. If you need an answer sooner, please call us.",
    successAgain: "Send another message",
    errorHeading: "Your message did not go through.",
    errorText: "Please try again, or call us instead.",
    notConfiguredHeading: "Message form is not connected yet.",
    notConfiguredText:
      "This site has no form address set, so nothing was sent. Set NEXT_PUBLIC_FORM_ENDPOINT to a Formspree address to turn the form on. Until then, please call us.",
    validation: {
      name: "Please enter your name.",
      phone: "Please enter a phone number we can call.",
    },
  },

  // ------------------------------------------------------------- Privacy ---
  // Plain-language description of what this website does with information.
  // Update it if the site starts collecting anything new (new analytics, new forms).
  privacy: {
    meta: {
      title: "Privacy",
      description:
        "What the Golden Days website does and does not do with your information.",
    },
    heading: "Privacy",
    lead: "This page explains in plain words what this website does with your information.",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "If you send us a message",
        paragraphs: [
          "The contact form asks for your name and phone number. Your email address and message are optional. We use what you send only to reply to you. We do not sell it.",
          "Messages are delivered to our center's email by Formspree, a service that handles website forms.",
          "Please do not put health or medical information in the form. Call us instead.",
        ],
      },
      {
        heading: "The “Do I qualify?” questions",
        paragraphs: [
          "Your answers stay in your browser while the page is open. We do not collect, send, or save them.",
        ],
      },
      {
        heading: "Visitor counts",
        paragraphs: [
          "We use Vercel Analytics to count visits. It records which pages were viewed, the country, the type of device and browser, and which website sent the visitor. It does not use cookies, does not show ads, and does not follow you to other websites. We also use Vercel Speed Insights, which measures how fast pages load on visitors' devices. It does not use cookies either.",
        ],
      },
      {
        heading: "Maps and cookies",
        paragraphs: [
          "The home page and the contact page show a Google Map. When the map loads, Google may receive your IP address and may set cookies, under Google's own privacy policy. This website does not set any other cookies of its own. The home page and the Transportation page also show a map from OpenStreetMap. When it loads, OpenStreetMap receives your IP address so it can send the map pictures; it does not set cookies. A ZIP code you type in the ride checker stays in your browser and is not sent anywhere.",
        ],
      },
      {
        heading: "We do not sell your information",
        paragraphs: [
          "We do not sell your information or share it for advertising.",
        ],
      },
      {
        heading: "Questions or requests",
        paragraphs: [
          "To ask us to delete a message you sent, or if you have any question about this page, call us or send an email. Our phone number and email are at the bottom of every page.",
          "If we change what this website does with information, we will update this page.",
        ],
      },
    ],
  },

  language: {
    label: "Language",
  },

  // Words read aloud by screen readers but not shown on the page.
  a11y: {
    stepLabel: "Step {number}: ",
  },

  notFound: {
    metaTitle: "Page not found",
    heading: "We could not find that page",
    text: "The page may have moved. Try the menu at the top of the screen, or call us and we will help.",
    homeLabel: "Go to the home page",
  },

  photoPlaceholderNote: "Placeholder image. Replace with a real photo before launch.",
};

export type Content = typeof en;
