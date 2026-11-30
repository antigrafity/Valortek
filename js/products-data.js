/* Valortek catalog: technology consulting & development.
   To add an item: copy one entry in VALORTEK_PRODUCTS, give it a new id,
   pick a cat from VALORTEK_CATEGORIES, and set type to 'Digital Product' or 'Professional Service'.
   It then appears in the menu, the catalog, its own detail page, and the contact form.
   Optional fields: specs (list of [label, value]), faq (list of [question, answer]). */
(function () {
  var I = {
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    flow: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M6 9v4a2 2 0 0 0 2 2h7"/></svg>',
    road: '<svg viewBox="0 0 24 24"><path d="M4 20 9 4M20 20 15 4M12 6v2M12 11v2M12 16v2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    sync: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M4 4v4h4M20 20v-4h-4"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/></svg>',
    report: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
    lab: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg>',
    trend: '<svg viewBox="0 0 24 24"><path d="M3 17 9 11l4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    portal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 13h3M8 16h6"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 14h8M8 17h5"/></svg>',
    form: '<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 7h4M10 11h4M10 15h2"/></svg>',
    asset: '<svg viewBox="0 0 24 24"><path d="M3 8 12 3l9 5v8l-9 5-9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    wrench: '<svg viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0 5 5L13 18a2.1 2.1 0 0 1-3-3z"/><path d="m10 15-5 5"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M20 4v5h-5M4 20v-5h5"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>'
  };
  var DP = 'Digital Product', PS = 'Professional Service';

  window.VALORTEK_CATEGORIES = [
    { id: 'consulting', name: 'Consulting & Advisory', tagline: 'Understand the business before choosing the technology.', img: 'assets/img/service-training.jpg' },
    { id: 'data', name: 'Data Management', tagline: 'Establish consistent, useful information across organizational systems.', img: 'assets/img/service-data.jpg' },
    { id: 'reporting', name: 'Management Reporting', tagline: 'Give management a clear view of performance and priorities.', img: 'assets/img/cap-analytics.jpg' },
    { id: 'analytics', name: 'Business Intelligence & Analytics', tagline: 'Explore performance, trends and business scenarios.', img: 'assets/img/cap-data.jpg' },
    { id: 'development', name: 'Application Development', tagline: 'Create practical digital tools around the way people work.', img: 'assets/img/service-software.jpg' },
    { id: 'improvement', name: 'Digital Advisory & Improvement', tagline: 'Improve existing applications and information processes.', img: 'assets/img/service-maintenance.jpg' }
  ];

  window.VALORTEK_PRODUCTS = [
    /* ---------- 01 Consulting & Advisory ---------- */
    {
      id: 'strategic-advisory', cat: 'consulting', type: PS, name: 'Strategic Advisory', img: 'assets/img/service-training.jpg', icon: I.compass,
      tagline: 'A clear direction before any money is spent on technology.',
      short: 'Technology consulting covering business requirements, information systems, technology planning and development strategy.',
      full: 'Technology decisions are easier when the business question is clear. We work with management to understand objectives, current processes and the information people need, then translate that into practical requirements and recommendations. The result is a documented basis for deciding what to build, what to buy and what to leave as it is.',
      capabilities: ['Discussions with management and key users to define objectives.', 'Review of current information systems and how they are used.', 'Business and information requirements, written in plain language.', 'Options for building, configuring or improving existing systems.', 'Recommendations with priorities, dependencies and indicative effort.'],
      challenges: ['Several departments are asking for new systems at the same time.', 'Past technology projects delivered tools that people did not use.', 'Management needs an independent view before approving a budget.'],
      value: 'Decisions are based on documented requirements instead of vendor presentations, and later projects start with a shared understanding of what is needed.',
      useCases: ['Defining requirements before a new information system.', 'Reviewing technology priorities for the coming year.', 'Preparing a development strategy for a growing organization.'],
      integration: 'Often followed by a Digital Roadmap, or used to define the scope of Custom Development.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Requirements and recommendations'], ['Engagement', 'Advisory assignment']],
      cta: 'Discuss Your Requirements'
    },
    {
      id: 'process-review', cat: 'consulting', type: PS, name: 'Process Review', img: 'assets/img/service-integration.jpg', icon: I.flow,
      tagline: 'See where work slows down and where information goes missing.',
      short: 'Assessment of existing business processes to identify inefficiencies, information gaps and opportunities for improvement.',
      full: 'Many problems that look like technology problems start in the process itself: repeated data entry, unclear approvals, or reports assembled by hand. We map how work actually moves through the organization, identify where time and information are lost, and point out which improvements need a system and which need only a change in practice.',
      capabilities: ['Interviews and walkthroughs with the people who do the work.', 'Process maps showing steps, handovers and information used.', 'Identification of duplication, delays and manual workarounds.', 'Gap assessment between current and desired practice.', 'Improvement options ranked by effort and impact.'],
      challenges: ['The same data is typed into several spreadsheets.', 'Approvals take longer than anyone can explain.', 'Each team describes the process differently.'],
      value: 'A shared, documented view of how work is done today, and a clear list of improvements worth pursuing.',
      useCases: ['Reviewing a purchase-to-payment process.', 'Mapping a reporting cycle that relies on manual consolidation.', 'Assessing an approval process before automating it.'],
      integration: 'Findings often lead to WorkFlow or AutoProcess, or to a wider Digital Roadmap.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Process map and gap assessment'], ['Engagement', 'Advisory assignment']],
      cta: 'Review a Process'
    },
    {
      id: 'digital-roadmap', cat: 'consulting', type: PS, name: 'Digital Roadmap', img: 'assets/img/hero-solutions.jpg', icon: I.road,
      tagline: 'A sequence of practical steps instead of one large project.',
      short: 'Structured technology plans based on organizational priorities, existing systems and future requirements.',
      full: 'A roadmap turns a list of ideas into an ordered plan. We consider organizational priorities, the systems already in place, available budget and the capacity of the team, then arrange initiatives into phases that each deliver something useful. The plan stays realistic because every step is tied to a business need.',
      capabilities: ['Consolidation of technology ideas and requests across departments.', 'Assessment of dependencies between initiatives.', 'Phasing based on priority, readiness and resources.', 'Indicative scope for each phase.', 'Review points for adjusting the plan over time.'],
      challenges: ['Too many initiatives compete for the same budget.', 'Systems were added one at a time without an overall plan.', 'Management wants to know what comes first and why.'],
      value: 'A prioritized plan that management can approve, track and adjust, with each phase building on the previous one.',
      useCases: ['A multi-year plan for information systems.', 'Phasing the replacement of several older applications.', 'Planning the move from spreadsheets to integrated reporting.'],
      integration: 'Builds on Strategic Advisory and System Assessment findings.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Prioritized development roadmap'], ['Engagement', 'Advisory assignment']],
      cta: 'Plan a Roadmap'
    },
    {
      id: 'system-assessment', cat: 'consulting', type: PS, name: 'System Assessment', img: 'assets/img/cap-cyber.jpg', icon: I.check,
      tagline: 'An honest look at the applications you already have.',
      short: 'Evaluation of existing applications, information architecture, system performance and development requirements.',
      full: 'Before replacing or extending a system, it helps to know what it does well and where it falls short. We review the application, its data structure, how it connects to other systems and how users experience it. The assessment explains whether the system should be kept, improved or replaced, and what each option involves.',
      capabilities: ['Review of application functions against current needs.', 'Assessment of data structure and information architecture.', 'Observation of performance and common user issues.', 'Review of interfaces with other systems.', 'Options to keep, improve or replace, with considerations for each.'],
      challenges: ['An important application is slow and difficult to change.', 'Nobody is sure what the system actually contains.', 'A replacement is being considered but the risks are unclear.'],
      value: 'A factual basis for deciding what to do with an existing system, before committing to new development.',
      useCases: ['Assessing an in-house application before an upgrade.', 'Reviewing several systems that hold overlapping data.', 'Evaluating whether a system can support new reporting needs.'],
      integration: 'Commonly followed by Modernize, AppConnect or a Digital Roadmap.',
      specs: [['Type', 'Professional service'], ['Typical output', 'System assessment report'], ['Engagement', 'Advisory assignment']],
      cta: 'Assess a System'
    },

    /* ---------- 02 Data Management ---------- */
    {
      id: 'datahub', cat: 'data', type: DP, name: 'DataHub', img: 'assets/img/service-data.jpg', icon: I.db,
      tagline: 'One structured place for information that now sits in many systems.',
      short: 'A centralized data management platform that consolidates information from multiple business sources into a structured environment.',
      full: 'Reports are only as reliable as the data behind them. DataHub brings information from business applications, databases and spreadsheets into one structured environment, with agreed definitions and regular updates. Reporting and analysis tools can then draw from a single, consistent source.',
      capabilities: ['Connections to agreed business applications and files.', 'A structured data model with documented definitions.', 'Scheduled updates from each source.', 'Basic checks on completeness and consistency.', 'A consistent source for reporting and analytics tools.'],
      challenges: ['Each department reports a different figure for the same measure.', 'Preparing a monthly report means copying data from several systems.', 'Historical data is scattered and hard to compare.'],
      value: 'Information becomes easier to find, compare and trust, and reporting work moves from collecting data to understanding it.',
      useCases: ['Consolidating sales, finance and operations data.', 'Bringing branch data into one structure.', 'Preparing a data foundation for dashboards.'],
      integration: 'Feeds ReportDesk, ExecutiveView and Insight, and works together with DataQuality and MasterSync.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Consolidated data repository'], ['Delivery', 'Configured to agreed data sources']],
      cta: 'Discuss DataHub'
    },
    {
      id: 'dataquality', cat: 'data', type: DP, name: 'DataQuality', img: 'assets/img/cap-data.jpg', icon: I.shield,
      tagline: 'Find inconsistencies before they reach a report.',
      short: 'A data validation and monitoring application for identifying inconsistencies, managing corrections and maintaining data quality.',
      full: 'Small errors in source data become large errors in management reports. DataQuality applies agreed validation rules to incoming information, records issues in a register and routes them to the people responsible for correcting them. Over time, the organization can see where data problems come from and whether they are being resolved.',
      capabilities: ['Configurable validation rules for agreed data sets.', 'An issue register with ownership and status.', 'Correction workflow between data users and data owners.', 'Summaries of recurring data issues.', 'History of corrections for review.'],
      challenges: ['Reports are questioned because figures do not reconcile.', 'Errors are corrected in the report instead of at the source.', 'No one knows who is responsible for fixing data.'],
      value: 'Fewer surprises in reports, clearer responsibility for data, and a record that shows quality improving over time.',
      useCases: ['Validating customer and supplier records.', 'Checking monthly operational data before reporting.', 'Monitoring completeness of field submissions.'],
      integration: 'Works alongside DataHub and supports the policies set through Data Governance Advisory.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Validation rules and issue register'], ['Delivery', 'Configured to agreed data sets']],
      cta: 'Discuss DataQuality'
    },
    {
      id: 'mastersync', cat: 'data', type: DP, name: 'MasterSync', img: 'assets/img/service-integration.jpg', icon: I.sync,
      tagline: 'The same customer, product or location, recorded the same way everywhere.',
      short: 'A master data management solution for maintaining consistent reference data across departments and business applications.',
      full: 'When each application keeps its own list of customers, products or locations, the lists slowly drift apart. MasterSync maintains a single reference version of key records, controls how changes are made and keeps a history of each change, so departments and systems work from the same definitions.',
      capabilities: ['Central maintenance of agreed master records.', 'Controlled requests and approvals for changes.', 'Change history for each record.', 'Distribution of reference data to connected applications where agreed.', 'Duplicate identification and consolidation support.'],
      challenges: ['The same customer appears under different names in different systems.', 'Product codes differ between departments.', 'Nobody can say which list is the correct one.'],
      value: 'Consistent reference data across the organization, with clear control over who changes what and when.',
      useCases: ['Maintaining one customer master across sales and finance.', 'Standardizing product or material codes.', 'Keeping a single list of sites and locations.'],
      integration: 'Supports DataHub and AppConnect, and follows the standards set in Data Governance Advisory.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Master records and change history'], ['Delivery', 'Configured to agreed record types']],
      cta: 'Discuss MasterSync'
    },
    {
      id: 'data-governance', cat: 'data', type: PS, name: 'Data Governance Advisory', img: 'assets/img/hero-about.jpg', icon: I.book,
      tagline: 'Agree who owns the data and how it should be maintained.',
      short: 'Development of data standards, ownership structures, validation procedures and information management policies.',
      full: 'Technology alone does not keep data reliable. Clear ownership, shared definitions and simple procedures do. We help the organization agree on these, document them in a practical form and fit them to the way people already work, so that data management becomes part of daily routine rather than a separate exercise.',
      capabilities: ['Data ownership and responsibility structure.', 'Shared definitions for key data and measures.', 'Validation and correction procedures.', 'Information management policies sized to the organization.', 'Guidance for applying the framework in existing systems.'],
      challenges: ['Departments use the same term to mean different things.', 'Data responsibilities are unclear once records are entered.', 'There are policies on paper but they are not followed.'],
      value: 'A governance framework people can actually follow, giving data a clear owner and a clear standard.',
      useCases: ['Establishing a data dictionary for management measures.', 'Assigning data owners across departments.', 'Preparing procedures before a new reporting system.'],
      integration: 'Sets the standards applied through DataHub, DataQuality and MasterSync.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Governance framework'], ['Engagement', 'Advisory assignment']],
      cta: 'Discuss Data Governance'
    },

    /* ---------- 03 Management Reporting ---------- */
    {
      id: 'reportdesk', cat: 'reporting', type: DP, name: 'ReportDesk', img: 'assets/img/cap-analytics.jpg', icon: I.report,
      tagline: 'Prepare, consolidate and distribute reports from one place.',
      short: 'A centralized reporting application for preparing, consolidating and distributing executive and operational reports.',
      full: 'Regular reports often depend on a few people assembling files by hand each month. ReportDesk provides standard templates, draws data from agreed sources, and distributes finished reports to the right readers on a schedule. Report preparation becomes consistent and less dependent on individual effort.',
      capabilities: ['Standard report templates for recurring needs.', 'Data drawn from agreed sources.', 'Scheduled preparation and distribution.', 'Access control by role or department.', 'An archive of previous reporting periods.'],
      challenges: ['Monthly reports take days to assemble.', 'Report formats change depending on who prepares them.', 'Readers receive reports late or in different versions.'],
      value: 'Reports arrive on time in a consistent format, and the team spends less time on preparation.',
      useCases: ['Monthly management report packs.', 'Weekly operational reports for branches.', 'Board reporting templates.'],
      integration: 'Draws from DataHub and complements ExecutiveView and Scorecard.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Scheduled reports and templates'], ['Delivery', 'Configured to agreed reports']],
      cta: 'Discuss ReportDesk'
    },
    {
      id: 'scorecard', cat: 'reporting', type: DP, name: 'Scorecard', img: 'assets/img/hero-products.jpg', icon: I.target,
      tagline: 'Targets, results and exceptions on one page.',
      short: 'A performance management application for tracking KPIs, organizational targets, achievements and performance exceptions.',
      full: 'Performance discussions are more productive when everyone looks at the same figures. Scorecard records agreed KPIs and targets, tracks actual results for each period and highlights measures that need attention. Units can see their own performance, and management can see the whole organization.',
      capabilities: ['KPI definitions with owners and targets.', 'Periodic recording of actual results.', 'Highlighting of measures outside agreed thresholds.', 'Views by unit, department or organization.', 'Notes and explanations for variances.'],
      challenges: ['KPIs are tracked in separate spreadsheets for each unit.', 'Targets and results are hard to compare across periods.', 'Performance reviews spend more time on figures than on actions.'],
      value: 'A consistent view of performance against target, with attention directed to the measures that matter.',
      useCases: ['Organization-wide KPI tracking.', 'Departmental performance reviews.', 'Monitoring of annual work plan targets.'],
      integration: 'Uses measures defined through Reporting Advisory and data from DataHub.',
      specs: [['Type', 'Digital product'], ['Typical output', 'KPI scorecards'], ['Delivery', 'Configured to agreed KPIs']],
      cta: 'Discuss Scorecard'
    },
    {
      id: 'executiveview', cat: 'reporting', type: DP, name: 'ExecutiveView', img: 'assets/img/cap-digital.jpg', icon: I.eye,
      tagline: 'The overview management actually asks for.',
      short: 'An executive information system that provides management with a consolidated view of organizational performance and key indicators.',
      full: 'Senior management needs a short, reliable summary rather than a collection of detailed reports. ExecutiveView brings together the key indicators agreed with management, presents them in a clear overview and allows readers to look one level deeper when a figure needs explanation.',
      capabilities: ['A consolidated overview of agreed key indicators.', 'Comparison with targets and previous periods.', 'Drill-down to supporting detail.', 'Access suited to management roles.', 'Accessible from desktop and mobile browsers.'],
      challenges: ['Management receives many reports but no single summary.', 'Key figures arrive at different times from different units.', 'Questions about a figure take days to answer.'],
      value: 'Management sees the organization at a glance, with the detail available when it is needed.',
      useCases: ['A management overview for regular leadership meetings.', 'A consolidated view across business units.', 'A summary of operational and financial indicators.'],
      integration: 'Built on DataHub, and often paired with Scorecard and ReportDesk.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Executive overview'], ['Delivery', 'Configured to agreed indicators']],
      cta: 'Discuss ExecutiveView'
    },
    {
      id: 'progresstrack', cat: 'reporting', type: DP, name: 'ProgressTrack', img: 'assets/img/service-maintenance.jpg', icon: I.flag,
      tagline: 'Milestones, deliverables and action items, kept up to date.',
      short: 'A monitoring application for tracking project milestones, work progress, deliverables and management action items.',
      full: 'Projects and management decisions generate commitments that are easy to lose track of. ProgressTrack records milestones, deliverables and action items with owners and due dates, collects regular updates and shows what is on track, what is late and what needs a decision.',
      capabilities: ['Milestones and deliverables with owners and dates.', 'Action items from management meetings.', 'Regular progress updates from responsible staff.', 'Overdue and at-risk items highlighted.', 'Summary views for management review.'],
      challenges: ['Action items from meetings are forgotten.', 'Project status is collected through repeated follow-up messages.', 'It is unclear which initiatives are behind schedule.'],
      value: 'Commitments stay visible, follow-up takes less effort and management can focus on items that need attention.',
      useCases: ['Tracking a portfolio of internal projects.', 'Monitoring action items from leadership meetings.', 'Following progress of an annual work program.'],
      integration: 'Can feed progress summaries into ExecutiveView and ReportDesk.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Milestone and action register'], ['Delivery', 'Configured to agreed structure']],
      cta: 'Discuss ProgressTrack'
    },
    {
      id: 'reporting-advisory', cat: 'reporting', type: PS, name: 'Reporting Advisory', img: 'assets/img/hero-services.jpg', icon: I.chart,
      tagline: 'Decide what should be measured before deciding how to show it.',
      short: 'Design and development of management reporting frameworks, performance indicators, reporting templates and review procedures.',
      full: 'Good reports start with clear questions. We work with management to agree what needs to be monitored, define indicators and their calculation, design report layouts and set the review routine. The framework can be applied in existing tools or in a new reporting application.',
      capabilities: ['Identification of management information needs.', 'Indicator definitions, formulas and data sources.', 'Report and dashboard layouts.', 'Reporting calendar and review procedures.', 'Guidance for implementation in reporting tools.'],
      challenges: ['Reports contain many figures but few answers.', 'Indicators are calculated differently by each unit.', 'Management meetings lack a consistent reporting routine.'],
      value: 'A reporting framework that answers management questions consistently and can be maintained over time.',
      useCases: ['Designing a KPI framework for a new period.', 'Reworking an existing management report pack.', 'Defining indicators before building dashboards.'],
      integration: 'Provides the definitions used in Scorecard, ReportDesk and ExecutiveView.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Reporting framework'], ['Engagement', 'Advisory assignment']],
      cta: 'Discuss Reporting'
    },

    /* ---------- 04 Business Intelligence & Analytics ---------- */
    {
      id: 'insight', cat: 'analytics', type: DP, name: 'Insight', img: 'assets/img/cap-data.jpg', icon: I.chart,
      tagline: 'Interactive dashboards for performance, trends and operations.',
      short: 'An interactive business intelligence platform for analyzing organizational performance, business trends and operational information.',
      full: 'Insight lets teams explore their own data through interactive dashboards. Users can filter by period, unit or product, compare results and follow a trend back to its source, without waiting for a new report to be prepared.',
      capabilities: ['Interactive dashboards built around agreed questions.', 'Filters by period, unit, product or region.', 'Comparisons over time and against targets.', 'Drill-down from summary to detail.', 'Role-based access to data and views.'],
      challenges: ['Every new question requires a new report request.', 'Teams export data to spreadsheets to analyze it.', 'Trends are noticed too late to act on.'],
      value: 'Teams answer their own questions faster, and analysis is based on the same data across the organization.',
      useCases: ['Sales performance by region and product.', 'Operational dashboards for branch managers.', 'Monitoring of service levels and workloads.'],
      integration: 'Draws from DataHub and complements Analysis Studio and ForecastIQ.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Interactive dashboards'], ['Delivery', 'Configured to agreed data and views']],
      cta: 'Discuss Insight'
    },
    {
      id: 'analysis-studio', cat: 'analytics', type: DP, name: 'Analysis Studio', img: 'assets/img/cap-analytics.jpg', icon: I.lab,
      tagline: 'A working environment for deeper analysis.',
      short: 'A configurable analytical environment for exploring business data, developing analytical models and evaluating business scenarios.',
      full: 'Some questions need more than a dashboard. Analysis Studio gives analysts a prepared environment with access to agreed data, tools for building analytical models and a way to compare business scenarios. Results can be shared with management or moved into regular reporting.',
      capabilities: ['Prepared access to agreed data sets.', 'Tools for building and documenting analytical models.', 'Scenario comparison for planning discussions.', 'Sharing of findings with decision makers.', 'Transfer of useful analyses into regular dashboards.'],
      challenges: ['Analysts spend most of their time preparing data.', 'Analytical work stays on individual laptops.', 'Management wants to compare options before deciding.'],
      value: 'Analysts spend more time on analysis and less on preparation, and their work becomes reusable.',
      useCases: ['Comparing pricing or cost scenarios.', 'Analyzing drivers of operational performance.', 'Preparing analysis for budget discussions.'],
      integration: 'Uses data from DataHub and can publish results to Insight.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Analytical views and models'], ['Delivery', 'Configured analytical environment']],
      cta: 'Discuss Analysis Studio'
    },
    {
      id: 'forecastiq', cat: 'analytics', type: DP, name: 'ForecastIQ', img: 'assets/img/hero-ecosystem.jpg', icon: I.trend,
      tagline: 'Forecasts with their assumptions written down.',
      short: 'An analytical application for developing forecasts and identifying potential trends based on historical and operational data.',
      full: 'Planning depends on a reasonable view of what is likely to happen next. ForecastIQ uses historical and operational data to prepare forecasts, records the assumptions behind them and compares forecasts with actual results as they arrive, so the method can be reviewed and improved.',
      capabilities: ['Forecasts based on historical and operational data.', 'Documented assumptions for each forecast.', 'Comparison of forecast and actual results.', 'Identification of potential trends and seasonal patterns.', 'Outputs for planning and budgeting discussions.'],
      challenges: ['Forecasts are prepared differently each year.', 'Assumptions behind a forecast are not recorded.', 'Planning relies on last year plus a fixed percentage.'],
      value: 'Planning starts from a consistent, explainable forecast that improves as more data becomes available.',
      useCases: ['Demand or volume forecasting.', 'Budget preparation support.', 'Monitoring trends in operational indicators.'],
      integration: 'Uses data from DataHub and presents results through Insight or ExecutiveView.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Forecasts and assumptions'], ['Delivery', 'Configured to agreed measures']],
      cta: 'Discuss ForecastIQ'
    },
    {
      id: 'spatialview', cat: 'analytics', type: DP, name: 'SpatialView', img: 'assets/img/cap-geospatial.jpg', icon: I.map,
      tagline: 'See business information where it happens.',
      short: 'A spatial analytics and visualization application for exploring location-based information and geographic business data.',
      full: 'Many business questions have a location component: where customers are, where assets sit, where performance differs. SpatialView places business data on an interactive map, combines it with relevant geographic layers and lets users compare areas and patterns visually.',
      capabilities: ['Interactive maps of agreed business data.', 'Geographic layers such as regions, sites or boundaries.', 'Comparison of indicators between areas.', 'Location-based filtering and search.', 'Map views shared with dashboards and reports.'],
      challenges: ['Location data sits in spreadsheets as addresses or coordinates.', 'Regional differences are hard to see in tables.', 'Field teams and management look at different maps.'],
      value: 'Location-based patterns become visible, supporting decisions about coverage, resources and priorities.',
      useCases: ['Mapping branches, outlets or customers.', 'Viewing asset locations and status.', 'Comparing performance between regions.'],
      integration: 'Works with FieldForm and AssetRegister data, and with Insight dashboards.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Interactive spatial views'], ['Delivery', 'Configured to agreed data and layers']],
      cta: 'Discuss SpatialView'
    },
    {
      id: 'analytics-advisory', cat: 'analytics', type: PS, name: 'Analytics Advisory', img: 'assets/img/hero-industries.jpg', icon: I.bulb,
      tagline: 'Start with the business question, then build the analysis.',
      short: 'Analytical consulting to define business questions, establish analytical requirements and develop meaningful information models.',
      full: 'Analytics delivers value when it answers questions that matter to the business. We help define those questions, identify the data needed to answer them and design information models that can support reporting and analysis over time.',
      capabilities: ['Definition of priority business questions.', 'Assessment of available data and gaps.', 'Analytical requirements and approach.', 'Information model design.', 'Recommendations for tools and next steps.'],
      challenges: ['There is plenty of data but no clear analytical focus.', 'Dashboards exist but few people use them.', 'It is unclear whether the data can answer management questions.'],
      value: 'Analytics work is focused on the questions that matter, with a clear path from data to answers.',
      useCases: ['Defining analytics priorities for a business unit.', 'Designing an information model for dashboards.', 'Reviewing an existing analytics setup.'],
      integration: 'Shapes the scope of Insight, Analysis Studio and ForecastIQ.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Analytics requirements and models'], ['Engagement', 'Advisory assignment']],
      cta: 'Discuss Analytics'
    },

    /* ---------- 05 Application Development ---------- */
    {
      id: 'workflow', cat: 'development', type: DP, name: 'WorkFlow', img: 'assets/img/service-software.jpg', icon: I.flow,
      tagline: 'Requests and approvals that move without chasing.',
      short: 'A configurable application for managing business requests, approvals, assignments and administrative workflows.',
      full: 'Requests sent by email or chat are easy to lose and hard to track. WorkFlow gives each request a form, a defined approval route and a visible status. Requesters can see where their request stands, approvers see what is waiting for them, and management can see where requests slow down.',
      capabilities: ['Configurable request forms.', 'Approval routes based on agreed rules.', 'Task assignment and notifications.', 'Status tracking for requesters and approvers.', 'History and summaries for review.'],
      challenges: ['Approvals happen through email chains.', 'Requests are lost or duplicated.', 'Nobody can tell how long approvals actually take.'],
      value: 'Requests move faster, approvals are documented and administrative work becomes easier to manage.',
      useCases: ['Purchase and expense approvals.', 'Leave and HR administration requests.', 'Internal service requests between departments.'],
      integration: 'Often combined with DocuFlow and AutoProcess, and can report to ProgressTrack.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Request and approval workspace'], ['Delivery', 'Configured to agreed workflows']],
      cta: 'Discuss WorkFlow'
    },
    {
      id: 'portalone', cat: 'development', type: DP, name: 'PortalOne', img: 'assets/img/cap-digital.jpg', icon: I.portal,
      tagline: 'One entry point to records, documents and applications.',
      short: 'A digital portal for centralized access to organizational records, documents, applications and operational information.',
      full: 'Staff often need to visit several systems and shared folders to find what they need. PortalOne provides a single, role-based entry point to records, documents, links to applications and operational information, so people find what they need without asking around.',
      capabilities: ['Role-based home pages for different users.', 'Access to records, documents and application links.', 'Announcements and operational information.', 'Search across published content.', 'Access management by role or unit.'],
      challenges: ['Information is spread across many folders and systems.', 'New staff struggle to find basic documents.', 'Announcements are missed in chat groups.'],
      value: 'People find information faster, and the organization has one consistent place to publish it.',
      useCases: ['An internal information portal.', 'A portal for branch or regional offices.', 'A document and policy access point.'],
      integration: 'Can link to WorkFlow, DocuFlow and ExecutiveView.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Role-based information portal'], ['Delivery', 'Configured to agreed roles and content']],
      cta: 'Discuss PortalOne'
    },
    {
      id: 'docuflow', cat: 'development', type: DP, name: 'DocuFlow', img: 'assets/img/hero-contact.jpg', icon: I.doc,
      tagline: 'Documents organized, reviewed and approved in one place.',
      short: 'A document management application for organizing records, managing document reviews and tracking approval processes.',
      full: 'Important documents are often stored in personal folders, with versions sent back and forth by email. DocuFlow keeps documents in an organized register, manages review and approval steps, and records who changed or approved what.',
      capabilities: ['Organized document register with metadata.', 'Version control for documents under review.', 'Review and approval steps.', 'Access control by role.', 'History of changes and approvals.'],
      challenges: ['It is unclear which version of a document is final.', 'Reviews and approvals are tracked by email.', 'Documents are hard to find when needed for audits.'],
      value: 'Documents are easier to find, versions are controlled and approvals are recorded.',
      useCases: ['Policy and procedure management.', 'Contract review and approval.', 'Technical or project document registers.'],
      integration: 'Works with WorkFlow for approvals and with PortalOne for publishing.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Document register and review workflow'], ['Delivery', 'Configured to agreed document types']],
      cta: 'Discuss DocuFlow'
    },
    {
      id: 'fieldform', cat: 'development', type: DP, name: 'FieldForm', img: 'assets/img/cat-connected.jpg', icon: I.form,
      tagline: 'Collect information where the work happens.',
      short: 'A configurable digital form application for collecting field information, inspections, surveys and operational records.',
      full: 'Information collected on paper must be typed in later, and often arrives incomplete. FieldForm provides digital forms on mobile devices with required fields, photos and location where needed. Submissions arrive in a structured format ready for review and reporting.',
      capabilities: ['Configurable forms for inspections, surveys and records.', 'Required fields and basic validation.', 'Photos, signatures and location where agreed.', 'Offline entry with later submission.', 'Review of submitted records by supervisors.'],
      challenges: ['Field reports are written on paper and retyped.', 'Submissions arrive late or incomplete.', 'Photos and notes are scattered across personal phones.'],
      value: 'Field information arrives faster and in a consistent format, ready for review and analysis.',
      useCases: ['Routine inspection checklists.', 'Site surveys and assessments.', 'Operational logs and daily records.'],
      integration: 'Submitted data can feed DataHub, Insight and SpatialView.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Digital forms and submitted records'], ['Delivery', 'Configured to agreed forms']],
      cta: 'Discuss FieldForm'
    },
    {
      id: 'assetregister', cat: 'development', type: DP, name: 'AssetRegister', img: 'assets/img/cat-infra.jpg', icon: I.asset,
      tagline: 'Asset records, documents and status in one application.',
      short: 'An application for managing asset information, supporting documents, administrative records and asset status.',
      full: 'Asset information is often split between spreadsheets, paper files and individual knowledge. AssetRegister keeps each asset record together with its supporting documents, administrative details and current status, so the organization can see what it owns, where it is and what condition it is in.',
      capabilities: ['Central asset records with agreed attributes.', 'Supporting documents attached to each asset.', 'Status and condition tracking.', 'History of changes and administrative actions.', 'Search, filters and summary reports.'],
      challenges: ['The asset list is out of date.', 'Supporting documents are hard to locate.', 'Management cannot see asset status at a glance.'],
      value: 'A reliable, searchable record of assets that supports planning, administration and audits.',
      useCases: ['Facility and equipment registers.', 'Vehicle and fleet records.', 'IT and office asset administration.'],
      integration: 'Can be viewed on a map through SpatialView and summarized in ExecutiveView.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Asset information register'], ['Delivery', 'Configured to agreed asset types']],
      cta: 'Discuss AssetRegister'
    },
    {
      id: 'custom-development', cat: 'development', type: PS, name: 'Custom Development', img: 'assets/img/hero-products.jpg', icon: I.code,
      tagline: 'Applications designed around a specific requirement.',
      short: 'Design and development of web applications, mobile applications and information systems based on specific client requirements.',
      full: 'When a configurable product does not fit, we design and build the application the requirement calls for. Work follows agreed requirements, milestones and acceptance criteria, with users involved in reviews throughout. Documentation and handover are part of the scope from the start.',
      capabilities: ['Web applications and internal systems.', 'Mobile applications for Android and iOS.', 'Integration with existing business applications.', 'User acceptance testing with the client team.', 'Documentation, training and agreed support.'],
      challenges: ['Available software does not fit a specific process.', 'An important process still runs on spreadsheets.', 'An older system needs to be rebuilt.'],
      value: 'An application that fits the requirement, delivered against agreed milestones and handed over with proper documentation.',
      useCases: ['A purpose-built information system for a department.', 'A mobile application for field staff.', 'Rebuilding a legacy application as a web application.'],
      integration: 'Can use DataHub as a data source and connect to other systems through AppConnect.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Agreed application deliverables'], ['Engagement', 'Development project']],
      cta: 'Discuss a Development Project'
    },

    /* ---------- 06 Digital Advisory & Improvement ---------- */
    {
      id: 'appcare', cat: 'improvement', type: PS, name: 'AppCare', img: 'assets/img/service-maintenance.jpg', icon: I.wrench,
      tagline: 'Keep applications working and improving after launch.',
      short: 'Application maintenance, functional improvements, issue resolution and ongoing development support under an agreed service scope.',
      full: 'Applications need attention after they go live: issues to resolve, small improvements to make and updates to keep them current. AppCare provides this support under an agreed scope, with a clear log of issues and release notes for every change.',
      capabilities: ['Issue intake and resolution.', 'Small functional improvements.', 'Regular updates and maintenance tasks.', 'Release notes for each change.', 'Periodic review of the support log.'],
      challenges: ['The original developer is no longer available.', 'Small issues accumulate without being fixed.', 'Changes are made without records.'],
      value: 'Applications remain reliable and useful, with a documented history of every change.',
      useCases: ['Support for an application we developed.', 'Taking over maintenance of an existing system.', 'Ongoing enhancements based on user feedback.'],
      integration: 'Supports applications built through Custom Development and the products in this catalog.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Issue log and release notes'], ['Engagement', 'Application support agreement']],
      cta: 'Discuss Application Support'
    },
    {
      id: 'modernize', cat: 'improvement', type: PS, name: 'Modernize', img: 'assets/img/hero-solutions.jpg', icon: I.refresh,
      tagline: 'Improve what you have without stopping daily work.',
      short: 'Assessment and modernization of existing applications, reporting systems and digital business processes.',
      full: 'Older systems often still hold valuable data and processes. Modernize assesses what should be kept, improved or replaced, then carries out the agreed changes in stages so the organization can continue working while the system improves.',
      capabilities: ['Assessment of the current application and its use.', 'A staged modernization plan.', 'Interface, function or reporting improvements.', 'Data migration where required.', 'Testing and user acceptance for each stage.'],
      challenges: ['A key system is slow and difficult to change.', 'Reports from an older system no longer meet needs.', 'Replacing everything at once is too risky.'],
      value: 'Systems become easier to use and maintain, with changes introduced in manageable stages.',
      useCases: ['Upgrading an in-house application.', 'Moving spreadsheet reporting into a reporting system.', 'Modernizing a manual administrative process.'],
      integration: 'Often starts with a System Assessment and continues with AppCare.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Modernization plan and agreed changes'], ['Engagement', 'Development project']],
      cta: 'Discuss Modernization'
    },
    {
      id: 'appconnect', cat: 'improvement', type: PS, name: 'AppConnect', img: 'assets/img/service-integration.jpg', icon: I.link,
      tagline: 'Let systems exchange information instead of people retyping it.',
      short: 'Development of application interfaces and data connections to improve information exchange between business systems.',
      full: 'When systems cannot exchange information, staff fill the gap by exporting, copying and retyping data. AppConnect develops interfaces and data connections between agreed systems, documents how they work and tests them so information moves reliably.',
      capabilities: ['Review of systems and available interfaces.', 'Development of application interfaces and data connections.', 'Scheduled or event-based data exchange.', 'Error handling and monitoring of connections.', 'Technical documentation of each interface.'],
      challenges: ['The same data is entered into two or more systems.', 'Reports wait for manual exports.', 'Systems from different vendors do not communicate.'],
      value: 'Less manual data handling, fewer errors and information that stays consistent across systems.',
      useCases: ['Connecting operational systems with accounting.', 'Feeding application data into reporting.', 'Synchronizing reference data between systems.'],
      integration: 'Supports DataHub, MasterSync and applications built through Custom Development.',
      specs: [['Type', 'Professional service'], ['Typical output', 'Application interfaces and documentation'], ['Engagement', 'Development project']],
      cta: 'Discuss Integration'
    },
    {
      id: 'autoprocess', cat: 'improvement', type: DP, name: 'AutoProcess', img: 'assets/img/cap-resilience.jpg', icon: I.bolt,
      tagline: 'Hand repetitive administrative steps to the system.',
      short: 'A configurable application for automating repetitive administrative tasks, document processing and information workflows.',
      full: 'Many administrative tasks follow the same steps every time: collecting files, checking fields, moving information between systems and sending notifications. AutoProcess automates these agreed steps, with people reviewing exceptions, so staff can focus on work that requires judgment.',
      capabilities: ['Automation of agreed repetitive steps.', 'Document intake and field checking.', 'Movement of information between systems.', 'Notifications and reminders.', 'Exception handling with human review.'],
      challenges: ['Staff spend hours on repetitive data handling.', 'Routine steps are forgotten or delayed.', 'Documents are checked manually line by line.'],
      value: 'Routine administrative work takes less time, and staff attention goes to exceptions and decisions.',
      useCases: ['Processing incoming documents and forms.', 'Automating periodic data transfers.', 'Sending reminders for pending tasks.'],
      integration: 'Works with WorkFlow, DocuFlow and AppConnect.',
      specs: [['Type', 'Digital product'], ['Typical output', 'Configured automation workflows'], ['Delivery', 'Configured to agreed processes']],
      cta: 'Discuss AutoProcess'
    }
  ];

  window.VALORTEK_PRODUCTS.forEach(function (p) { if (!p.sub) p.sub = p.type; });
})();
