/**
 * ============================================================================
 * JUNIPER 个人画册网站 · 独立内容配置（你的「更新后门」）
 * ============================================================================
 * 以后想改任何文案、新增代表项目、更新履历、补充个人素材卡片、或更换简历 PDF，
 * 只需要修改这一个文件（或直接覆盖同名 PDF / 图片），完全不用碰 index.html 的排版和动效代码！
 * ============================================================================
 */
window.SITE_CONTENT = {
  // --------------------------------------------------------------------------
  // 1. 联系方式与简历文件名（如更换新版简历，直接覆盖文件夹里同名 PDF 即可）
  // --------------------------------------------------------------------------
  contact: {
    email: 'juniperzhu50@gmail.com',
    resumeCN: 'Juniper_Zhu_Resume_CN.pdf',
    resumeEN: 'Juniper_Zhu_Resume_EN.pdf'
  },

  // --------------------------------------------------------------------------
  // 2. 四套 3D 个人形象（按章节“住进”整本画册）
  // --------------------------------------------------------------------------
  models: {
    office: {
      glb: 'ip_office.glb?v=solo2',
      poster: 'ip-office-clean.png',
      orbit: '0deg 83deg 108%'
    },
    casual: {
      glb: 'ip_casual.glb?v=solo1',
      poster: 'ip-casual-clean.png',
      orbit: '0deg 83deg 108%'
    },
    golf: {
      glb: 'ip_golf.glb?v=solo1',
      poster: 'ip-golf-clean.png',
      orbit: '0deg 83deg 108%'
    },
    travel: {
      glb: 'ip_travel.glb?v=solo1',
      poster: 'ip-travel-clean.png',
      orbit: '0deg 83deg 108%'
    }
  },

  // --------------------------------------------------------------------------
  // 3. 首屏下方流动排版飘带关键词（中英通用视觉节奏）
  // --------------------------------------------------------------------------
  marqueeItems: [
    'PROJECT EXECUTION',
    'WORKFLOW & SOP MAPPING',
    'LARK BASE · 233 CREATORS',
    'AI VIDEO PIPELINE',
    '400+ GALA & EXPOS',
    'CROSS-BORDER BD',
    'BANGKOK · CN / EN / TH'
  ],

  // --------------------------------------------------------------------------
  // 4. 三语完整内容（EN 默认 / ZH 中文 / TH 泰语）
  // --------------------------------------------------------------------------
  i18n: {
    en: {
      pageTitle: 'JUNIPER · Personal Lookbook',
      brandName: 'JUNIPER · 朱依萍',
      navWorks: 'Projects',
      navJourney: 'Experience',
      navAbout: 'About',
      navPlay: 'Off-Duty',
      navContact: 'Contact',
      navResume: 'CV',

      // Chapter 00 · Cover (Office 3D IP)
      coverEdition: 'PERSONAL LOOKBOOK · EDITION 01',
      coverCity: 'BANGKOK · 2026',
      heroStatus: 'Bangkok · Open to Full-Time & Remote',
      heroTitle: '<span class="soft-gradient">JUNIPER</span>',
      heroDesc: 'Based in Bangkok and looking for my next long-term role. I focus on end-to-end project execution, workflow & SOP mapping, large-scale events & overseas exhibitions, and China–Thailand cross-team delivery—backed by practical Lark Base and AI automation tools.',
      heroBtnWorks: 'See Projects ↓',
      heroBtnResume: 'Get CV',
      heroBtnPlay: 'Off-Duty Notes',
      heroModelTag: 'Chapter 00 · Office Mode',
      heroModelHint: '360° · Drag',
      heroQuote: 'White shirt, laptop, clear milestones—let’s turn plans into real outcomes.',

      // Easter Egg A · Bangkok Edition Stamp
      stampTitle: 'BANGKOK EDITION',
      stampSub: 'Tap to stamp',
      stampLines: [
        'Bangkok · Open to Full-Time & Remote',
        'Chinese & English working fluency · Learning Thai 1-on-1',
        '233-creator Lark Base · AI video pipeline · 4M-view account proofs',
        'Available for e-commerce, PM, brand & BD roles'
      ],

      // Chapter 01 · Projects & Verified Results
      folioWorks: 'SELECTED PLATES',
      worksTitle: 'Selected Projects & Verified Results',
      worksSub: '',
      btnReadDetail: 'Read Breakdown',
      btnOpenDemo: 'Open Live Demo ↗',
      btnZoomHint: 'Click any image to zoom',
      works: [
        {
          id: 'video-pipeline',
          plate: 'PLATE 01',
          year: '2026.10 – 2026.12',
          tag: 'AI WORKFLOW · WEB APP',
          title: 'Automated Short-Video Editing Pipeline',
          desc: 'Cutting and checking footage across multiple accounts used to take 6–9 minutes per batch. I built an automated ingestion, shot-sorting, AI compliance screening, and rough-cut pipeline with a CN/TH web workbench—shipping 21 videos across 4 accounts on day one.',
          metrics: ['21 Videos Day 1', '9× Faster Scheduling', '1,225 Tests', '$0.006 / Clip Check'],
          demoUrl: 'video-pipeline-en.html',
          images: ['demo-workspace-accounts.png', 'demo-video-library.png'],
          summary: 'Split into 8 independent modules so operators just upload raw footage, download cuts, and log live links.',
          points: [
            'Hash-based deduplication and automatic shot splitting with resumable tasks.',
            'Local OCR plus cloud vision screening for competitor logos, faces, and stray text at $0.006/clip.',
            'Rule-based editing cut scheduling from 6–9 min down to 40–60 sec, with one-click CapCut export.',
            'Protected by 1,225 automated tests on every update.'
          ]
        },
        {
          id: 'tk-opshub',
          plate: 'PLATE 02',
          year: '2026.12',
          tag: 'TIKTOK SHOP US · AFFILIATE WORKBENCH',
          title: 'TK OpsHub — Multi-Store Affiliate Operations Workbench',
          desc: 'Built an all-in-one TikTok Shop US affiliate workbench covering two stores, cross-timezone SLA triage, an AI-translated bilingual creator inbox with human sign-off, deduplicated photo-collab outreach (555 invited → 46 assets sent), product-level evidence scoring, and 11 automated sync and listener jobs.',
          metrics: ['2 US Stores · 142 Deliverables', '555 → 46 Photo Funnel', '129 SKU-Creator Scores', '11 Automated Jobs · 5-Min Patrol'],
          demoUrl: 'tk-opshub-en.html',
          images: [
            'tk-opshub-01-home.jpg',
            'tk-opshub-02-inbox.jpg',
            'tk-opshub-03-photo-collabs.jpg',
            'tk-opshub-04-scoring.jpg',
            'tk-opshub-05-content.jpg',
            'tk-opshub-06-automation.jpg'
          ],
          summary: 'Unifies daily SLA triage, bilingual creator outreach, deduplicated photo campaigns, SKU-level creator scoring, deliverable matching, and 11 background automation jobs in one operations hub.',
          points: [
            'Multi-store SLA command center: Tracks 175 samples expiring within 48h (127 within 24h), 46 pending affiliate replies, 27 pending briefs, and 13 overdue deliverables across US Store A (76 collabs) and US Store B (13 collabs).',
            'Bilingual creator inbox with human review: Auto-translates incoming English DMs to Chinese, provides 4 quick-reply draft templates, translates Chinese replies into natural English, and displays live creator GMV ($233.50) and fulfillment rate (31.83%) beside the chat.',
            'Deduplicated photo-collab funnel & asset pool: Manages 555 invited → 73 replied → 47 agreed → 46 assets sent with a shared creative pool (15 available / 42 assigned) enforcing one unique pack per creator.',
            'Product-level scoring & 11 automated jobs: Evaluates 129 Store × Creator × Product pairs with a non-penalizing dynamic denominator (e.g., 48.3/75) and runs 11 scheduled and always-on listeners (sample sync, email, Lark replies, ad codes, briefs, KPIs) on a 5-minute patrol.'
          ]
        },
        {
          id: 'influencer-ops',
          plate: 'PLATE 03',
          year: '2026.10 – 2026.12',
          tag: 'CREATOR OPS · LARK BASE AUTOMATION',
          title: 'Creator Marketing Automation Workspace (Lark Base)',
          desc: 'Built a centralized Lark Base system for a 10-person China–Thailand team managing 233 creators and 235 collaboration records. Launched a 71-creator pilot (31 paid + 40 commission-only) with 6 automated Lark workflows—achieving a 50% order conversion rate on the first live batch while eliminating upfront deposit risk.',
          metrics: ['233 Creators · 235 Records', '50% First-Batch Conversion', '6 Automated Workflows', '71-Creator Pilot · 10-Person Team'],
          demoUrl: 'influencer-ops-en.html',
          artBadge: 'LARK BASE · 6 WORKFLOWS · 10-PERSON TEAM',
          artStats: [
            { num: '233 / 235', lbl: 'Creators & collab records' },
            { num: '50% Orders', lbl: '4 of first 8 live videos converted' },
            { num: '6 Flows', lbl: '19:00 nudges, CEO report & AI TH→CN' },
            { num: '0 Deposit', lbl: 'Pay rights/gencode after post performs' }
          ],
          summary: 'Replaced scattered LINE chats and duplicate outreach with one Lark Base operating system linking creator CRM, factory sample dispatch, automated nudges, rights procurement, and executive reporting.',
          points: [
            'Database scale & pilot framework: 233 creators in pool (235 collaboration records) and a 71-creator pilot split into 31 paid (฿60,000 budget + 1% commission) and 40 commission-only (5% commission), with 57 confirmed creator profiles.',
            'Early conversion proof: 4 of the first 8 live videos generated orders immediately (50% video conversion rate), with 21 cumulative videos scheduled in launch week.',
            '6 live Lark automations across a 10-person CN/TH team: auto-owner assignment, daily 19:00 content reminders, weekly CEO progress digest, one-click risk escalation, PM assist alerts, and AI Thai-to-Chinese translation.',
            'Strict risk & cost controls: TikTok Handle unique-key dedup & dirty-data checks, one-click factory shipping export, zero upfront deposits—only buying video usage rights (฿1,000–฿5,000) or Spark Ads gencodes (฿0–฿1,500) after real performance.'
          ]
        },
        {
          id: 'tiktok-incubation',
          plate: 'PLATE 04',
          year: '2025.10 – 2026.12',
          tag: 'TIKTOK GROWTH · IP INCUBATION',
          title: 'TikTok Account & Creator IP Incubation Proofs',
          desc: 'Co-built and incubated Thailand TikTok creator IPs and brand test accounts from scratch—covering persona positioning, episodic hook formats, short-video conversion loops, and small-account viral testing.',
          metrics: ['108.7K Followers · 1.7M Likes', '4M / 2M Peak Views', '1K Account → 104.5K Viral', 'Thailand TikTok'],
          proofCards: [
            {
              img: 'proof-account-1.jpg',
              badge: 'CREATOR IP · 0→108.7K',
              stat: '108.7K Followers · 1.7M Likes',
              sub: 'Peak clips: 4M · 1.9M · 613.9K views'
            },
            {
              img: 'proof-account-2.jpg',
              badge: 'COMMERCE ACCOUNT · 2M HIT',
              stat: '10.3K Followers · 100.5K Likes',
              sub: 'Pinned hits: 2M · 750.4K views'
            },
            {
              img: 'proof-account-3.jpg',
              badge: 'BRAND ACCOUNT · VIRAL TEST',
              stat: '1,082 Followers · 4,557 Likes',
              sub: 'Small-account breakout: 104.5K views'
            }
          ],
          images: ['proof-account-1.jpg', 'proof-account-2.jpg', 'proof-account-3.jpg'],
          summary: 'Verified TikTok profile performance across two stages: Thailand MCN creator IP incubation & commerce growth (Accounts 01–02) and SEA brand viral short-video testing (Account 03).',
          points: [
            'Creator IP Incubation (Account 01): Scaled a Thai vertical creator account to 108.7K followers and 1.7M likes with serialized high-retention episodes reaching 4M, 1.9M, and 613.9K organic views plus active Showcase conversion.',
            'Commerce Account Growth (Account 02): Built a niche product-storytelling channel to 10.3K followers and 100.5K likes, generating pinned breakout clips at 2M and 750.4K views.',
            'Brand Small-Account Testing (Account 03): Validated rapid hook & angle iteration on a 1,082-follower brand account, breaking through to 104.5K views on a single pinned product video.'
          ]
        },
        {
          id: 'ops-analytics',
          plate: 'PLATE 05',
          year: '2025.10 – 2026.10',
          tag: 'DATA WORKSPACE · CO-BUILT TOOL',
          title: 'SEA Brand Operations Analytics Workspace (Co-Built)',
          desc: 'Co-designed an internal SEA brand-operations analytics & SOP hub with a colleague (engineering led by my teammate; I contributed business metric definitions, Thailand platform fee & co-funded voucher profit logic, Traffic/List conversion diagnostics, and 8 daily ops SOPs). Click to explore the interactive demo.',
          metrics: ['5-Stage Analytics Flow', 'Co-Voucher Profit Model', '8 Team SOPs', 'Co-Built Demo'],
          demoUrl: 'ops-analytics-en.html',
          artBadge: 'OPS OS · 5-STAGE BI & SOP HUB',
          artStats: [
            { num: '5 Modules', lbl: 'SKU · Profit · Card BI · Video · Ads' },
            { num: 'P&L Sim', lbl: 'Co-voucher vs non-voucher margin' },
            { num: '8 SOPs', lbl: 'Daily patrol, pricing & risk control' },
            { num: 'Co-Built', lbl: 'Business logic & SOPs by Juniper' }
          ],
          summary: 'Team-built analytics workspace unifying SKU mapping, THB profit modeling, Product Card BI, video/ad diagnostics, 8 operational SOPs, and structured daily logs.',
          points: [
            'Role clarity: Technical engineering was led by a colleague; I co-built the business logic, Thailand platform fee/voucher rules, diagnostic thresholds, and daily SOP adoption.',
            'Profit & voucher modeling: Mapped real TikTok Shop & Shopee fee breakdowns, co-funded voucher splits, return-rate adjustments, and breakeven ROAS checks.',
            'Traffic + List & creative diagnostics: Structured PID funnel tracking, low-VV noise filtering (<500), and 2s/6s ad retention alerts.',
            'Execution closure: Paired the analytics hub with 8 standardized SOPs and a daily auto-calculating logbook so insights turn directly into daily actions.'
          ]
        },
        {
          id: 'geo-europe-expo',
          plate: 'PLATE 06',
          year: '2025.05',
          tag: 'OVERSEAS EXHIBITION · ADMIN & LOGISTICS',
          title: 'The smarter E Europe 2025 — Overseas Exhibition Coordination (GEO)',
          desc: 'Supported end-to-end administrative preparation and cross-department coordination for Green Energy Origin’s booth (No. C3.320) at The smarter E Europe in Munich—covering delegation visas & travel itineraries, promotional collateral & sample shipping lists, exhibitor badges, and SAP/OA budget approvals.',
          metrics: ['Munich · Booth C3.320', 'Delegation Visas & Travel', 'Collateral & Logistics Prep', 'SAP / OA Budget Ops'],
          images: ['proof-geo-europe-expo.jpg'],
          summary: 'End-to-end administrative and logistics support for an international renewable energy exhibition in Europe during my internship at Green Energy Origin Technology (Jiangsu) Co., Ltd.',
          points: [
            'Delegation travel & visa coordination: Organized Schengen visa documentation, international flight bookings, Munich hotel arrangements, and daily delegation itineraries.',
            'Materials & exhibit logistics: Tracked brochure printing, booth giveaways, product sample packing lists, customs paperwork, and China-to-Europe shipment milestones.',
            'Vendor & organizer alignment: Coordinated exhibitor passes, booth build-up schedules, and on-site reception supply checklists across internal marketing teams and overseas booth contractors.',
            'Budget & post-event closure: Processed exhibition cost approvals, supplier payment milestones, and post-trip expense reconciliation through SAP and OA systems.'
          ]
        },
        {
          id: 'geo-annual-gala',
          plate: 'PLATE 07',
          year: '2024.12',
          tag: 'LARGE-SCALE EVENTS · 400+ ATTENDEES',
          title: '400+ Attendee Annual Gala & Company Culture Events (GEO)',
          desc: 'Coordinated planning and on-site execution for the 2024 SSAM & GEO Joint Annual Gala (400+ attendees) alongside seasonal holiday celebrations and team-building events—owning run-of-show timelines, vendor sourcing, stage & AV coordination, guest check-in, and post-event settlement.',
          metrics: ['400+ Attendees', 'Multi-Vendor Coordination', 'Stage & On-Site Ops', 'Holiday & Team Events'],
          images: ['proof-geo-gala-crowd.jpg', 'proof-geo-gala-stage.jpg'],
          summary: 'Full-cycle event administration from countdown schedules and supplier bidding to live stage operations and post-event reconciliation at Green Energy Origin.',
          points: [
            'Countdown planning & vendor sourcing: Managed event timelines and coordinated staging, lighting/AV, photography, catering, and gift suppliers to hit budget and quality targets.',
            'Program & on-site flow control: Supported host cue sheets, guest check-in, lucky-draw prize verification, stage transitions, and live contingency handling for 400+ attendees.',
            'Year-round employee engagement: Executed domestic holiday benefits, festival celebrations, and cross-department team-building activities with standardized admin checklists.'
          ]
        }
      ],

      // Chapter 02 · Career Chronicle + Field Snapshots
      folioJourney: 'CAREER CHRONICLE',
      journeyTitle: 'Experience',
      journeySub: 'Full details are available in my downloadable CV below.',
      timeline: [
        {
          period: 'Oct 2026 – Dec 2026',
          role: 'Project Execution Lead (0-to-1 Launch)',
          org: 'Thailand Cross-Border E-commerce & MCN Agency',
          desc: 'Independently led the 0-to-1 setup and milestone delivery of a Thailand TikTok Shop project, owning schedules, cost modeling, and 10-person China–Thailand team coordination. Mapped the 6-step creator workflow into a 233-creator Lark Base hub (6 automated flows, 50% first-batch conversion, 0 deposit), built an AI video pipeline (9× faster), and delivered bilingual SOPs for team handover.'
        },
        {
          period: 'Oct 2025 – Oct 2026',
          role: 'Brand Operations & Project Execution',
          org: 'SEA Brand Expansion Agency',
          desc: 'Coordinated brand owners, local Thai teams, and external partners across multi-brand SEA rollouts—delivering $300K+ cumulative GMV, 120%+ target achievement, and 3.5+ ROI. Standardized daily workflows into bilingual SOP playbooks and drove a 104.5K-view breakout on a 1K-follower brand account.'
        },
        {
          period: 'Oct 2024 – Jun 2025',
          role: 'HR, Administration & Event Execution (Intern)',
          org: 'Green Energy Origin Technology (Jiangsu) Co., Ltd.',
          desc: 'Planned and executed a 400+ attendee annual gala, company holiday/team-building events, and administrative coordination for The smarter E Europe (May 2025, Munich)—covering delegation visas, travel logistics, promotional materials, and vendor alignment. Managed recruitment tracking and cross-department approval flows via SAP & OA.'
        },
        {
          period: 'Sep 2021 – Jun 2025',
          role: 'B.A. in Archives Science (Management)',
          org: 'Yangzhou University',
          desc: 'Trained in information and organizational management, with three years of campus event planning and cross-department coordination—serving as a core organizer for the University Science & Arts Festival (First Prize for three consecutive years).'
        }
      ],
      fieldTitle: 'Cross-Border Payment BD & Bangkok Trade Expo (Jul – Sep 2026 · Part-Time)',
      fieldSub: 'On-site Bangkok trade expo reception, bilingual solution pitching, B2B lead generation, and merchant onboarding follow-through.',
      fieldSnapshots: [
        {
          img: 'proof-bd-expo.jpg',
          tag: 'BANGKOK TRADE EXPO · BD',
          title: 'Thailand–China Cross-Border Expo Booth',
          desc: 'On-site merchant outreach, bilingual solution pitching, and lead follow-up with local Thai teammates.'
        },
        {
          img: 'proof-bd-team.jpg',
          tag: 'CROSS-CULTURAL TEAM',
          title: 'Bangkok Cross-Border Payment Team Milestone',
          desc: 'Collaborating closely across Chinese and Thai teammates to move client onboarding and commercial workflows forward.'
        }
      ],

      // Chapter 03 · About & Casual 3D IP + Boss-Ready Notes
      folioAbout: 'PROFILE & INDEX CARDS',
      aboutTitle: 'Core Strengths & How I Work',
      aboutP1: 'Cross-industry experience spanning renewable energy, cross-border e-commerce, and cross-border payments, with strengths in end-to-end project management, large-scale event planning, business development, and cross-cultural team collaboration.',
      aboutP2: 'Fast to pick up new business models and drive complex initiatives independently—aligning internal and external stakeholders while combining digital tools and AI workflows to turn plans into measurable execution.',
      casualTag: 'Chapter 03 · Everyday Casual',
      casualNote: 'Off-duty in Bangkok: comfortable layers, iced coffee, and tinkering with useful tools.',
      skillFilters: [
        { id: 'all', label: 'All' },
        { id: 'ecom', label: 'E-commerce' },
        { id: 'ai', label: 'AI & Tools' },
        { id: 'ops', label: 'Ops & Languages' }
      ],
      skillGroups: [
        { id: 'ecom', label: 'SEA E-commerce & Creators', color: '#C97E5D', items: ['TikTok Shop / Shopee / Lazada', 'Creator IP Incubation', 'Creator Outreach & Seeding', 'Product Card Ads & ROI', 'Pricing & Margins', 'Short-Video Conversion'] },
        { id: 'ai', label: 'AI & Workflow Tools', color: '#6A9BC3', items: ['Automated Video Pipeline', 'AI Visual QA', 'Lark Base Automation (6 Flows)', 'SQLite Asset Indexing', 'Bilingual SOPs'] },
        { id: 'ops', label: 'Delivery, Events & Languages', color: '#8A7E72', items: ['China–Thailand Coordination', '400+ Gala & Event Planning', 'Holiday & Team-Building Events', 'Overseas Exhibition Logistics', 'BD & Cross-Border Payments', 'SAP / OA', 'Chinese · English · Thai'] }
      ],
      scrapbookNotes: [
        { pin: 'NOTE 01', title: '3 Languages in Motion', text: 'Native Chinese, working fluency in English, and ongoing 1-on-1 Thai lessons in Bangkok.' },
        { pin: 'NOTE 02', title: 'Systems Over Busywork', text: 'Whenever a team repeats the same manual work twice, I build a clean table or tool for it.' },
        { pin: 'NOTE 03', title: '400+ Gala & Cross-Border Expos', text: 'From 400+ attendee annual galas and holiday events to Thailand–China trade booths—comfortable owning end-to-end execution.' }
      ],

      // Chapter 04 · Off-Duty Scrapbook (Golf 3D IP + Travel 3D IP + Easter Eggs B & C)
      folioPlay: 'OFF-DUTY SCRAPBOOK',
      playTitle: 'Beyond the Desk',
      playSub: 'Golf and travel outside of work — drag either 3D character 360°.',
      camFront: 'Front',
      camCloseup: 'Face',
      camBack: 'Back',
      golfTag: 'WEEKEND · GOLF',
      golfTitle: 'Driving Range Focus',
      golfDesc: 'My favorite way to reset on Bangkok weekends. Good golf feels a lot like project delivery—clear target, steady rhythm.',
      golfBtn: 'Take a Swing ⛳',
      golfNotes: [
        'Hole-in-one! Clean mechanics beat rushing every time.',
        'Nice arc! Clear target first, smooth follow-through next.',
        'Weekend recharge complete—ready for Monday’s roadmap.'
      ],
      travelTag: 'EXPLORER · TRAVEL',
      travelTitle: 'Curious About Everywhere',
      travelDesc: 'Moved solo to Bangkok right out of university. Always curious about new cities, local markets, cameras, and cultures.',
      travelBtn: 'Launch Paper Plane ✈️',
      travelStops: ['Yangzhou', 'Bangkok', 'Next?'],
      travelNote: 'Paper plane cleared for takeoff—next destination could be your team.',

      // Chapter 05 · Contact & Polite CV Modal
      folioContact: 'CONTACT & CV',
      contactTitle: 'Let’s Talk',
      contactDesc: 'Based in Bangkok, open to full-time and long-term remote roles.',
      boundaryNote: 'Hiring, projects & business inquiries',
      btnOpenGate: 'Download CV (EN / CN PDF)',
      btnCopyEmail: 'Copy Gmail · juniperzhu50@gmail.com',
      footerCopy: '© 2026 JUNIPER · Bangkok · Personal Lookbook',
      dockTop: 'Cover',
      dockWorks: 'Projects',
      dockJourney: 'Exp',
      dockPlay: '3D',
      dockContact: 'CV',
      modalClose: 'Close ✕',
      toastCopied: 'Copied: juniperzhu50@gmail.com',

      gateKicker: 'CURRICULUM VITAE',
      gateTitle: 'Leave your details to download my CV',
      gateBanner: 'Welcome for full-time opportunities, projects, and business inquiries. Share your contact info below to unlock both EN & CN PDFs.',
      gatePurposeLabel: 'Topic',
      gatePurposes: [
        { id: 'hiring', label: 'Hiring' },
        { id: 'project', label: 'Project' },
        { id: 'business', label: 'Collaboration' }
      ],
      gateNameLabel: 'Your Name *',
      gateNamePh: 'Your name',
      gateOrgLabel: 'Company / Team *',
      gateOrgPh: 'Company or team name',
      gateEmailLabel: 'Email *',
      gateEmailPh: 'name@company.com',
      gateDetailLabel: 'Short Note (Optional)',
      gateDetailPh: 'Optional — feel free to mention a role, location, or collaboration idea…',
      gateSubmit: 'Download CV (EN / CN PDF)',
      gateErrEmpty: 'Please enter your name, company/team, and a valid email address.',
      gateSuccessTitle: '✓ Resumes Ready',
      gateSuccessDesc: 'Open either PDF below, or click the button to send your note straight to my Gmail.',
      btnDlCN: 'Chinese CV (PDF)',
      btnDlEN: 'English CV (PDF)',
      btnSendMail: 'Send Note to JUNIPER’s Gmail'
    },

    zh: {
      pageTitle: 'JUNIPER · 朱依萍 个人画册',
      brandName: 'JUNIPER · 朱依萍',
      navWorks: '代表项目',
      navJourney: '过往经历',
      navAbout: '关于与能力',
      navPlay: '生活彩蛋',
      navContact: '联系',
      navResume: '拿简历',

      coverEdition: '个人画册 · EDITION 01',
      coverCity: '曼谷 · 2026',
      heroStatus: '曼谷 · 看全职 / 长期远程机会',
      heroTitle: '<span class="soft-gradient">JUNIPER</span><br />朱依萍',
      heroDesc: '常驻曼谷，正在看新的长期机会。深耕项目落地执行、业务流程与 SOP 梳理、400+ 人大型活动与海外展会统筹，以及中泰跨团队协作；擅长结合 Lark Base 自动化与 AI 工具把复杂事项跑成清晰闭环。',
      heroBtnWorks: '看代表项目 ↓',
      heroBtnResume: '获取简历 CV',
      heroBtnPlay: '逛生活彩蛋',
      heroModelTag: 'Chapter 00 · 职场形象',
      heroModelHint: '360° · 拖动旋转',
      heroQuote: '白衬衫、电脑和清晰排期——习惯把想法直接跑成结果。',

      stampTitle: '曼谷手账章',
      stampSub: '点一下盖章',
      stampLines: [
        '曼谷常驻 · 开放全职与长期远程机会',
        '中英双语工作 · 持续一对一学习泰语中',
        '233 位达人自动化台账 · AI 剪辑流水线 · 4M 爆款起号实证',
        '关注运营、项目管理、品牌及 BD 岗位'
      ],

      folioWorks: '精选项目与实证 · PLATES',
      worksTitle: '代表项目与实战成果',
      worksSub: '',
      btnReadDetail: '看详细拆解',
      btnOpenDemo: '打开交互 Demo ↗',
      btnZoomHint: '点击图片可放大查看',
      works: [
        {
          id: 'video-pipeline',
          plate: 'PLATE 01',
          year: '2026.10 – 2026.12',
          tag: 'AI 提效 · 双语工作台',
          title: 'AI 短视频自动剪辑流水线',
          desc: '以前多账号剪片、排查素材全靠人肉盯，一条排片要 6–9 分钟。我搭了一套自动入库、分镜、AI 查红线到自动排片渲染的流程，并做了中泰双语网页工作台，首日给 4 个号出了 21 条片，排片缩到 1 分钟内。',
          metrics: ['首日 21 条成片', '排片提速 9×', '1,225 项测试', '$0.006/镜头筛查'],
          demoUrl: 'video-pipeline-cn.html',
          images: ['demo-workspace-accounts.png', 'demo-video-library.png'],
          summary: '拆成 8 个独立模块跑通，运营在网页端传原片、取成片、填发布链接就行，人工只看最后风格。',
          points: [
            '原片按哈希自动去重入库并切分镜头，硬盘断开也能断点续跑。',
            '本地 OCR 加云端视觉模型查他牌、人脸和外文字幕，单镜头成本压在 $0.006。',
            '按规则自动混剪排片（6–9 分钟缩到 40–60 秒），还能导出 CapCut 工程微调。',
            '写了 1,225 项自动化测试，每次改动跑通再上线。'
          ]
        },
        {
          id: 'tk-opshub',
          plate: 'PLATE 02',
          year: '2026.12',
          tag: '美区达人工作台 · 多店自动化',
          title: 'TK OpsHub · TikTok 美区多店达人运营工作台',
          desc: '面向 TikTok Shop 美区双店场景搭建的一体化达人运营工作台，打通跨时区每日待办分流、AI 双向翻译达人收件箱、图文合作批量去重发图（555 邀约 → 46 已发素材）、分产品证据评分、142 条回片纳管及 11 项定时/常驻巡检任务。',
          metrics: ['美区双店 · 142 条回片', '555→46 图文去重漏斗', '129 组分产品评分', '11 项自动化 · 5 分钟巡检'],
          demoUrl: 'tk-opshub-cn.html',
          images: [
            'tk-opshub-01-home.jpg',
            'tk-opshub-02-inbox.jpg',
            'tk-opshub-03-photo-collabs.jpg',
            'tk-opshub-04-scoring.jpg',
            'tk-opshub-05-content.jpg',
            'tk-opshub-06-automation.jpg'
          ],
          summary: '将多店样品审单、双语私信、图文素材去重配发、分产品达人评估、回片匹配与 11 项自动化巡检收敛至同一套 Web 工作台，兼顾批量吞吐效率与人工终审安全。',
          points: [
            '主理人多店分流首页：实时追踪 48 小时内到期样品 175 份（24h 内 127 份）、联盟待回复 46 条、Brief 待处理 27 项与签收满 7 天未回片 13 条，并行展示一店（76 合作）与二店（13 合作）进度。',
            '双语达人收件箱：达人英文私信自动中译，内置 4 类快捷回复草稿模板并支持中文一键译成地道英文，审核后手动发送；右侧同步展示历史 GMV（$233.50）、履约率（31.83%）与样品申请。',
            'SPU-01 图文合作与素材去重池：完整跑通 555 邀约 → 73 回复 → 47 同意收图 → 46 已发素材漏斗，素材中心（15 组可分配 / 42 组已分配）严格按“每人一组”去重配发。',
            '分产品评分与 11 项自动化巡检：按“店铺 × 达人 × 商品”追踪 129 组记录并采用“缺数据不扣分”动态分母算法；自动化中心每 5 分钟巡检样品、邮箱、飞书监听、广告码、Brief 与双店经营数据同步。'
          ]
        },
        {
          id: 'influencer-ops',
          plate: 'PLATE 03',
          year: '2026.10 – 2026.12',
          tag: '达人自动化 · LARK BASE',
          title: '达人营销自动化工作台（Lark Base）',
          desc: '面向 10 人中泰团队搭建的 Lark Base 达人协作系统，已沉淀 233 位在库达人与 235 条合作记录。推进 71 位首轮试点（31 付费 + 40 纯佣）并配置 6 套自动化工作流，首批上线视频出单率达 50%，同时用“不付定金 + 先看效果再买版权/gencode”把控投放风控。',
          metrics: ['233 位达人 · 235 条记录', '首批出单率 50%', '6 套自动化流 · 10 人团队', '71 位试点 · 不付定金风控'],
          demoUrl: 'influencer-ops-cn.html',
          artBadge: 'LARK BASE · 6 套自动化 · 10 人中泰团队',
          artStats: [
            { num: '233 / 235', lbl: '在库达人与合作记录' },
            { num: '50% 出单率', lbl: '首批上线 8 条即出单 4 条' },
            { num: '6 套自动化', lbl: '19:00 催交 / CEO 周报 / AI 泰译中' },
            { num: '0 定金风控', lbl: '发片看效果再买版权与 gencode' }
          ],
          summary: '把原本散在 LINE 聊天和零碎表格里的达人建联、工厂寄样、催交排期与版权采买收口到同一套 Lark Base 中台，让中泰 10 人团队进度透明、风控前置。',
          points: [
            '真实规模与试点分层：沉淀 233 位达人与 235 条合作记录；71 位首轮试点拆分为 31 付费（预算 ฿60,000 + 1% 佣金）与 40 纯佣（5% 佣金），确认合作完整建档 57 条。',
            '早期转化验证：首批上线 8 条达人视频即跑出 4 条出单（出单率 50%），上线首周预计累计交付 21 条内容。',
            '6 套 Lark 自动化工作流（覆盖 10 人团队）：自动关联跟进员工、每日 19:00 自动催交、CEO 周报自动汇总、风险升级一键确认、PM 协助即时响应、以及 AI 泰译中自动翻译。',
            '防踩坑风控机制：TikTok Handle 主键查重与脏数据拦截、工厂寄件表一键导出；全程不付定金，等发片验证自然流量和出单后再采买版权（฿1,000–฿5,000）或 Spark Ads gencode（฿0–฿1,500）。'
          ]
        },
        {
          id: 'tiktok-incubation',
          plate: 'PLATE 04',
          year: '2025.10 – 2026.12',
          tag: '账号孵化 · 达人 IP 起号',
          title: '泰国 TikTok 账号与达人 IP 孵化带货',
          desc: '参与泰国本土达人 IP 孵化、垂类账号起号带货与品牌小号爆款测品，覆盖人设定位、连续剧式脚本结构、挂车转化与多角度内容测试。',
          metrics: ['单号 108.7K 粉 · 1.7M 赞', '单条最高 4M / 2M 播放', '1K 小号跑出 104.5K 爆款', '泰国 TikTok 实战'],
          proofCards: [
            {
              img: 'proof-account-1.jpg',
              badge: '达人 IP 孵化 · 108.7K 粉',
              stat: '108.7K 粉丝 · 1.7M 获赞',
              sub: '单条播放 4M / 1.9M / 613.9K'
            },
            {
              img: 'proof-account-2.jpg',
              badge: '起号带货 · 2M 爆款',
              stat: '10.3K 粉丝 · 100.5K 获赞',
              sub: '置顶爆款 2M / 750.4K 播放'
            },
            {
              img: 'proof-account-3.jpg',
              badge: '品牌期小号 · 爆款测试',
              stat: '1,082 粉丝 · 4,557 获赞',
              sub: '小号单条跑出 104.5K 播放'
            }
          ],
          images: ['proof-account-1.jpg', 'proof-account-2.jpg', 'proof-account-3.jpg'],
          summary: '涵盖泰国 MCN 时期参与孵化的 2 个达人/带货账号（最高单条 4M、2M 播放）及东南亚品牌出海时期的品牌内容测品小号（1K 粉跑出 104.5K 爆款）。',
          points: [
            '达人 IP 孵化（账号 01）：参与泰国本土垂类达人账号策划与系列化内容推进，账号累计 108.7K 粉丝、1.7M 获赞，连续跑出 4M、1.9M、613.9K 播放量并挂 Showcase 橱窗带货。',
            '起号带货转化（账号 02）：围绕细分垂类强反差场景做系列化短视频起号，沉淀 10.3K 粉丝、100.5K 获赞，置顶视频分别拿到 2M 与 750.4K 播放。',
            '品牌期小号爆款测品（账号 03）：在 1,082 粉的新号阶段快速验证内容钩子与痛点角度，单条置顶视频突破 104.5K 播放量。'
          ]
        },
        {
          id: 'ops-analytics',
          plate: 'PLATE 05',
          year: '2025.10 – 2026.10',
          tag: '数据分析工具 · 参与搭建',
          title: '东南亚品牌运营数据分析与 SOP 工作台（参与搭建）',
          desc: '在东南亚品牌出海团队期间与同事协作搭建的运营分析工作台（同事主导技术开发，本人深度参与经营口径梳理、泰国平台扣点与共资券利润模型校验、商品卡/素材诊断指标设计及 8 套日常 SOP 落地）。点击下方按钮可直接体验交互 Demo。',
          metrics: ['5 大分析链路', '共资券利润模型', '8 套标准 SOP', '参与搭建 · 交互 Demo'],
          demoUrl: 'ops-analytics-cn.html',
          artBadge: 'OPS OS · 5 步数据分析与 SOP 工作台',
          artStats: [
            { num: '5 大模块', lbl: 'SKU / 利润 / 商品卡 / 视频 / 素材' },
            { num: '共资券测算', lbl: '实时对比补贴前后净利与 ROAS' },
            { num: '8 套 SOP', lbl: '巡检 / 巡价 / 复盘 / 履约风控' },
            { num: '参与搭建', lbl: '业务口径、利润逻辑与 SOP 落地' }
          ],
          summary: '团队协作搭建的一站式东南亚品牌运营工作台，把原本分散在多张 Excel 里的利润测算、商品卡 BI、视频素材归因与每日巡检收口到同一套流程中。',
          points: [
            '真实分工说明：系统前端与技术开发由同事主导，本人深度参与业务指标定义、泰国平台真实扣点与共资券利润逻辑校验，以及团队日常落地推进。',
            '利润与共资券测算：串联目标 GMV、退货率、平台扣点、达人佣金与共资券补贴口径，一键对比使用/不使用共资券的净利润与保本 ROAS。',
            '商品卡与素材诊断：合并 Traffic 与 List 转化漏斗，设置低播剔除（VV < 500）与 2s/6s 完播率诊断，快速识别爆品与高消耗低转化预警。',
            '执行闭环沉淀：配套 8 套日常 SOP 知识库与自动计算达成率/AOV/ROAS 的结构化运营日报，让数据直接变成每日动作。'
          ]
        },
        {
          id: 'geo-europe-expo',
          plate: 'PLATE 06',
          year: '2025.05',
          tag: '海外展会筹办 · 行政与跨境统筹',
          title: '2025 欧洲智慧能源博览会海外展会协同筹办（GEO）',
          desc: '在绿能起源科技（GEO）实习期间，协同统筹 2025 年 5 月德国慕尼黑欧洲智慧能源博览会（The smarter E Europe，展位号 C3.320）行政筹备工作，覆盖参展团签证与机酒行程安排、海外宣传物料与展品装箱物流跟进、展商证件核对及 SAP / OA 预算审批归档。',
          metrics: ['德国慕尼黑 · C3.320 展位', '参展团签证与机酒行程', '物料装箱与跨境物流跟进', 'SAP / OA 预算审批'],
          images: ['proof-geo-europe-expo.jpg'],
          summary: '围绕国际新能源大型展会开展全流程行政协同支持，确保参展团队出境行程顺畅、展位物料按期抵欧及费用流程合规闭环。',
          points: [
            '参展团跨境行程与签证统筹：整理参展高管及业务团队申根签证材料清单，协调国际机票、慕尼黑酒店预订及每日参展行程表编排。',
            '展品与宣传物料落地：核对多语种产品手册、商务伴手礼及样机装箱清单，配合报关资料整理并追踪国内至欧洲的物流清关节点。',
            '跨部门与搭建进度对齐：联动内部市场部、海外搭建商及主办方，核对参展证/搭建证名单、现场接待物资清单及布展时间节点。',
            '费用台账与行后归档：通过 SAP 与 OA 系统推进展会预算审批、供应商付款节点跟进及参展团行后差旅费用报销归档。'
          ]
        },
        {
          id: 'geo-annual-gala',
          plate: 'PLATE 07',
          year: '2024.12',
          tag: '大型活动统筹 · 400+ 人规模',
          title: '400+ 人大型企业年会与企业文化活动落地（GEO）',
          desc: '在绿能起源科技（GEO）实习期间，核心参与统筹 2024 年 SSAM & GEO 联合年终盛典（400+ 人规模）及多场国内大小节日与员工团建活动，负责活动倒排期、舞美/餐饮/摄影等多方供应商对接、现场动线与签到调度及行后费用结算。',
          metrics: ['400+ 人联合盛典', '多方供应商比价协调', '舞台动线与现场调度', '节日与团建全覆盖'],
          images: ['proof-geo-gala-crowd.jpg', 'proof-geo-gala-stage.jpg'],
          summary: '覆盖从前期方案倒排期、供应商招标比价、物料制作到活动当天 400+ 人现场执行与行后复盘归档的完整行政活动闭环。',
          points: [
            '倒排期与供应商统筹：协助制定年会总排期表，对接舞美搭建、灯光音响、摄影摄像、餐饮茶歇及抽奖礼品等多家供应商把控交付与预算。',
            '节目衔接与现场秩序调度：统筹嘉宾签到引导、抽奖物资核对、舞台上下场衔接及现场突发状况应急支持，保障 400+ 人活动零失误收官。',
            '常态化企业文化活动：同步承担公司国内大小节日福利策划、季度员工团建及日常行政活动执行，沉淀可复用活动检查清单。'
          ]
        }
      ],

      folioJourney: '职业脉络 · CHRONICLE',
      journeyTitle: '过往经历',
      journeySub: '完整经历与项目细节，可直接在文末下载中英文简历。',
      timeline: [
        {
          period: '2026.10 – 2026.12',
          role: '项目落地负责人（0→1 筹建交付）',
          org: '泰国跨境电商及 MCN 机构',
          desc: '独立推进泰国项目从零筹建与阶段交付，负责进度排期、成本测算及 10 人中泰团队日常分工协调。梳理达人建联至核销 6 步全链路，搭建 233 位达人 Lark Base 自动化中台（6 套自动化流、0 定金风控、首批出单率 50%）与 AI 短视频流水线（排片提速 9×），沉淀双语 SOP 平稳交接团队。'
        },
        {
          period: '2025.10 – 2026.10',
          role: '品牌运营与项目执行',
          org: '东南亚品牌出海营销公司',
          desc: '协同品牌方、泰国本地团队与外部合作方推进多品牌东南亚落地执行，累计 GMV 超 30 万美元、目标达成率 120%+、ROI 3.5+。梳理上架、活动、履约与售后日常链路并沉淀运营白皮书与双语 SOP，在品牌小号阶段跑出单条 104.5K 播放爆款。'
        },
        {
          period: '2024.10 – 2025.06',
          role: '人力资源、行政与大型活动执行（实习）',
          org: '绿能起源科技（江苏）有限公司',
          desc: '核心统筹 400+ 人大型企业年会、多场节日团建活动，并协同筹办 2025 年 5 月欧洲智慧能源博览会（德国慕尼黑，展位 C3.320）行政事务（签证机酒行程、物料物流、供应商对接及 SAP/OA 预算审批）。同时负责全流程招聘跟进、员工档案管理与行政 SOP 标准化。'
        },
        {
          period: '2021.09 – 2025.06',
          role: '档案学（管理方向）本科',
          org: '扬州大学',
          desc: '具备信息管理与组织管理专业背景，拥有三年校园活动策划、组织执行及跨部门协调经验，连续三年作为核心成员参与校科技文化艺术节并获一等奖。'
        }
      ],
      fieldTitle: '跨境支付商务拓展与曼谷展会（2026.07 – 2026.09 · 兼职）',
      fieldSub: '负责曼谷中泰贸易展会现场接待、中英双语方案沟通、B2B 商户线索开发与开户跟进。',
      fieldSnapshots: [
        {
          img: 'proof-bd-expo.jpg',
          tag: '曼谷展会一线 · BD',
          title: '中泰跨境贸易展会现场拓展',
          desc: '与泰国本土同事共同负责展位客户接待、中英双语方案沟通及潜在商户线索跟进。'
        },
        {
          img: 'proof-bd-team.jpg',
          tag: '中泰跨文化协作',
          title: '跨境支付业务团队协作留影',
          desc: '深度融入中泰多语言办公环境，高效衔接商务拓展、客户需求评估与业务流程落地。'
        }
      ],

      folioAbout: '个人介绍 · PROFILE',
      aboutTitle: '个人核心竞争力与介绍',
      aboutP1: '拥有新能源、跨境电商及跨境支付行业经验，擅长项目统筹、大型活动策划、商务拓展与跨文化团队协作。',
      aboutP2: '能够快速理解新业务，独立推进复杂项目，协调内外部资源，并结合数字化工具与 AI 技术优化业务流程，实现从策划到执行的完整闭环。',
      casualTag: 'Chapter 03 · 曼谷日常',
      casualNote: '下班后的松弛感：舒服的穿搭、冰拿铁，和顺手折腾好用的效率工具。',
      skillFilters: [
        { id: 'all', label: '全部' },
        { id: 'ecom', label: '电商与达人' },
        { id: 'ai', label: 'AI 与工具' },
        { id: 'ops', label: '协作与语言' }
      ],
      skillGroups: [
        { id: 'ecom', label: '东南亚电商与达人', color: '#C97E5D', items: ['TikTok Shop / Shopee / Lazada', '达人 IP 孵化与起号', '达人建联与寄样', '商品卡广告与 ROI', '定价与利润测算', '短视频转化'] },
        { id: 'ai', label: 'AI 与自动化工具', color: '#6A9BC3', items: ['短视频自动剪辑流程', 'AI 视觉查红线', 'Lark Base 6 套自动化', 'SQLite 素材管理', '中泰双语 SOP'] },
        { id: 'ops', label: '项目协作、活动与语言', color: '#8A7E72', items: ['中泰跨团队推进', '400+人年会与多活动策划', '节日活动与团建统筹', '海外展会物料与现场', 'BD 与跨境支付沟通', 'SAP / OA', '中文 · 英语 · 泰语'] }
      ],
      scrapbookNotes: [
        { pin: '手账 01', title: '三语切换中', text: '中文母语、英语作为工作语言，目前也在曼谷持续一对一学泰语。' },
        { pin: '手账 02', title: '把重复工作做成工具', text: '遇到团队反复耗时间的琐碎流程，喜欢直接搭系统或脚本一次性理顺。' },
        { pin: '手账 03', title: '400+ 人年会与跨国展会执行', text: '统筹过 400+ 人企业年会、多场节日团建与海外展会现场，习惯把复杂现场拆成清晰排期稳妥落地。' }
      ],

      folioPlay: '生活彩蛋 · OFF-DUTY',
      playTitle: '工作之外的曼谷日常',
      playSub: '工作之外的高尔夫与旅行，两只 3D 形象均可 360° 拖动查看。',
      camFront: '正面',
      camCloseup: '特写',
      camBack: '背面',
      golfTag: '周末彩蛋 · 高尔夫',
      golfTitle: '在球场找回专注与节奏',
      golfDesc: '周末很喜欢去曼谷练习场挥杆。打球和推项目有点像——先瞄准目标，再把每个动作练稳。',
      golfBtn: '轻挥一杆 ⛳',
      golfNotes: [
        '漂亮进洞！稳住动作，比盲目发力更有效。',
        '落点很正！先看清目标，再干脆利落收杆。',
        '周末电量已回满，下周继续高效推进项目。'
      ],
      travelTag: '探索欲 · 旅行',
      travelTitle: '对没去过的地方永远好奇',
      travelDesc: '毕业后一个人来到曼谷工作生活，喜欢背着相机逛不同城市，也能在陌生环境里很快扎根。',
      travelBtn: '放飞纸飞机 ✈️',
      travelStops: ['扬州', '曼谷', '下一站？'],
      travelNote: '纸飞机已起飞——下一站说不定就是你的团队。',

      folioContact: '联系与简历 · CONTACT',
      contactTitle: '联系我',
      contactDesc: '常驻曼谷，开放全职与长期远程机会。',
      boundaryNote: '欢迎招聘沟通、项目合作与业务交流',
      btnOpenGate: '获取中 / 英文简历 CV',
      btnCopyEmail: '复制 Gmail · juniperzhu50@gmail.com',
      footerCopy: '© 2026 JUNIPER · 朱依萍 · Bangkok',
      dockTop: '封面',
      dockWorks: '项目',
      dockJourney: '经历',
      dockPlay: '彩蛋',
      dockContact: '简历',
      modalClose: '关闭 ✕',
      toastCopied: '已复制邮箱：juniperzhu50@gmail.com',

      gateKicker: 'CURRICULUM VITAE',
      gateTitle: '留下联系信息，即可获取简历',
      gateBanner: '欢迎招聘沟通、项目合作与业务交流，留下基本信息后即可直接下载中英文 PDF。',
      gatePurposeLabel: '联系事由',
      gatePurposes: [
        { id: 'hiring', label: '岗位招聘' },
        { id: 'project', label: '项目合作' },
        { id: 'business', label: '业务交流' }
      ],
      gateNameLabel: '您的称呼 *',
      gateNamePh: '怎么称呼您',
      gateOrgLabel: '公司 / 团队 *',
      gateOrgPh: '所在公司或团队',
      gateEmailLabel: '联系邮箱 *',
      gateEmailPh: 'name@company.com',
      gateDetailLabel: '补充说明（选填）',
      gateDetailPh: '如有意向岗位、地点或合作方向，欢迎简短留言（也可直接留空）…',
      gateSubmit: '获取中 / 英文简历 PDF',
      gateErrEmpty: '请填写您的称呼、公司/团队以及有效邮箱。',
      gateSuccessTitle: '✓ 简历已准备好',
      gateSuccessDesc: '可以直接打开或下载中英文 PDF，也可以点下方按钮一键发送邮件到我 Gmail。',
      btnDlCN: '中文简历 PDF',
      btnDlEN: 'English CV PDF',
      btnSendMail: '一键发 Gmail 给 JUNIPER'
    },

    th: {
      pageTitle: 'JUNIPER · พอร์ตโฟลิโอ',
      brandName: 'JUNIPER · 朱依萍',
      navWorks: 'ผลงาน',
      navJourney: 'ประสบการณ์',
      navAbout: 'เกี่ยวกับฉัน',
      navPlay: 'ไลฟ์สไตล์',
      navContact: 'ติดต่อ',
      navResume: 'เรซูเม่',

      coverEdition: 'พอร์ตโฟลิโอฉบับส่วนตัว · 01',
      coverCity: 'กรุงเทพฯ · 2026',
      heroStatus: 'กรุงเทพฯ · เปิดรับงานประจำและงานทางไกล',
      heroTitle: '<span class="soft-gradient">JUNIPER</span>',
      heroDesc: 'พำนักอยู่ในกรุงเทพฯ และกำลังมองหาโอกาสงานระยะยาว เชี่ยวชาญการขับเคลื่อนโปรเจกต์และการลงมือทำจริง การวางระบบเวิร์กโฟลว์และ SOP การจัดอีเวนต์ขนาดใหญ่และนิทรรศการต่างประเทศ รวมถึงการประสานงานทีมไทย-จีนด้วย Lark Base และเครื่องมือ AI',
      heroBtnWorks: 'ดูผลงานเด่น ↓',
      heroBtnResume: 'ดาวน์โหลดเรซูเม่',
      heroBtnPlay: 'มุมไลฟ์สไตล์ 3D',
      heroModelTag: 'บทที่ 00 · ลุคทำงาน',
      heroModelHint: '360° · ลากหมุน',
      heroQuote: 'เชิ้ตขาว แล็ปท็อป และแผนงานที่ชัดเจน พร้อมเปลี่ยนแผนให้เป็นผลลัพธ์จริง',

      stampTitle: 'ตราประทับกรุงเทพฯ',
      stampSub: 'แตะเพื่อประทับตรา',
      stampLines: [
        'พำนักในกรุงเทพฯ · เปิดรับงานประจำและรีโมท',
        'ทำงานด้วยภาษาจีนและภาษาอังกฤษ พร้อมเรียนภาษาไทยต่อเนื่อง',
        'ระบบครีเอเตอร์ 233 ราย · ระบบตัดต่อ AI · ผลงานปั้นคลิปสูงสุด 4M วิว',
        'เปิดรับตำแหน่งด้าน E-commerce, PM, Brand และ BD'
      ],

      folioWorks: 'ผลงานคัดสรรและผลลัพธ์จริง',
      worksTitle: 'ผลงานระบบและผลลัพธ์จากงานจริง',
      worksSub: '',
      btnReadDetail: 'ดูรายละเอียด',
      btnOpenDemo: 'เปิดดูเดโม ↗',
      btnZoomHint: 'แตะที่ภาพเพื่อขยายใหญ่',
      works: [
        {
          id: 'video-pipeline',
          plate: 'PLATE 01',
          year: '2026.10 – 2026.12',
          tag: 'ระบบ AI · เว็บแอปสองภาษา',
          title: 'ระบบตัดต่อวิดีโอสั้นอัตโนมัติด้วย AI',
          desc: 'พัฒนาเวิร์กโฟลว์ตัดต่อแบบครบวงจรสำหรับทีมที่มีหลายบัญชี TikTok ลดเวลาจัดเรียงคลิปจาก 6–9 นาทีเหลือเพียง 40–60 วินาที พร้อมเว็บแอปสองภาษา (จีน/ไทย) ส่งมอบได้ 21 คลิปในวันแรกที่เปิดใช้งาน',
          metrics: ['ส่งมอบ 21 คลิปวันแรก', 'จัดคิวเร็วขึ้น 9 เท่า', 'ทดสอบอัตโนมัติ 1,225 รายการ', 'ต้นทุน AI $0.006/ช็อต'],
          demoUrl: 'video-pipeline-en.html',
          images: ['demo-workspace-accounts.png', 'demo-video-library.png'],
          summary: 'แบ่งการทำงานออกเป็น 8 โมดูลอัตโนมัติ ตั้งแต่เช็กไฟล์ซ้ำ แยกช็อต ตรวจโลโก้คู่แข่ง จัดเรียงคลิป ไปจนถึงส่งออกไฟล์ CapCut',
          points: [
            'ตรวจไฟล์ซ้ำด้วยแฮชและตัดแบ่งช็อตอัตโนมัติ พร้อมระบบทำงานต่อจากจุดเดิมได้หากการเชื่อมต่อสะดุด',
            'ใช้ OCR ร่วมกับ AI Vision คัดกรองโลโก้แบรนด์อื่น ใบหน้า และข้อความแปลกปลอม ด้วยต้นทุนเพียง $0.006 ต่อช็อต',
            'จัดเรียงฟุตเทจตามกฎอัตโนมัติ ลดเวลาจาก 6–9 นาทีเหลือ 40–60 วินาที และส่งออกเป็นโปรเจกต์ CapCut ได้ในคลิกเดียว',
            'มีชุดทดสอบอัตโนมัติ 1,225 รายการ คุมคุณภาพทุกครั้งก่อนอัปเดตระบบ'
          ]
        },
        {
          id: 'tk-opshub',
          plate: 'PLATE 02',
          year: '2026.12',
          tag: 'TIKTOK SHOP US · ระบบบริหารครีเอเตอร์หลายร้าน',
          title: 'TK OpsHub · เวิร์กเบนช์บริหารครีเอเตอร์หลายร้าน TikTok Shop US',
          desc: 'ระบบปฏิบัติการบริหารครีเอเตอร์สำหรับร้านค้า TikTok Shop สหรัฐฯ 2 ร้านในหน้าเดียว รวมแดชบอร์ดจัดลำดับงานข้ามเขตเวลา กล่องข้อความสองภาษาพร้อมแปลอัตโนมัติและตรวจทานก่อนส่ง ระบบส่งภาพแบบไม่ซ้ำ (เชิญ 555 ราย ส่งชุดภาพ 46 ราย) ระบบให้คะแนนครีเอเตอร์รายสินค้า และงานอัตโนมัติ 11 ชุดที่ตรวจเช็กทุก 5 นาที',
          metrics: ['2 ร้านค้า US · 142 คลิปส่งมอบ', 'ฟันเนลภาพ 555 → 46 ราย', 'คะแนนรายสินค้า 129 คู่', 'งานอัตโนมัติ 11 ชุด · รอบ 5 นาที'],
          demoUrl: 'tk-opshub-en.html',
          images: [
            'tk-opshub-01-home.jpg',
            'tk-opshub-02-inbox.jpg',
            'tk-opshub-03-photo-collabs.jpg',
            'tk-opshub-04-scoring.jpg',
            'tk-opshub-05-content.jpg',
            'tk-opshub-06-automation.jpg'
          ],
          summary: 'รวมการจัดลำดับงานประจำวัน กล่องข้อความครีเอเตอร์สองภาษา คลังภาพกันซ้ำ การประเมินครีเอเตอร์รายสินค้า การจับคู่คลิปส่งมอบ และงานซิงก์อัตโนมัติ 11 รายการไว้ในเว็บแอปเดียว',
          points: [
            'ศูนย์จัดลำดับงานหลายร้าน: ติดตามคำขอสินค้าตัวอย่างใกล้หมดอายุใน 48 ชม. 175 รายการ (ใน 24 ชม. 127 รายการ) แชตพันธมิตรรอตอบ 46 รายการ บรีฟรอส่ง 27 รายการ และงานรับของเกิน 7 วันยังไม่ส่งคลิป 13 รายการ ครอบคลุมทั้งร้านที่ 1 (76 ดีล) และร้านที่ 2 (13 ดีล)',
            'กล่องข้อความครีเอเตอร์สองภาษา: แปลข้อความภาษาอังกฤษเป็นจีนอัตโนมัติ พร้อมเทมเพลตร่างข้อความด่วน 4 แบบ แปลคำตอบเป็นภาษาอังกฤษที่เป็นธรรมชาติ และให้ทีมตรวจสอบก่อนกดส่ง พร้อมแสดงยอด GMV ($233.50) และอัตราการส่งมอบงาน (31.83%) ข้างแชต',
            'ฟันเนลความร่วมมือภาพและคลังสื่อกันซ้ำ: บริหารยอดเชิญ 555 ราย ตอบกลับ 73 ราย ตกลงรับภาพ 47 ราย และส่งชุดภาพแล้ว 46 ราย โดยมีคลังสื่อกลาง (พร้อมใช้ 15 ชุด จ่ายแล้ว 42 ชุด) กำหนด 1 ชุดต่อครีเอเตอร์เพื่อป้องกันภาพซ้ำ',
            'ระบบคะแนนรายสินค้าและงานอัตโนมัติ 11 ชุด: ประเมินผลระดับร้านค้า × ครีเอเตอร์ × สินค้า 129 คู่ด้วยตัวหารแบบยืดหยุ่นที่ไม่หักคะแนนเมื่อข้อมูลยังไม่ครบ พร้อมรันงานซิงก์และมอนิเตอร์ 11 ชุดทุก 5 นาที'
          ]
        },
        {
          id: 'influencer-ops',
          plate: 'PLATE 03',
          year: '2026.10 – 2026.12',
          tag: 'บริหารครีเอเตอร์ · LARK BASE อัตโนมัติ',
          title: 'ระบบจัดการงานอินฟลูเอนเซอร์อัตโนมัติ (Lark Base)',
          desc: 'ออกแบบระบบ Lark Base กลางสำหรับทีมไทย-จีน 10 คน รวบรวมฐานครีเอเตอร์ 233 รายและประวัติร่วมงาน 235 รายการ ขับเคลื่อนเฟสทดลอง 71 ราย (แบบมีค่าจ้าง 31 + คอมมิชชันล้วน 40) พร้อมเวิร์กโฟลว์อัตโนมัติ 6 ชุด ทำให้วิดีโอล็อตแรกปิดยอดขายได้ 50% โดยไม่ต้องจ่ายมัดจำล่วงหน้า',
          metrics: ['ครีเอเตอร์ 233 ราย · 235 รายการ', 'ล็อตแรกปิดการขาย 50%', 'ระบบอัตโนมัติ 6 ชุด · ทีม 10 คน', 'คุมความเสี่ยงไม่จ่ายมัดจำ'],
          demoUrl: 'influencer-ops-en.html',
          artBadge: 'LARK BASE · ระบบอัตโนมัติ 6 ชุด · ทีม 10 คน',
          artStats: [
            { num: '233 / 235', lbl: 'ฐานครีเอเตอร์และรายการร่วมงาน' },
            { num: '50% ปิดยอด', lbl: '8 คลิปแรกที่ลงสร้างออเดอร์ทันที 4 คลิป' },
            { num: '6 เวิร์กโฟลว์', lbl: 'เตือน 19:00 / สรุปผู้บริหาร / แปลไทย-จีน AI' },
            { num: 'ไม่มัดจำ', lbl: 'ดูผลลัพธ์คลิปจริงก่อนซื้อสิทธิ์และ gencode' }
          ],
          summary: 'ย้ายงานประสานงานที่กระจัดกระจายในแชต LINE และตารางหลายไฟล์มาไว้บนระบบ Lark Base เดียว ครอบคลุมตั้งแต่ฐานข้อมูลครีเอเตอร์ การส่งสินค้าตัวอย่าง ระบบแจ้งเตือน ไปจนถึงการซื้อสิทธิ์โฆษณา',
          points: [
            'ขนาดฐานข้อมูลและแผนนำร่อง: มีครีเอเตอร์ในระบบ 233 ราย (235 รายการร่วมงาน) แบ่งเฟสทดลอง 71 รายเป็นแบบมีค่าจ้าง 31 ราย (งบ 60,000 บาท + ค่าคอม 1%) และแบบค่าคอมมิชชันล้วน 40 ราย (ค่าคอม 5%) พร้อมข้อมูลยืนยันครบถ้วน 57 รายการ',
            'ผลลัพธ์เบื้องต้น: คลิปชุดแรกที่เผยแพร่ 8 คลิปสามารถสร้างยอดสั่งซื้อได้ทันที 4 คลิป (อัตราการเกิดยอดขาย 50%) และมีแผนส่งมอบสะสม 21 คลิปในสัปดาห์เปิดตัว',
            'เวิร์กโฟลว์อัตโนมัติ 6 ชุดสำหรับทีม 10 คน: ผูกชื่อผู้รับผิดชอบอัตโนมัติ เตือนส่งงานเวลา 19:00 น. สรุปรายงานประจำสัปดาห์ถึงผู้บริหาร ระบบยกระดับปัญหาเร่งด่วน แจ้งเตือน PM ช่วยเหลือ และแปลภาษาไทยเป็นจีนด้วย AI',
            'มาตรการควบคุมความเสี่ยง: ตรวจซ้ำด้วย TikTok Handle ส่งออกตารางจัดส่งให้โรงงานในคลิกเดียว และไม่จ่ายมัดจำล่วงหน้า โดยจะซื้อลิขสิทธิ์วิดีโอ (1,000–5,000 บาท) หรือรหัส Spark Ads gencode (0–1,500 บาท) หลังเห็นยอดวิวและยอดขายจริง'
          ]
        },
        {
          id: 'tiktok-incubation',
          plate: 'PLATE 04',
          year: '2025.10 – 2026.12',
          tag: 'ปั้นบัญชี TIKTOK · ครีเอเตอร์ IP',
          title: 'ผลงานปั้นบัญชี TikTok และพัฒนาครีเอเตอร์ IP',
          desc: 'มีส่วนร่วมวางแผนปั้นครีเอเตอร์ IP ในไทย สร้างช่องคอนเทนต์เพื่อการขาย และทดสอบคลิปไวรัลในบัญชีขนาดเล็ก ครอบคลุมการวางคาแร็กเตอร์ โครงสร้างสคริปต์ต่อเนื่อง และลูปคอนเทนต์เพื่อปิดการขาย',
          metrics: ['ผู้ติดตาม 108.7K · 1.7M ไลก์', 'ยอดวิวสูงสุด 4M / 2M', 'ช่อง 1K แตะ 104.5K วิว', 'TikTok ไทย'],
          proofCards: [
            {
              img: 'proof-account-1.jpg',
              badge: 'ครีเอเตอร์ IP · 108.7K',
              stat: '108.7K ผู้ติดตาม · 1.7M ไลก์',
              sub: 'ยอดวิวเด่น 4M · 1.9M · 613.9K'
            },
            {
              img: 'proof-account-2.jpg',
              badge: 'ช่องขายสินค้า · 2M วิว',
              stat: '10.3K ผู้ติดตาม · 100.5K ไลก์',
              sub: 'คลิปปักหมุด 2M · 750.4K วิว'
            },
            {
              img: 'proof-account-3.jpg',
              badge: 'ช่องแบรนด์ · ทดสอบไวรัล',
              stat: '1,082 ผู้ติดตาม · 4,557 ไลก์',
              sub: 'ช่องเล็กทำยอดวิวทะลุ 104.5K'
            }
          ],
          images: ['proof-account-1.jpg', 'proof-account-2.jpg', 'proof-account-3.jpg'],
          summary: 'สถิติจริงจากหน้าบัญชี TikTok ครอบคลุมช่วงปั้นครีเอเตอร์และช่องขายสินค้าในไทย (บัญชี 01–02) และช่วงทดสอบคอนเทนต์แบรนด์ในเอเชียตะวันออกเฉียงใต้ (บัญชี 03)',
          points: [
            'พัฒนาครีเอเตอร์ IP (บัญชี 01): ร่วมวางโครงสร้างคอนเทนต์แบบตอนต่อเนื่องจนเติบโตถึง 108.7K ผู้ติดตามและ 1.7M ไลก์ มีคลิปทำยอดวิวสูงถึง 4M, 1.9M และ 613.9K พร้อมเชื่อมตะกร้าสินค้า Showcase',
            'สร้างช่องขายสินค้าเฉพาะกลุ่ม (บัญชี 02): เติบโตถึง 10.3K ผู้ติดตามและ 100.5K ไลก์ โดยมีคลิปปักหมุดทำยอดรับชม 2M และ 750.4K วิว',
            'ทดสอบไวรัลในบัญชีแบรนด์ขนาดเล็ก (บัญชี 03): ทดลองมุมเล่าเรื่องและฮุกเปิดคลิปจนสามารถดันคลิปปักหมุดแตะ 104.5K วิวได้ตั้งแต่ช่วงผู้ติดตาม 1,082 คน'
          ]
        },
        {
          id: 'ops-analytics',
          plate: 'PLATE 05',
          year: '2025.10 – 2026.10',
          tag: 'เครื่องมือวิเคราะห์ข้อมูล · ร่วมพัฒนา',
          title: 'แดชบอร์ดวิเคราะห์ข้อมูลการตลาดและ SOP แบรนด์ SEA (ร่วมพัฒนา)',
          desc: 'ร่วมออกแบบและพัฒนาเวิร์กสเปซวิเคราะห์ข้อมูลร่วมกับเพื่อนร่วมทีม (เพื่อนร่วมทีมนำด้านการพัฒนาโค้ด ส่วนฉันร่วมออกแบบตรรกะตัวชี้วัดธุรกิจ โมเดลกำไรและคูปองร่วมลงทุน เกณฑ์คัดกรองวิดีโอ/โฆษณา และวางคู่มือ SOP 8 ชุด) สามารถกดทดลองใช้งานเดโมได้ทันที',
          metrics: ['ครบ 5 ขั้นตอนวิเคราะห์', 'โมเดลกำไรและคูปอง', 'คู่มือ SOP 8 ชุด', 'ร่วมพัฒนา · เดโมโต้ตอบ'],
          demoUrl: 'ops-analytics-en.html',
          artBadge: 'OPS OS · ระบบวิเคราะห์และ SOP 5 ขั้นตอน',
          artStats: [
            { num: '5 โมดูล', lbl: 'SKU · กำไร · การ์ดสินค้า · วิดีโอ · โฆษณา' },
            { num: 'จำลองกำไร', lbl: 'เทียบผลต่างคูปองร่วมลงทุนแบบเรียลไทม์' },
            { num: '8 SOP', lbl: 'ตรวจร้าน เช็กราคา รีวิว และคุมความเสี่ยง' },
            { num: 'ร่วมพัฒนา', lbl: 'ออกแบบตรรกะธุรกิจและวางระบบ SOP' }
          ],
          summary: 'เวิร์กสเปซวิเคราะห์ข้อมูลที่ร่วมพัฒนากับทีมเพื่อรวมการคำนวณกำไร สินค้าการ์ด วิดีโอ โฆษณา และรายงานประจำวันไว้ในระบบเดียว',
          points: [
            'บทบาทชัดเจน: เพื่อนร่วมทีมรับผิดชอบการพัฒนาเทคนิค ส่วนฉันร่วมกำหนดนิยามตัวชี้วัดธุรกิจ ตรรกะค่าธรรมเนียมแพลตฟอร์มไทย และผลักดันการใช้งาน SOP จริงในทีม',
            'จำลองกำไรและคูปองร่วมลงทุน: เปรียบเทียบกำไรสุทธิและ ROAS คุ้มทุนระหว่างกรณีใช้และไม่ใช้คูปองร่วมลงทุนได้ทันที',
            'คัดกรองสินค้าการ์ดและครีเอทีฟ: รวมข้อมูล Traffic และ List พร้อมคัดกรองวิดีโอยอดวิวต่ำและแจ้งเตือนโฆษณาที่ใช้งบสูงแต่ยอดขายต่ำ',
            'เชื่อมข้อมูลสู่การปฏิบัติจริง: ผสานคู่มือ SOP 8 ชุดเข้ากับแบบฟอร์มรายงานประจำวันแบบคำนวณอัตโนมัติ'
          ]
        },
        {
          id: 'geo-europe-expo',
          plate: 'PLATE 06',
          year: '2025.05',
          tag: 'นิทรรศการต่างประเทศ · งานธุรการและประสานงาน',
          title: 'ประสานงานเตรียมงาน The smarter E Europe 2025 (GEO)',
          desc: 'ร่วมประสานงานด้านธุรการและการเตรียมความพร้อมสำหรับบูธ Green Energy Origin (บูธ C3.320) ในงาน The smarter E Europe ณ เมืองมิวนิก ประเทศเยอรมนี ครอบคลุมเอกสารวีซ่าและตารางเดินทางของทีมผู้บริหาร การจัดเตรียมสื่อประชาสัมพันธ์และรายการขนส่งสินค้าตัวอย่าง รวมถึงการอนุมัติงบประมาณผ่าน SAP และ OA',
          metrics: ['มิวนิก · บูธ C3.320', 'จัดการวีซ่าและตารางเดินทาง', 'สื่อสิ่งพิมพ์และโลจิสติกส์', 'อนุมัติงบผ่าน SAP / OA'],
          images: ['proof-geo-europe-expo.jpg'],
          summary: 'สนับสนุนงานธุรการและประสานงานข้ามแผนกสำหรับงานนิทรรศการพลังงานสะอาดระดับนานาชาติในยุโรป ระหว่างฝึกงานที่ Green Energy Origin Technology (Jiangsu) Co., Ltd.',
          points: [
            'จัดการเดินทางและวีซ่าคณะผู้บริหาร: รวบรวมเอกสารขอวีซ่าเชงเก้น จองตั๋วเครื่องบิน โรงแรมในมิวนิก และจัดทำตารางเดินทางประจำวัน',
            'ติดตามสื่อประชาสัมพันธ์และสินค้าตัวอย่าง: ตรวจสอบโบรชัวร์ ของที่ระลึก รายการแพ็กสินค้า และสถานะการขนส่งจากจีนไปยุโรป',
            'ประสานงานทีมตลาดและผู้รับเหมาบูธ: ตรวจสอบบัตรเข้างาน ตารางติดตั้งบูธ และรายการอุปกรณ์ต้อนรับหน้างาน',
            'บริหารงบประมาณและเอกสารหลังงาน: ดำเนินการขออนุมัติงบประมาณและสรุปค่าใช้จ่ายผ่านระบบ SAP และ OA อย่างครบถ้วน'
          ]
        },
        {
          id: 'geo-annual-gala',
          plate: 'PLATE 07',
          year: '2024.12',
          tag: 'จัดงานอีเวนต์ขนาดใหญ่ · ผู้เข้าร่วม 400+ คน',
          title: 'จัดงานเลี้ยงประจำปีผู้เข้าร่วม 400+ คนและกิจกรรมองค์กร (GEO)',
          desc: 'ร่วมวางแผนและดูแลการดำเนินงานจริงสำหรับงานเลี้ยงประจำปี 2024 SSAM & GEO Joint Annual Gala (ผู้เข้าร่วมกว่า 400 คน) รวมถึงกิจกรรมเทศกาลและ Team Building ตลอดช่วงฝึกงาน ครอบคลุมตารางงาน การประสานซัพพลายเออร์หลายฝ่าย ระบบเวที การลงทะเบียนหน้างาน และการสรุปงบหลังงาน',
          metrics: ['ผู้เข้าร่วม 400+ คน', 'ประสานซัพพลายเออร์หลายฝ่าย', 'คุมคิวเวทีและหน้างาน', 'กิจกรรมเทศกาลและทีม'],
          images: ['proof-geo-gala-crowd.jpg', 'proof-geo-gala-stage.jpg'],
          summary: 'บริหารจัดการงานอีเวนต์องค์กรครบวงจรตั้งแต่การวางตารางนับถอยหลัง คัดเลือกซัพพลายเออร์ คุมหน้างานจริง ไปจนถึงการสรุปงบประมาณ',
          points: [
            'ตารางงานและการประสานซัพพลายเออร์: ดูแลไทม์ไลน์งานและประสานงานทีมเวที แสงสีเสียง ช่างภาพ อาหาร และของรางวัลตามงบประมาณ',
            'ดูแลคิวงานและจุดลงทะเบียนหน้างาน: ดูแลการต้อนรับแขก การตรวจสอบของรางวัล คิวขึ้นลงเวที และการแก้ปัญหาเฉพาะหน้าสำหรับผู้ร่วมงานกว่า 400 คน',
            'กิจกรรมวัฒนธรรมองค์กรต่อเนื่อง: จัดเตรียมของขวัญเทศกาลและกิจกรรม Team Building พร้อมจัดทำเช็กลิสต์มาตรฐานสำหรับทีมธุรการ'
          ]
        }
      ],

      folioJourney: 'เส้นทางประสบการณ์',
      journeyTitle: 'ประสบการณ์การทำงานและการศึกษา',
      journeySub: 'รายละเอียดเพิ่มเติมอยู่ในไฟล์เรซูเม่ด้านล่าง',
      timeline: [
        {
          period: 'ต.ค. 2026 – ธ.ค. 2026',
          role: 'หัวหน้าฝ่ายขับเคลื่อนและวางระบบโครงการ (0 ถึง 1)',
          org: 'บริษัทอีคอมเมิร์ซข้ามประเทศและ MCN ในประเทศไทย',
          desc: 'รับผิดชอบผลักดันโปรเจกต์ตั้งแต่ศูนย์จนส่งมอบงาน ดูแลแผนงาน การคำนวณต้นทุน และประสานงานทีมไทย-จีน 10 คน วางระบบครีเอเตอร์ 233 รายพร้อมเวิร์กโฟลว์อัตโนมัติ 6 ชุดบน Lark Base (ปิดยอดล็อตแรก 50% ไม่จ่ายมัดจำ) พัฒนาระบบตัดต่อ AI และส่งมอบคู่มือ SOP สองภาษาให้ทีม'
        },
        {
          period: 'ต.ค. 2025 – ต.ค. 2026',
          role: 'ปฏิบัติการแบรนด์และการดำเนินโครงการข้ามประเทศ',
          org: 'บริษัทการตลาดและขยายแบรนด์เอเชียตะวันออกเฉียงใต้',
          desc: 'ประสานงานเจ้าของแบรนด์ ทีมไทย และพันธมิตรภายนอกเพื่อขับเคลื่อนแคมเปญหลายแบรนด์ในเอเชียตะวันออกเฉียงใต้ ทำยอดขายสะสม GMV กว่า 300,000 ดอลลาร์สหรัฐ บรรลุเป้าหมาย 120%+ และ ROI 3.5+ พร้อมจัดทำคู่มือ SOP สองภาษาและปั้นคลิปทดสอบแตะ 104.5K วิว'
        },
        {
          period: 'ต.ค. 2024 – มิ.ย. 2025',
          role: 'ปฏิบัติการทรัพยากรบุคคล ธุรการ และจัดอีเวนต์ (ฝึกงาน)',
          org: 'Green Energy Origin Technology (Jiangsu) Co., Ltd.',
          desc: 'วางแผนและจัดงานเลี้ยงประจำปีผู้เข้าร่วมกว่า 400 คน กิจกรรมวัฒนธรรมองค์กร และร่วมประสานงานธุรการงานนิทรรศการ The smarter E Europe (พ.ค. 2025 มิวนิก บูธ C3.320) ครอบคลุมวีซ่า การเดินทาง สื่อประชาสัมพันธ์ และการประสานซัพพลายเออร์ พร้อมดูแลกระบวนการสรรหาและระบบอนุมัติผ่าน SAP และ OA'
        },
        {
          period: 'ก.ย. 2021 – มิ.ย. 2025',
          role: 'ปริญญาตรี สาขาการจัดการสารสนเทศและจดหมายเหตุ',
          org: 'มหาวิทยาลัยหยางโจว (Yangzhou University)',
          desc: 'มีพื้นฐานด้านการจัดการสารสนเทศและองค์กร พร้อมประสบการณ์ 3 ปีในการวางแผนและจัดกิจกรรมระดับมหาวิทยาลัย เป็นสมาชิกแกนหลักจัดงานเทศกาลวิทยาศาสตร์และศิลปะของมหาวิทยาลัยต่อเนื่อง 3 ปี และได้รับรางวัลชนะเลิศอันดับ 1 ทุกปี'
        }
      ],
      fieldTitle: 'พัฒนาธุรกิจชำระเงินข้ามประเทศและงานนิทรรศการกรุงเทพฯ (ก.ค. – ก.ย. 2026 · พาร์ตไทม์)',
      fieldSub: 'ดูแลบูธงานนิทรรศการการค้าไทย-จีนในกรุงเทพฯ นำเสนอโซลูชันสองภาษา เก็บข้อมูลลูกค้าองค์กร และติดตามขั้นตอนการเปิดใช้งาน',
      fieldSnapshots: [
        {
          img: 'proof-bd-expo.jpg',
          tag: 'งานแสดงสินค้ากรุงเทพฯ · BD',
          title: 'บูธงานนิทรรศการการค้าไทย-จีน',
          desc: 'ร่วมต้อนรับผู้ประกอบการหน้างาน นำเสนอโซลูชันสองภาษา และติดตามลูกค้าองค์กรร่วมกับทีมไทย'
        },
        {
          img: 'proof-bd-team.jpg',
          tag: 'การทำงานร่วมกันข้ามวัฒนธรรม',
          title: 'ทีมงานธุรกิจชำระเงินข้ามประเทศในกรุงเทพฯ',
          desc: 'ประสานงานอย่างใกล้ชิดกับเพื่อนร่วมงานไทย-จีนเพื่อผลักดันการเปิดบัญชีและขั้นตอนทางธุรกิจ'
        }
      ],

      folioAbout: 'โปรไฟล์และความสามารถ',
      aboutTitle: 'จุดแข็งและภาพรวมความสามารถ',
      aboutP1: 'มีประสบการณ์ข้ามอุตสาหกรรมทั้งธุรกิจพลังงานหมุนเวียน อีคอมเมิร์ซข้ามประเทศ และระบบชำระเงินข้ามประเทศ เชี่ยวชาญการบริหารโครงการ การจัดอีเวนต์ขนาดใหญ่ การพัฒนาธุรกิจ และการประสานงานทีมข้ามวัฒนธรรม',
      aboutP2: 'เรียนรู้ธุรกิจใหม่ได้อย่างรวดเร็ว สามารถผลักดันโครงการที่ซับซ้อนได้ด้วยตนเอง ประสานงานทั้งทีมภายในและพันธมิตรภายนอก พร้อมนำเครื่องมือดิจิทัลและ AI มาปรับปรุงกระบวนการทำงานให้ครบวงจรตั้งแต่การวางแผนจนถึงการลงมือทำจริง',
      casualTag: 'บทที่ 03 · ลุคสบายๆ ในกรุงเทพฯ',
      casualNote: 'มุมวันหยุดสบายๆ กับกาแฟเย็น และการทดลองเครื่องมือใหม่ๆ ที่ช่วยให้ทำงานดีขึ้น',
      skillFilters: [
        { id: 'all', label: 'ทั้งหมด' },
        { id: 'ecom', label: 'อีคอมเมิร์ซและครีเอเตอร์' },
        { id: 'ai', label: 'AI และระบบอัตโนมัติ' },
        { id: 'ops', label: 'โปรเจกต์ อีเวนต์ และภาษา' }
      ],
      skillGroups: [
        { id: 'ecom', label: 'อีคอมเมิร์ซและอินฟลูเอนเซอร์ SEA', color: '#C97E5D', items: ['TikTok Shop / Shopee / Lazada', 'ปั้นบัญชีและครีเอเตอร์ IP', 'การติดต่อและบริหารครีเอเตอร์', 'โฆษณา Product Card และ ROI', 'การคำนวณราคาและกำไร', 'คอนเทนต์วิดีโอสั้นเพื่อยอดขาย'] },
        { id: 'ai', label: 'AI และเครื่องมือจัดการเวิร์กโฟลว์', color: '#6A9BC3', items: ['ระบบตัดต่อวิดีโออัตโนมัติด้วย AI', 'การคัดกรองภาพด้วย AI Vision', 'ระบบอัตโนมัติ Lark Base 6 ชุด', 'การจัดหมวดหมู่ไฟล์ด้วย SQLite', 'คู่มือ SOP สองภาษา'] },
        { id: 'ops', label: 'การบริหารงาน อีเวนต์ และภาษา', color: '#8A7E72', items: ['ประสานงานทีมไทย-จีน', 'จัดงานเลี้ยงประจำปี 400+ คนและอีเวนต์', 'กิจกรรมเทศกาลและ Team Building', 'ประสานงานนิทรรศการต่างประเทศ', 'BD และระบบชำระเงินข้ามประเทศ', 'SAP / OA', 'จีน · อังกฤษ · ไทย'] }
      ],
      scrapbookNotes: [
        { pin: 'บันทึก 01', title: 'สื่อสารได้สามภาษา', text: 'ภาษาจีนเป็นภาษาแม่ ใช้ภาษาอังกฤษในการทำงาน และเรียนภาษาไทยแบบตัวต่อตัวอย่างต่อเนื่อง' },
        { pin: 'บันทึก 02', title: 'เปลี่ยนงานซ้ำให้เป็นระบบ', text: 'เมื่อเห็นขั้นตอนที่ต้องทำซ้ำบ่อยๆ ชอบวางโครงสร้างตารางหรือเครื่องมือช่วยลดเวลาให้ทีม' },
        { pin: 'บันทึก 03', title: 'บริหารงานอีเวนต์ 400+ คนและงานนิทรรศการ', text: 'มีประสบการณ์จัดงานเลี้ยงประจำปีกว่า 400 คน กิจกรรมองค์กร และประสานงานบูธนิทรรศการไทย-จีนอย่างครบวงจร' }
      ],

      folioPlay: 'มุมไลฟ์สไตล์นอกเวลางาน',
      playTitle: 'อีกด้านหนึ่งของชีวิตในกรุงเทพฯ',
      playSub: 'กอล์ฟและการเดินทางนอกเวลางาน สามารถหมุนดูโมเดล 3D ได้รอบทิศทาง 360°',
      camFront: 'ด้านหน้า',
      camCloseup: 'ซูมใกล้',
      camBack: 'ด้านหลัง',
      golfTag: 'วันหยุด · กอล์ฟ',
      golfTitle: 'ซ้อมวงสวิงเพื่อฝึกสมาธิ',
      golfDesc: 'กิจกรรมโปรดในวันหยุดที่กรุงเทพฯ การตีกอล์ฟคล้ายกับการทำโปรเจกต์ คือมองเป้าหมายให้ชัดและรักษาจังหวะให้สม่ำเสมอ',
      golfBtn: 'ลองวงสวิง',
      golfNotes: [
        'ลงหลุมพอดี จังหวะที่นิ่งและสม่ำเสมอชนะความรีบร้อนเสมอค่ะ',
        'วิถีโค้งสวยงาม เริ่มจากเป้าหมายที่ชัดเจนแล้วค่อยปล่อยวงสวิง',
        'เติมพลังวันหยุดเรียบร้อย พร้อมลุยแผนงานวันจันทร์แล้วค่ะ'
      ],
      travelTag: 'นักเดินทาง · ท่องเที่ยว',
      travelTitle: 'ชอบเรียนรู้เมืองและวัฒนธรรมใหม่ๆ',
      travelDesc: 'ย้ายมาทำงานที่กรุงเทพฯ ด้วยตัวเองหลังเรียนจบ ชอบพกกล้องออกไปสำรวจมุมใหม่ๆ และปรับตัวเข้ากับสภาพแวดล้อมใหม่ได้เร็ว',
      travelBtn: 'ปล่อยเครื่องบินกระดาษ',
      travelStops: ['หยางโจว', 'กรุงเทพฯ', 'สถานีต่อไป?'],
      travelNote: 'เครื่องบินกระดาษพร้อมออกเดินทาง จุดหมายถัดไปอาจเป็นทีมของคุณค่ะ',

      folioContact: 'ติดต่อและเรซูเม่',
      contactTitle: 'ติดต่อร่วมงาน',
      contactDesc: 'พำนักอยู่ในกรุงเทพฯ เปิดรับงานประจำและงานทางไกลระยะยาว',
      boundaryNote: 'ยินดีรับการติดต่อด้านการจ้างงาน โครงการ และธุรกิจ',
      btnOpenGate: 'ดาวน์โหลดเรซูเม่ PDF (EN / CN)',
      btnCopyEmail: 'คัดลอก Gmail · juniperzhu50@gmail.com',
      footerCopy: '© 2026 JUNIPER · Bangkok, Thailand',
      dockTop: 'หน้าแรก',
      dockWorks: 'ผลงาน',
      dockJourney: 'ประวัติ',
      dockPlay: '3D',
      dockContact: 'เรซูเม่',
      modalClose: 'ปิด',
      toastCopied: 'คัดลอกอีเมลแล้ว: juniperzhu50@gmail.com',

      gateKicker: 'ดาวน์โหลดเรซูเม่',
      gateTitle: 'กรอกข้อมูลติดต่อเพื่อเปิดดูเรซูเม่',
      gateBanner: 'ยินดีต้อนรับการติดต่อด้านการรับสมัครงาน โปรเจกต์ และความร่วมมือทางธุรกิจ กรอกข้อมูลเบื้องต้นด้านล่างเพื่อดาวน์โหลดไฟล์ PDF ได้ทันทีค่ะ',
      gatePurposeLabel: 'หัวข้อการติดต่อ',
      gatePurposes: [
        { id: 'hiring', label: 'รับสมัครงาน' },
        { id: 'project', label: 'งานโปรเจกต์' },
        { id: 'business', label: 'ความร่วมมือทางธุรกิจ' }
      ],
      gateNameLabel: 'ชื่อผู้ติดต่อ *',
      gateNamePh: 'ระบุชื่อของคุณ',
      gateOrgLabel: 'บริษัท / ทีม *',
      gateOrgPh: 'ชื่อบริษัทหรือองค์กร',
      gateEmailLabel: 'อีเมลติดต่อ *',
      gateEmailPh: 'name@company.com',
      gateDetailLabel: 'ข้อความเพิ่มเติม (ไม่บังคับ)',
      gateDetailPh: 'สามารถระบุตำแหน่งงานหรือรายละเอียดเพิ่มเติมได้ตามสะดวก (เว้นว่างได้ค่ะ)…',
      gateSubmit: 'เปิดดาวน์โหลดเรซูเม่ PDF',
      gateErrEmpty: 'กรุณากรอกชื่อ บริษัท/ทีม และอีเมลที่ถูกต้อง',
      gateSuccessTitle: 'ปลดล็อกเรซูเม่เรียบร้อยแล้ว',
      gateSuccessDesc: 'สามารถเปิดหรือดาวน์โหลดไฟล์ PDF ด้านล่าง หรือกดส่งรายละเอียดเข้า Gmail ของฉันได้ทันที',
      btnDlCN: 'เรซูเม่ภาษาจีน (PDF)',
      btnDlEN: 'เรซูเม่ภาษาอังกฤษ (PDF)',
      btnSendMail: 'ส่งรายละเอียดไปยัง Gmail ของ JUNIPER'
    }
  }
};
