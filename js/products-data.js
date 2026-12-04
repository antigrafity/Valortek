/* Valortek catalog: products & solutions.
   Source: DRAFT2 Valortek Products Website (English edition).
   VALORTEK_CATEGORIES = the seven solution areas (each has its own detail page: solution.html?id=<id>).
   VALORTEK_PRODUCTS   = the "What we offer" items inside each solution area.
   To add an offering: copy one entry in VALORTEK_PRODUCTS, give it a new id and pick a cat. */
(function () {
  var I = {
    code: '<svg viewBox="0 0 24 24"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M20 4v5h-5M4 20v-5h5"/></svg>',
    cloud: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6.2 9.2 4.5 4.5 0 0 0 7 18z"/></svg>',
    network: '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5.5M12 12l6 5.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 6 3 3"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    chip: '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5a3 3 0 0 1 0 6M18 20a6 6 0 0 0-2-4.5"/></svg>',
    flow: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M6 9v4a2 2 0 0 0 2 2h7"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="M3 8 12 3l9 5v8l-9 5-9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>',
    check: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    factory: '<svg viewBox="0 0 24 24"><path d="M3 21V10l6 4V10l6 4V6h6v15z"/><path d="M7 18h2M12 18h2M17 18h2"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    wrench: '<svg viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0 5 5L13 18a2.1 2.1 0 0 1-3-3z"/><path d="m10 15-5 5"/></svg>',
    trend: '<svg viewBox="0 0 24 24"><path d="M3 17 9 11l4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/></svg>'
  };

  window.VALORTEK_CATEGORIES = [
    {
      id: 'software', name: 'Software & Business Applications', icon: I.code,
      tagline: 'Build applications that make everyday work easier.',
      intro: 'We help businesses plan, build, connect and maintain software for everyday operations. Solutions can include online forms, approval systems, mobile applications and reporting tools, designed around the needs of employees and customers.',
      img: 'assets/img/service-software.jpg'
    },
    {
      id: 'infrastructure', name: 'IT Infrastructure & Security', icon: I.shield,
      tagline: 'Keep your IT systems reliable, connected and secure.',
      intro: 'Reliable IT helps employees work, customers access services and businesses avoid unnecessary interruptions. These solutions cover IT planning, cloud and network resources, user support, security and recovery when problems occur.',
      img: 'assets/img/service-infrastructure.jpg'
    },
    {
      id: 'engineering', name: 'Product & Engineering Solutions', icon: I.gear,
      tagline: 'Turn ideas into practical products and equipment.',
      intro: 'Develop products and equipment by bringing mechanical, electrical and software design together. The scope covers early ideas, technical requirements, design, prototypes and preparation for production, with attention to cost, safety and performance.',
      img: 'assets/img/cat-immersive.jpg'
    },
    {
      id: 'business', name: 'Business Management Systems', icon: I.layers,
      tagline: 'Manage business operations in connected systems.',
      intro: 'Connect finance, purchasing, inventory, sales and other business functions so teams can work with consistent information. These solutions help reduce manual data entry, simplify approvals and improve coordination across departments.',
      img: 'assets/img/service-integration.jpg'
    },
    {
      id: 'ai-data', name: 'AI & Data Solutions', icon: I.spark,
      tagline: 'Use data and AI to make better decisions and simplify work.',
      intro: 'Make business information easier to collect, understand and use. These solutions cover reporting, data quality, artificial intelligence and automation, with appropriate access controls and human review.',
      img: 'assets/img/cat-data.jpg'
    },
    {
      id: 'manufacturing', name: 'Smart Manufacturing Solutions', icon: I.factory,
      tagline: 'Improve factory productivity, quality and efficiency.',
      intro: 'Improve how factories plan, operate and monitor production. These solutions help identify delays, reduce waste, coordinate materials and equipment, and maintain quality and safe working conditions.',
      img: 'assets/img/service-connected.jpg'
    },
    {
      id: 'maintenance', name: 'Maintenance & Technical Support', icon: I.wrench,
      tagline: 'Keep equipment running and resolve technical problems.',
      intro: 'Keep equipment available and help operators resolve technical problems. These solutions cover inspections, maintenance planning, repair support, technical documentation and training throughout the working life of equipment.',
      img: 'assets/img/service-maintenance.jpg'
    }
  ];

  window.VALORTEK_PRODUCTS = [
    /* ---------- 01 Software & Business Applications ---------- */
    { id: 'custom-business-applications', cat: 'software', name: 'Custom Business Applications', icon: I.code,
      short: 'Develop web, mobile and internal business applications around specific user needs. Build functions for data entry, approvals, notifications, reporting and collaboration, and connect them with existing information systems.' },
    { id: 'system-integration', cat: 'software', name: 'System Integration', icon: I.link,
      short: 'Enable separate applications to exchange information consistently. Define exchange rules, validate incoming data, manage errors and reduce the need for employees to enter the same information multiple times.' },
    { id: 'software-upgrades', cat: 'software', name: 'Software Upgrades', icon: I.refresh,
      short: 'Review aging software, identify components that limit performance or flexibility and plan controlled upgrades. Preserve essential business functions and information while improving maintainability and compatibility.' },

    /* ---------- 02 IT Infrastructure & Security ---------- */
    { id: 'cloud-it-infrastructure', cat: 'infrastructure', name: 'Cloud & IT Infrastructure', icon: I.cloud,
      short: 'Organize computing, storage and network resources across internal and external environments. Monitor resource consumption, service health and capacity, adjust resources as demand changes and help control repeated operating costs.' },
    { id: 'network-it-support', cat: 'infrastructure', name: 'Network & IT Support', icon: I.network,
      short: 'Maintain connectivity and application availability through monitoring, incident investigation, routine maintenance and referral of complex problems. Establish recovery procedures and clear responsibilities for day-to-day support.' },
    { id: 'data-system-security', cat: 'infrastructure', name: 'Data & System Security', icon: I.shield,
      short: 'Identify weaknesses in systems, networks and devices; define access permissions; monitor suspicious activity; and prepare incident response procedures. Support protection of sensitive information and assessment against applicable security obligations.' },

    /* ---------- 03 Product & Engineering Solutions ---------- */
    { id: 'product-design', cat: 'engineering', name: 'Product Design', icon: I.pen,
      short: 'Clarify intended users, operating conditions and functional requirements. Explore alternative concepts, develop design models and evaluate usability, assembly, material selection and production practicality.' },
    { id: 'mechanical-design-analysis', cat: 'engineering', name: 'Mechanical Design & Analysis', icon: I.gear,
      short: 'Assess the physical behavior of components and assemblies, including loads, movement, vibration, heat and fluid flow. Use engineering calculations and computer-based testing to refine dimensions, materials and structural arrangements.' },
    { id: 'integrated-system-design', cat: 'engineering', name: 'Integrated System Design', icon: I.layers,
      short: 'Break complex products into manageable components, define interfaces and allocate requirements. Coordinate disciplines to identify integration conflicts and maintain clear links from initial needs to system performance.' },
    { id: 'equipment-software-electronics', cat: 'engineering', name: 'Equipment Software & Electronics', icon: I.chip,
      short: 'Design the control logic and electronic functions that allow equipment to process signals, respond to inputs and communicate with other components. Consider timing, reliability, operating limits and maintainability.' },

    /* ---------- 04 Business Management Systems ---------- */
    { id: 'sales-customer-service-systems', cat: 'business', name: 'Sales & Customer Service Systems', icon: I.users,
      short: 'Organize customer profiles, sales opportunities, communications and service requests in coordinated work processes. Enable teams to follow customer interactions, manage follow-ups and understand the status of each request.' },
    { id: 'business-workflow-automation', cat: 'business', name: 'Business Workflow Automation', icon: I.flow,
      short: 'Map repetitive tasks and approval sequences, identify unnecessary steps and develop automated routing, reminders and status tracking. Retain appropriate human approvals and exception handling for important decisions.' },
    { id: 'product-information-management', cat: 'business', name: 'Product Information Management', icon: I.box,
      short: 'Organize product specifications, component records, revisions and engineering changes. Connect development and production information so teams work from approved records and understand the impact of changes.' },
    { id: 'system-upgrades-user-support', cat: 'business', name: 'System Upgrades & User Support', icon: I.refresh,
      short: 'Assess existing systems, prepare migration and transition plans, validate transferred information and support user training. Monitor process performance and choose improvements as business requirements evolve.' },

    /* ---------- 05 AI & Data Solutions ---------- */
    { id: 'data-planning', cat: 'ai-data', name: 'Data Planning', icon: I.compass,
      short: 'Identify critical information sources and business questions, define how information should flow between systems and establish a roadmap for improving access, quality and ownership.' },
    { id: 'data-collection-integration', cat: 'ai-data', name: 'Data Collection & Integration', icon: I.db,
      short: 'Collect information from day-to-day systems, files and external sources; standardize formats; resolve inconsistencies; and prepare dependable datasets for reporting and analysis. Support both scheduled and timely data updates.' },
    { id: 'data-quality-protection', cat: 'ai-data', name: 'Data Quality & Protection', icon: I.check,
      short: 'Define ownership, access rules, quality checks and handling procedures for sensitive information. Maintain clear records of how data is collected, transformed and used so teams can trust the results.' },
    { id: 'reports-dashboards', cat: 'ai-data', name: 'Reports & Dashboards', icon: I.chart,
      short: 'Develop reports and visual summaries that explain day-to-day trends, performance indicators and exceptions. Use historical information to explore patterns, identify potential issues and support planning.' },
    { id: 'ai-assistants-task-automation', cat: 'ai-data', name: 'AI Assistants & Task Automation', icon: I.spark,
      short: 'Create tools that help users locate relevant information, summarize approved documents and complete repetitive knowledge tasks. Establish permission boundaries, human review and checks for answer quality.' },
    { id: 'ai-business-processes', cat: 'ai-data', name: 'AI for Business Processes', icon: I.bulb,
      short: 'Identify suitable use cases, evaluate practicality, test solutions against typical business scenarios and integrate approved capabilities into existing work processes. Monitor accuracy and usefulness as conditions change.' },

    /* ---------- 06 Smart Manufacturing Solutions ---------- */
    { id: 'factory-automation', cat: 'manufacturing', name: 'Factory Automation', icon: I.factory,
      short: 'Review production sequences, equipment layouts and workstations. Identify opportunities to automate repetitive activities, improve material handling and coordinate machinery while preserving safe working conditions.' },
    { id: 'production-planning-setup', cat: 'manufacturing', name: 'Production Planning & Setup', icon: I.clipboard,
      short: 'Support the transition from prototype to repeatable production by defining processes, equipment requirements, work instructions and quality checkpoints. Review capacity, staffing and facility readiness as production expands.' },
    { id: 'machine-production-monitoring', cat: 'manufacturing', name: 'Machine & Production Monitoring', icon: I.eye,
      short: 'Collect equipment and production information to make operating conditions visible. Identify repeated stoppages, abnormal behavior and process variation so teams can investigate and choose maintenance.' },
    { id: 'production-quality-safety', cat: 'manufacturing', name: 'Production Quality & Safety', icon: I.shield,
      short: 'Define inspection points and consistent procedures, track defects and investigate their causes. Consider day-to-day hazards, access controls and safe equipment use when planning process improvements.' },

    /* ---------- 07 Maintenance & Technical Support ---------- */
    { id: 'equipment-repair-troubleshooting', cat: 'maintenance', name: 'Equipment Repair & Troubleshooting', icon: I.wrench,
      short: 'Investigate faults, identify affected components and coordinate appropriate repair or adjustment activities. Verify equipment behavior after repair and document findings for future reference.' },
    { id: 'equipment-reliability-replacement', cat: 'maintenance', name: 'Equipment Reliability & Replacement Planning', icon: I.trend,
      short: 'Maintain asset records, track repeated failures and review the effectiveness of maintenance activities. Use reliability information to support decisions about replacement, restoration and spare-part requirements.' },
    { id: 'technical-manuals-guides', cat: 'maintenance', name: 'Technical Manuals & Guides', icon: I.book,
      short: 'Prepare clear operating instructions, maintenance procedures, troubleshooting guides and technical reports. Review documentation for accuracy, consistency and alignment with applicable requirements.' },
    { id: 'operations-support', cat: 'maintenance', name: 'Operations Support', icon: I.calendar,
      short: 'Coordinate daily activities, resource availability and maintenance priorities. Establish standard procedures, track performance indicators and identify day-to-day risks that require corrective action.' },
    { id: 'customer-support-training', cat: 'maintenance', name: 'Customer Support & Training', icon: I.help,
      short: 'Provide structured support channels, issue tracking and referral procedures. Develop practical guidance and training materials so operators and maintenance teams can resolve common issues safely and consistently.' }
  ];
})();
