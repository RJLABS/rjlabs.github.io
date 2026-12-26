/**
 * English copy table for Chetree. This file defines the shape every other
 * locale must satisfy (see `Copy` in `./index.ts`), so a missing translation
 * fails `astro check` instead of leaking a language onto a localised page.
 *
 * Anchors are unlocalised (`#produk`); pages run them through `localePath()`
 * from `@utils/locale` when the URL prefix is needed.
 */
export const en = {
  site: {
    description:
      'Chetree provides AWLR, data loggers, gateways, and IoT dashboards for water, monitoring wells, and indoor/outdoor assets.',
    descriptionShort: 'IoT solutions for indoor and outdoor monitoring.',
    ogTitle: 'Chetree | AWLR, Data Loggers & IoT Dashboard',
    ogDescription:
      'AWLR, data loggers, gateways, and IoT dashboards for water, monitoring wells, and indoor/outdoor asset monitoring.',
  },

  layout: {
    skipToContent: 'Skip to content',
    changeLanguage: 'Change language',
    toggleNavigation: 'Toggle navigation',
    toggleTheme: 'Toggle theme',
    darkTheme: 'Dark theme',
    lightTheme: 'Light theme',
    mainNavigation: 'Main navigation',
  },

  nav: {
    labels: {
      home: 'Home',
      solusi: 'Solutions',
      produk: 'Products',
      layanan: 'Services',
      proyek: 'Projects',
      blog: 'Blog',
      tentang: 'About',
      kontak: 'Contact',
    },
    cta: 'Contact Us',
    primaryCta: 'Free Consultation',
    topbar: {
      tagline: 'Integrated IoT & telemetry solutions',
      secondary: 'Built for monitoring needs across Indonesia',
    },
  },

  /** Title + description for each non-home page's `<head>`. */
  pages: {
    produk: {
      title: 'AWLR & Data Logger Products',
      description:
        'AWLR, data loggers, gateways, and IoT dashboards from Chetree for water, monitoring wells, and indoor/outdoor assets.',
    },
    proyek: {
      title: 'Implementation Examples',
      description:
        'Example Chetree IoT system scenarios for water, well, and indoor/outdoor asset monitoring.',
    },
    blog: {
      title: 'Blog',
      description:
        'Guides on IoT monitoring, telemetry, data loggers, gateways, and dashboards to help you design the right system.',
    },
    layanan: {
      title: 'AWLR & IoT Telemetry Services',
      description:
        'AWLR installation, IoT telemetry integration, IoT dashboards, maintenance, and custom monitoring work in Indonesia.',
    },
    tentang: {
      title: 'About',
      description:
        'Chetree, a brand of CV Cipta Reka Otomasi in Muntilan, Magelang: end-to-end AWLR and IoT monitoring solutions.',
    },
    kontak: {
      title: 'Contact',
      description:
        'Talk to Chetree about AWLR, data loggers, IoT telemetry, or IoT dashboards via WhatsApp, email, or the contact form.',
    },
    solusi: {
      title: 'IoT Monitoring Solutions',
      description:
        'Chetree solutions for water monitoring, data logging, connectivity, centralized dashboards, and IoT system integration.',
    },
  },

  serviceArea: {
    title: 'Service Area',
    metaTitle: 'AWLR & IoT Service Area',
    metaDescription:
      'Chetree service area for AWLR, data loggers, IoT dashboards, and monitoring wells in Jakarta, Yogyakarta, Surabaya, and major Indonesian cities.',
    eyebrow: 'SERVICE AREA',
    heading:
      'AWLR, Data Loggers, and IoT Dashboards for Major Indonesian Cities',
    intro:
      'Chetree is based in Muntilan, Magelang, and serves AWLR, data logger, IoT telemetry, IoT dashboard, and monitoring-well projects in Jakarta, Yogyakarta (Jogja), Surabaya, Batam, Padang, Bali, Kalimantan, and other major Indonesian cities.',
    serviceType: 'AWLR, data loggers, IoT telemetry, and IoT dashboards',
    servicesTitle: 'What we cover',
    services: [
      'AWLR procurement and installation',
      'Data loggers and sensors for monitoring wells',
      'IoT telemetry and gateway integration',
      'IoT dashboards and remote monitoring',
      'Maintenance and system improvement',
    ],
    regions: [
      {
        title: 'AWLR Jakarta & Greater Jakarta',
        body: 'For river, monitoring-well, and indoor/outdoor asset monitoring in dense urban areas, Chetree prepares the devices, coordinates installation, and integrates data into an IoT dashboard.',
      },
      {
        title: 'AWLR Yogyakarta (Jogja), Magelang & Central Java',
        body: 'Based in Muntilan, Magelang, the Chetree team handles surveys, AWLR installation, data logger setup, and maintenance for projects in Yogyakarta (Jogja), Semarang, Solo, and other Central Java cities.',
      },
      {
        title: 'AWLR Surabaya, Malang & East Java',
        body: 'IoT telemetry procurement and integration for flow, water-level, and asset monitoring in Surabaya, Malang, and other East Java cities. Installation schedules are coordinated around the project location.',
      },
      {
        title: 'AWLR Bandung, Bogor & West Java',
        body: 'Chetree supports data logger, sensor, and IoT dashboard deployments for monitoring needs in Bandung, Bogor, Bekasi, and other West Java cities.',
      },
      {
        title: 'AWLR Batam, Padang, Medan & Sumatra',
        body: 'For projects in Batam, Padang, Medan, Pekanbaru, and Palembang, AWLR and data logger devices are prepared from Magelang and installation is coordinated with the team on site.',
      },
      {
        title: 'AWLR Balikpapan, Samarinda, Banjarmasin & Kalimantan',
        body: 'River, monitoring-well, and industrial asset monitoring in Kalimantan can be followed through an IoT dashboard. Device delivery and commissioning are coordinated for sites in Balikpapan, Samarinda, Banjarmasin, and Pontianak.',
      },
      {
        title: 'AWLR Denpasar, Bali & Nusa Tenggara',
        body: 'Chetree supports AWLR, data logger, and IoT telemetry needs for Denpasar, Bali, Mataram, and other Nusa Tenggara cities with remote monitoring through the dashboard.',
      },
      {
        title: 'AWLR Makassar, Manado & Eastern Indonesia',
        body: 'For Sulawesi, Maluku, and Papua, monitoring systems are designed so data from remote sites still reaches the IoT dashboard and can be viewed from anywhere.',
      },
    ],
    coverageTitle: 'Cities and regions we serve',
    cities: [
      'Jakarta',
      'Bogor',
      'Depok',
      'Tangerang',
      'Bekasi',
      'Bandung',
      'Semarang',
      'Solo',
      'Yogyakarta',
      'Magelang',
      'Surabaya',
      'Malang',
      'Denpasar',
      'Mataram',
      'Medan',
      'Padang',
      'Pekanbaru',
      'Palembang',
      'Batam',
      'Bandar Lampung',
      'Banda Aceh',
      'Banjarmasin',
      'Balikpapan',
      'Samarinda',
      'Pontianak',
      'Makassar',
      'Manado',
      'Palu',
      'Kendari',
      'Ambon',
      'Jayapura',
      'Kupang',
    ],
    areas: [
      'Java',
      'Sumatra',
      'Kalimantan',
      'Sulawesi',
      'Bali & Nusa Tenggara',
      'Maluku & Papua',
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        question: 'Does Chetree install AWLR in Jakarta and Yogyakarta?',
        answer:
          'Yes. Chetree provides AWLR procurement, installation, and integration for Jakarta, Yogyakarta (Jogja), and other major Indonesian cities. Surveys and installation schedules are coordinated before work begins.',
      },
      {
        question: 'Does Chetree handle AWLR projects in Kalimantan and Bali?',
        answer:
          'Yes. Chetree handles AWLR, data logger, and IoT dashboard projects in Kalimantan, Bali, Sumatra, Sulawesi, and other major Indonesian cities. Device delivery and installation schedules are coordinated with the team on site.',
      },
      {
        question: 'Can the data logger be used for monitoring wells?',
        answer:
          'Yes. The data logger can be paired with suitable sensors for monitoring-well needs, then send data to an IoT dashboard for remote monitoring.',
      },
      {
        question: 'Can data be monitored from another city?',
        answer:
          'Yes. Data from the site is sent to a server and can be viewed in the online dashboard, so your team does not need to record readings manually on site.',
      },
      {
        question: 'Can it integrate with our existing system?',
        answer:
          'Chetree provides IoT system integration services. We discuss integration needs after understanding the devices, protocols, and data flow already in place.',
      },
      {
        question: 'How do we start a project in our city?',
        answer:
          'Contact the Chetree team via WhatsApp or email. Tell us the location, type of measurement, and your monitoring needs; we will help define the next step.',
      },
    ],
    ctaTitle: 'Need a monitoring system in your city?',
    ctaBody:
      'Tell us about your AWLR, data logger, or IoT dashboard needs. The Chetree team will help design the solution.',
    cta: 'Chat on WhatsApp',
  },

  /** Closing band on the home page, pointing to the other pages. */
  homeCta: {
    title: 'Ready to monitor without manual records?',
    desc: 'Explore our products and services, or talk directly with the Chetree team about your monitoring needs.',
    cta: 'Contact Us',
    alt: 'View Products',
  },

  footer: {
    description: 'IoT solutions for indoor and outdoor monitoring.',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    solutionsTitle: 'Solutions',
    companyTitle: 'Company',
    follow: 'Follow Us',
    copyright: (year: number) =>
      `© ${year} CV Cipta Reka Otomasi. Brand: Chetree.`,
  },

  whatsapp: {
    general: "Hello Chetree, I'd like to discuss an IoT monitoring solution.",
    product: (name: string) =>
      `Hello Chetree, I'm interested in ${name}. Could I get more information and a quote?`,
  },

  hero: {
    eyebrow: 'INTEGRATED SMART SOLUTION',
    title: 'AWLR, Data Loggers, and IoT Dashboards in One Integrated Solution.',
    sub: 'Chetree provides AWLR, data loggers, IoT telemetry, gateways, and IoT dashboards for rivers, monitoring wells, and indoor/outdoor assets, with installation and technical support from Muntilan, Magelang for projects in Jakarta, Yogyakarta, and other major Indonesian cities.',
    ctaPrimary: 'Chat on WhatsApp',
    ctaSecondary: 'View Products',
    strip: [
      'Devices',
      'Connectivity',
      'Dashboard',
      'Installation',
      'Maintenance',
    ],
    flow: ['Sensor', 'Gateway', 'Cloud', 'Dashboard'],
    /** Device-to-dashboard flow diagram. */
    diagramAlt:
      'Simplified diagram of the Chetree flow: sensors send data to a data logger, through a gateway, to the server and online dashboard.',
    /** Carousel slides in the hero. `key` maps to an import in HeroCarousel. */
    slides: [
      {
        key: 'monitorDashboard',
        alt: 'Screenshot of the Chetree monitoring dashboard: sensor data charts and history.',
      },
      {
        key: 'pumpingTest',
        alt: 'Photo of a pumping test on site.',
      },
      {
        key: 'mainDashboard',
        alt: 'Screenshot of the main Chetree dashboard: device status and monitoring data summary.',
      },
      {
        key: 'loginPage',
        alt: 'Login page of the Chetree online dashboard.',
      },
      {
        key: 'flow',
        alt: 'Simplified diagram of the Chetree flow: from sensor, data logger, gateway, to server and dashboard.',
      },
    ],
    controls: {
      prev: 'Previous slide',
      next: 'Next slide',
      slideOf: (current: number, total: number) =>
        `Go to slide ${current} of ${total}`,
      slidePosition: (current: number, total: number) =>
        `${current} of ${total}`,
      stop: 'Pause slideshow',
      start: 'Start slideshow',
    },
  },

  problem: {
    title: 'Manual monitoring is slow, costly, and risky.',
    problems: [
      {
        title: 'Delayed data',
        desc: 'Manual records arrive late and decisions follow late.',
      },
      {
        title: 'Hard-to-reach sites',
        desc: 'Remote or risky locations — open areas, engine rooms, panels — cost extra time and money just to read a gauge.',
      },
      {
        title: 'Scattered data',
        desc: 'Logs live in notebooks and spreadsheets; analysis and accountability become guesswork.',
      },
    ],
    transition: 'Chetree turns it into one automated system.',
    solutions: [
      {
        title: 'Automated',
        desc: 'Sensors send data straight to your server, continuously.',
      },
      {
        title: 'Centralized',
        desc: 'All devices and all their data in one dashboard.',
      },
      {
        title: 'Always visible',
        desc: 'Device status and data history, accessible whenever you need them.',
      },
    ],
  },

  products: {
    title: 'Ready-to-Deploy Products',
    sub: 'Connected devices and platforms, designed to work as one system.',
    ask: 'Ask About This Product',
    items: [
      {
        icon: 'database',
        name: 'Data Logger',
        desc: 'Records sensor data at set intervals and stores it securely, ready to sync to the server.',
      },
      {
        icon: 'waves',
        name: 'AWLR IoT Telemetry',
        desc: 'Automatic water level monitoring with remote data transmission, ideal for rivers, weirs, and irrigation channels.',
      },
      {
        icon: 'router',
        name: 'Gateway',
        desc: 'Connects on-site devices to the network and server as a reliable data bridge.',
      },
      {
        icon: 'dashboard',
        name: 'Device Management & Online Dashboard',
        desc: 'Monitor device status, manage configuration, and view real-time and historical data in your browser.',
      },
    ],
  },

  productDetail: {
    features: 'Key features',
    useCases: 'Ideal for',
    howItWorks: 'How it works',
    specs: 'Technical specifications',
    customSpecsTitle: 'Specifications tailored to your needs',
    customSpecsBody:
      'Sensor configuration, connectivity, and recording intervals are tailored to your site conditions and project requirements. Contact us for technical details and a quotation.',
    faqTitle: 'Frequently asked questions',
    relatedReading: 'Related reading',
    relatedSolutions: 'Related solutions',
    priceLabel: 'Price',
    priceValue: 'Rp 1',
    priceNote: 'Price on request — contact us for a quotation.',
    requestQuote: 'Request a Quote',
    back: 'Back to Products',
    related: 'Other products',
  },

  projectDetail: {
    back: 'Back to Projects',
    challenge: 'Challenge',
    solution: 'Solution',
    result: 'Result',
    relatedProducts: 'Related products',
  },

  blog: {
    readMore: 'Read more',
    publishedOn: 'Published',
    tags: 'Tags',
    empty: 'No articles yet.',
    back: 'Back to Blog',
    related: 'Related articles',
  },

  services: {
    title: 'More Than Just Devices',
    sub: 'We handle the entire lifecycle of your IoT project.',
    items: [
      {
        icon: 'workflow',
        name: 'IoT System Integration',
        desc: 'Telemetry, data logging, and IoT management servers connected to your existing systems.',
      },
      {
        icon: 'hammer',
        name: 'New Installation',
        desc: 'Site survey, installation, and device commissioning.',
      },
      {
        icon: 'wrench',
        name: 'Maintenance',
        desc: 'Scheduled maintenance and repairs to keep your system reliable.',
      },
      {
        icon: 'sparkles',
        name: 'Improvement & Custom',
        desc: 'Upgrades to existing systems and custom features for your specific needs.',
      },
    ],
  },

  how: {
    title: 'From Sensor to Decision, One Flow',
    flow: ['Sensor', 'Data Logger', 'Gateway', 'Server & Dashboard'],
    diagramAlt:
      'Diagram of the Chetree system flow: Sensor, Data Logger, Gateway, then Server and Dashboard.',
    steps: [
      {
        title: 'Consultation',
        desc: 'We map your needs and the conditions of your locations.',
      },
      {
        title: 'Survey & Design',
        desc: 'We design the solution and the installation plan.',
      },
      {
        title: 'Installation & Integration',
        desc: 'We install, connect everything to the dashboard, and test it end to end.',
      },
      {
        title: 'Monitoring & Support',
        desc: 'The system runs; we stay available for maintenance and improvements.',
      },
    ],
  },

  why: {
    title: 'Why Chetree',
    items: [
      {
        title: 'End-to-end solution',
        desc: 'Devices, networking, dashboard, and installation from one team.',
      },
      {
        title: 'Customizable',
        desc: 'Integrations and custom features for indoor and outdoor systems.',
      },
      {
        title: 'Local support',
        desc: 'A team in Magelang with fast response that understands your site conditions.',
      },
      {
        title: 'Ready-to-use products',
        desc: 'Our devices and platforms are available now and ready to implement.',
      },
    ],
  },

  about: {
    title: 'About Chetree',
    body: [
      'Chetree is a brand of CV Cipta Reka Otomasi, based in Muntilan, Magelang. We help companies and institutions monitor their assets and environments through IoT technology that is practical, reliable, and easy to manage.',
      'Our mission is simple: make monitoring data easy to access and trustworthy.',
    ],
  },

  clients: {
    title: 'Monitoring needs we serve',
    sub: 'Systems are built around your measurements and site conditions.',
    items: [
      'Water level & AWLR',
      'Monitoring wells',
      'Indoor & outdoor assets',
      'Telemetry & gateway',
      'Dashboard & maintenance',
    ],
  },

  productOverview: {
    title: 'Devices & Platform',
    sub: 'A look at our products; full details live on the Products page.',
    more: 'View All Products',
  },

  featuresGeneral: {
    title: 'One Dashboard for Every Location',
    sub: 'Every device on site connects to one online dashboard — status, data, and configuration, accessible from anywhere.',
    imageAlt:
      'Chetree pressure sensor installed on site, part of the monitoring system.',
    items: [
      {
        icon: 'activity',
        heading: 'Real-time data',
        content:
          'Device status and sensor readings appear on the dashboard instantly.',
      },
      {
        icon: 'history',
        heading: 'History & charts',
        content:
          'Historical data is stored and searchable for analysis and reporting.',
      },
      {
        icon: 'settings',
        heading: 'Device management',
        content:
          'Manage the status and configuration of every installed device in one place.',
      },
      {
        icon: 'monitor',
        heading: 'Browser access',
        content:
          'No special software needed — just a browser, on desktop or mobile.',
      },
    ],
  },

  testimonials: {
    title: 'Our Commitments',
    sub: 'The principles we hold in every engagement.',
    items: [
      {
        title: 'Clear scope',
        desc: 'Needs, limits, and working steps are agreed before installation.',
      },
      {
        title: 'Documented data',
        desc: 'Measurements are stored and traceable for evaluation.',
      },
      {
        title: 'Support after installation',
        desc: 'We stay available for maintenance and system adjustments.',
      },
    ],
  },

  servicesIntro: {
    cta: 'Discuss Your Requirements',
  },

  /** Alternating image + text blocks on the Services page. */
  serviceArticles: [
    {
      title: 'IoT System Integration',
      sub: 'We bring telemetry, data logging, and an IoT management server together into one system connected to your operations — from sensors on site to a dashboard you can open anytime.',
      imageAlt:
        'Illustration of monitoring system integration from sensor to dashboard.',
      cta: 'Ask About This Service',
    },
    {
      title: 'New Installation',
      sub: 'From site surveys and solution design to device mounting, commissioning, and end-to-end testing — so the system runs as designed from day one.',
      imageAlt: 'Illustration of on-site monitoring device installation.',
      cta: 'Ask About This Service',
    },
    {
      title: 'Maintenance',
      sub: 'Scheduled upkeep and troubleshooting so devices and their connections stay reliable — instead of waiting for a failure to act.',
      imageAlt: 'Illustration of monitoring device maintenance.',
      cta: 'Ask About This Service',
    },
    {
      title: 'Improvement & Custom',
      sub: 'Upgrading legacy systems, adding features, and building to the specific needs of your site — indoor and outdoor.',
      imageAlt: 'Illustration of monitoring system development.',
      cta: 'Ask About This Service',
    },
  ],

  /** Services-page statistics — conservative UMKM-scale numbers. */
  stats: {
    title: 'Work You Can Measure',
    sub: 'A summary of our experience and service coverage.',
    mainStat: {
      stat: '5+',
      description: 'monitoring points installed',
    },
    items: [
      { stat: '3+', description: 'indoor & outdoor sites' },
      { stat: '5+', description: 'active monitored devices' },
      { stat: '2+', description: 'years of team experience' },
    ],
  },

  home: {
    dashboard: {
      brand: 'CHETREE',
      selector: 'Water Monitoring',
      realtime: 'Realtime · last 1 minute',
      edit: 'Edit mode',
      sensors: 'Sensors',
      sensorName: 'Sensor name',
      active: 'Active',
      temperature: 'Temperature',
      battery: 'Batt',
      rssi: 'RSSI',
      alarms: 'Alarms',
      noAlarms: 'No alarms found',
      alarmMessage: 'Water level crossed the warning threshold',
      deviceStatus: 'Device status',
      activeValue: 'ACTIVE',
      batteryLevel: 'Battery level',
      uptime: 'Uptime',
      alarmStatus: 'Alarm status',
      warningHigh: 'WARNING — LEVEL HIGH',
      waterLevel: 'Water level',
      currentLevel: 'Current level',
      alarmThresholds: 'Alarm thresholds',
      warning: 'Warning',
      danger: 'Danger',
      save: 'Save thresholds',
      riverStation: 'River station',
      levelIndicator: 'Level indicator',
      timeSeries: 'Time series',
      seriesName: 'Water level',
      mapLevel: 'Level',
      mapBattery: 'Battery',
      mapDetails: 'Sensor details',
      selectorOverview: 'All Sites',
      activeDevices: 'Active devices',
      dataPoints: 'Data points',
      siteOverview: 'Site overview',
      lastSeen: 'Last seen',
      alarmsToday: 'Alarms today',
      dataPerDay: 'Data points / day',
      online: 'Online',
      lowBattery: 'Battery below threshold',
      pause: 'Pause animation',
      resume: 'Resume animation',
      rangeLabel: 'Data range',
    },
    solutions: {
      eyebrow: 'SOLUTIONS',
      title: 'Five Solution Pillars for Your Monitoring Needs',
      sub: 'From water monitoring to a centralized dashboard — each pillar is built from connected devices, connectivity, and services.',
      explore: 'Explore',
      all: 'View All Solutions',
    },
    platform: {
      eyebrow: 'MONITORING PLATFORM',
      title: 'One Screen for All Your Assets',
      sub: 'Device status, current readings, and measurement history from every location, in one online dashboard.',
      cta: 'See Platform Details',
      note: 'Interactive IoT dashboard by Chetree.',
      live: 'LIVE',
      metrics: [
        { label: 'Devices', value: '--' },
        { label: 'Data points', value: '--' },
        { label: 'Uptime', value: '--' },
        { label: 'Alerts', value: '--' },
      ],
    },
    projects: {
      title: 'Implementation Examples for Different Needs',
      sub: 'Scenarios of Chetree systems for water, well, and asset monitoring.',
      all: 'View All Examples',
      empty: 'Implementation examples will appear here.',
    },
    services: {
      title: 'We Do Not Stop Once the Device Is Installed.',
      sub: 'End-to-end support from early design to long-term maintenance.',
      cta: 'Ask About This Service',
    },
    blog: {
      title: 'Latest Insights',
      sub: 'Guides and technical notes on IoT monitoring, telemetry, and dashboards.',
      all: 'Read All Insights',
    },
  },

  contact: {
    title: 'Ready to Monitor Your Systems?',
    sub: 'Tell us what you need. Our team will help design the right solution.',
    waBtn: 'Chat on WhatsApp',
    emailBtn: 'Send Email',
    emailSubject: 'Inquiry via chetree.com',
    formTitle: 'Or fill out the form',
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      nameInvalid: 'Please enter your name (at least 2 characters)',
      email: 'Email',
      emailPlaceholder: 'you@company.com',
      emailInvalid: 'Please enter a valid email address',
      whatsapp: 'WhatsApp number',
      whatsappPlaceholder: 'e.g. +62 812 3456 7890',
      whatsappOptional: 'optional',
      company: 'Company / Institution',
      companyPlaceholder: 'Company or institution name',
      companyOptional: 'optional',
      interest: 'Interest',
      interestPlaceholder: 'What do you need?',
      interestOptional: 'optional',
      message: 'Message',
      messagePlaceholder:
        'Briefly describe your needs: what to monitor, where, and how many locations.',
      messageInvalid: 'Please write a short description of what you need',
      send: 'Send Message',
      sending: 'Sending…',
    },
    interests: {
      logger: 'Data Logger',
      awlr: 'AWLR IoT Telemetry',
      gateway: 'Gateway',
      dashboard: 'Device Management & Online Dashboard',
      integrasi: 'Custom Integration',
      other: 'Other',
    },
    status: {
      success:
        "Thank you! We've received your message and will get back to you shortly.",
      fail: "Sorry, your message couldn't be sent. Please try again or contact us via WhatsApp.",
    },
    info: {
      title: 'Contact',
      email: 'Email',
      whatsapp: 'WhatsApp',
      address: 'Address',
      maps: 'Open in Google Maps',
      visitNote: 'Visit schedules are confirmed via WhatsApp.',
    },
  },

  notFound: {
    title: 'Page Not Found',
    subTitle: 'The page you are looking for is not here.',
    content:
      'The link may be outdated or mistyped. From the home page you can reach all products and services.',
    goHome: 'Back to Home',
  },
};
