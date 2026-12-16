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
      glb: 'ip_office.glb?v=solo1',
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
    'SEA E-COMMERCE',
    'TIKTOK IP INCUBATION',
    'AI VIDEO PIPELINE',
    'LARK BASE · 233 CREATORS',
    'CROSS-BORDER BD & EXPOS',
    '400+ GALA & EVENTS',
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
      heroDesc: 'Based in Bangkok and looking for my next long-term role. I work across Southeast Asia e-commerce, TikTok account & creator IP incubation, cross-border BD, and practical AI workflow tools that turn team bottlenecks into clear systems.',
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
      worksSub: 'Built from real Southeast Asia team bottlenecks—click any plate for anonymized demos, workflows, or full-size data proofs.',
      btnReadDetail: 'Read Breakdown',
      btnOpenDemo: 'Open Live Demo ↗',
      btnZoomHint: 'Click any image to zoom',
      works: [
        {
          id: 'video-pipeline',
          plate: 'PLATE 01',
          year: '2026',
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
          id: 'influencer-ops',
          plate: 'PLATE 02',
          year: '2026',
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
          plate: 'PLATE 03',
          year: '2025–2026',
          tag: 'TIKTOK GROWTH · IP INCUBATION (ANONYMIZED)',
          title: 'TikTok Account & Creator IP Incubation Proofs',
          desc: 'Co-built and incubated Thailand TikTok creator IPs and brand test accounts from scratch—covering persona positioning, episodic hook formats, short-video conversion loops, and small-account viral testing. Sensitive handles, faces, and brand packaging are anonymized to protect employer IP while keeping verified platform metrics intact.',
          metrics: ['108.7K Followers · 1.7M Likes', '4M / 2M Peak Views', '1K Account → 104.5K Viral', 'Anonymized Proof'],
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
          summary: 'Real anonymized TikTok profile snapshots across two stages: Thailand MCN creator IP incubation & commerce growth (Accounts 01–02) and SEA brand viral short-video testing (Account 03).',
          points: [
            'Creator IP Incubation (Account 01): Scaled a Thai vertical creator account to 108.7K followers and 1.7M likes with serialized high-retention episodes reaching 4M, 1.9M, and 613.9K organic views plus active Showcase conversion.',
            'Commerce Account Growth (Account 02): Built a niche product-storytelling channel to 10.3K followers and 100.5K likes, generating pinned breakout clips at 2M and 750.4K views.',
            'Brand Small-Account Testing (Account 03): Validated rapid hook & angle iteration on a 1,082-follower brand account, breaking through to 104.5K views on a single pinned product video.',
            'Privacy & IP Compliance: All account names, @handles, avatars, bio links, video visuals, and brand packaging are masked—preserving only verified TikTok metrics.'
          ]
        }
      ],

      // Chapter 02 · Career Chronicle + Field Snapshots
      folioJourney: 'CAREER CHRONICLE',
      journeyTitle: 'Experience',
      journeySub: 'Full project context and metrics are also organized neatly in my downloadable CV below.',
      timeline: [
        {
          period: 'Oct 2026 – Dec 2026',
          role: 'E-commerce Project Manager',
          org: 'Thailand Cross-Border E-commerce & MCN Agency',
          desc: 'Independently led the 0-to-1 launch of a Thailand TikTok Shop project, owning business planning, cost modeling, timeline execution, and China–Thailand team coordination. Participated in creator IP incubation and account growth while building a 233-creator Lark Base workspace and AI short-video automation workflows.'
        },
        {
          period: 'Jul 2026 – Sep 2026',
          role: 'Cross-Border Payment & Business Development (Part-Time)',
          org: 'SEA Cross-Border Payment Tech Company',
          desc: 'Supported China–Thailand cross-border payment expansion across client acquisition, on-site trade expo outreach, needs discovery, commercial communication, and onboarding follow-through, building strong cross-border business judgment and account management skills.'
        },
        {
          period: 'Oct 2025 – Oct 2026',
          role: 'Cross-Border E-commerce Operations & BD',
          org: 'SEA Brand Expansion Agency',
          desc: 'Managed multi-brand SEA marketplace operations, brand account viral testing, campaign planning, creator partnerships, and BD—aligning brand owners, local teams, and external partners to drive conversion ($300K+ cumulative GMV, 120%+ target achievement, 3.5+ ROI).'
        },
        {
          period: 'Oct 2024 – Jun 2025',
          role: 'HR & Administration Operations (Intern)',
          org: 'Green Energy Origin Technology (Jiangsu) Co., Ltd.',
          desc: 'Supported HR and administrative operations at a renewable energy company, covering recruiting, employee relations, and internal workflows. Led planning and vendor coordination for a 400+ attendee annual gala, company culture events, and overseas exhibition prep.'
        },
        {
          period: 'Sep 2021 – Jun 2025',
          role: 'B.A. in Archives Science (Management)',
          org: 'Yangzhou University',
          desc: 'Trained in information and organizational management, with three years of campus event planning and cross-department coordination—serving as a core organizer for the University Science & Arts Festival (First Prize for three consecutive years).'
        }
      ],
      fieldTitle: 'Field Snapshots · Cross-Border BD & Team Presence',
      fieldSub: 'Real on-the-ground moments from Bangkok cross-border payment exhibitions and bilingual team milestones (company names & colleagues’ faces anonymized).',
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
      playSub: 'Two sides of life in Bangkok—drag either 3D figurine 360°, or try the little easter eggs beside them.',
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
      contactDesc: 'Based in Bangkok—open to full-time roles, long-term remote opportunities, and project collaborations.',
      boundaryNote: 'Open to full-time roles, remote opportunities & collaborations',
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
      heroDesc: '常驻曼谷，正在看新的长期机会。做过东南亚电商运营、TikTok 账号与达人 IP 孵化、跨境支付商务拓展，也自己搭过 AI 剪辑流水线和达人自动化工作台。习惯直接看结果，能快速把事跑顺。',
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
      worksSub: '都是从真实东南亚业务里跑出来的系统工具与起号数据，点开图版可查看脱敏 Demo 或点击放大数据凭证。',
      btnReadDetail: '看详细拆解',
      btnOpenDemo: '打开交互 Demo ↗',
      btnZoomHint: '点击图片可放大查看',
      works: [
        {
          id: 'video-pipeline',
          plate: 'PLATE 01',
          year: '2026',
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
          id: 'influencer-ops',
          plate: 'PLATE 02',
          year: '2026',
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
          plate: 'PLATE 03',
          year: '2025–2026',
          tag: '账号孵化 · 达人 IP 起号实证（已脱敏）',
          title: '泰国 TikTok 账号与达人 IP 孵化带货',
          desc: '参与泰国本土达人 IP 孵化、垂类账号起号带货与品牌小号爆款测品，覆盖人设定位、连续剧式脚本结构、挂车转化与多角度内容测试。为保护前雇主品牌与账号资产，以下真实后台截图均已对名称、Handle、头像及封面做脱敏打码，仅保留真实平台数据。',
          metrics: ['单号 108.7K 粉 · 1.7M 赞', '单条最高 4M / 2M 播放', '1K 小号跑出 104.5K 爆款', '品牌资产已脱敏'],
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
          summary: '涵盖泰国 MCN 时期参与孵化的 2 个达人/带货账号（最高单条 4M、2M 播放）及东南亚品牌出海时期的品牌内容测品小号（1K 粉跑出 104.5K 爆款），全部做隐私与公司资产脱敏处理。',
          points: [
            '达人 IP 孵化（账号 01）：参与泰国本土垂类达人账号策划与系列化内容推进，账号累计 108.7K 粉丝、1.7M 获赞，连续跑出 4M、1.9M、613.9K 播放量并挂 Showcase 橱窗带货。',
            '起号带货转化（账号 02）：围绕细分垂类强反差场景做系列化短视频起号，沉淀 10.3K 粉丝、100.5K 获赞，置顶视频分别拿到 2M 与 750.4K 播放。',
            '品牌期小号爆款测品（账号 03）：在 1,082 粉的新号阶段快速验证内容钩子与痛点角度，单条置顶视频突破 104.5K 播放量。',
            '严格脱敏保护：所有截图均已隐藏账号名、@Handle、头像、外链、视频封面与产品包装，仅保留真实主页数据与播放量作为实证。'
          ]
        }
      ],

      folioJourney: '职业脉络 · CHRONICLE',
      journeyTitle: '过往经历',
      journeySub: '如需查看更完整的项目与履历细节，可直接点击页面底部按钮下载正式中英文简历。',
      timeline: [
        {
          period: '2026.10 – 2026.12',
          role: '电商项目负责人',
          org: '泰国跨境电商及 MCN 机构',
          desc: '独立推进泰国 TikTok Shop 项目从零到一落地，负责业务规划、成本测算、项目进度管理及中泰团队协调。参与泰国本土达人 IP 孵化与起号带货，同时搭建 233 位达人 Lark Base 自动化管理系统与 AI 剪辑工作流，具备业务统筹、跨文化沟通及流程优化能力。'
        },
        {
          period: '2026.07 – 2026.09',
          role: '跨境支付与商务拓展（兼职）',
          org: '东南亚跨境支付科技企业',
          desc: '参与中泰跨境支付业务拓展与曼谷线下展会现场获客，负责客户开发、需求分析、商务沟通及业务流程跟进，具备跨境商业理解能力、客户关系管理及资源对接能力。'
        },
        {
          period: '2025.10 – 2026.10',
          role: '跨境电商运营与商务拓展',
          org: '东南亚品牌出海营销公司',
          desc: '负责多品牌东南亚市场运营、品牌账号内容测品起号、营销策划、达人合作及商务拓展，协调品牌方、当地团队与外部合作资源，推动营销项目落地及销售转化。累计 GMV 超 30 万美元，目标达成率 120%+，ROI 3.5+。'
        },
        {
          period: '2024.10 – 2025.06',
          role: '人力资源与行政运营（实习）',
          org: '绿能起源科技（江苏）有限公司',
          desc: '深度参与新能源企业人力资源与行政综合管理，涵盖招聘、员工关系及内部流程管理。统筹 400+ 人大型年会、企业文化活动及海外展会筹备，具备大型活动策划、跨部门沟通、供应商协调及项目执行能力。'
        },
        {
          period: '2021.09 – 2025.06',
          role: '档案学（管理方向）本科',
          org: '扬州大学',
          desc: '具备信息管理与组织管理专业背景，拥有三年校园活动策划、组织执行及跨部门协调经验，连续三年作为核心成员参与校科技文化艺术节并获一等奖。'
        }
      ],
      fieldTitle: '工作现场 · 曼谷展会与中泰团队协作',
      fieldSub: '跨境支付商务拓展期间的曼谷展会一线与团队合作记录（公司品牌与同事面部均已脱敏处理，点击可放大）。',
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
      playSub: '画册的最后留给轻松的两面：两只 3D 形象都可以 360° 自由拖动，旁边还藏了高尔夫和纸飞机小彩蛋。',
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
      contactDesc: '常驻曼谷，看全职或长期远程机会，也欢迎靠谱的项目合作与业务交流。',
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
      heroDesc: 'พำนักอยู่ในกรุงเทพฯ และกำลังมองหาโอกาสงานระยะยาว มีประสบการณ์ด้านอีคอมเมิร์ซเอเชียตะวันออกเฉียงใต้ การปั้นบัญชีและครีเอเตอร์ TikTok งานพัฒนาธุรกิจข้ามประเทศ รวมถึงการสร้างระบบ AI และเวิร์กโฟลว์ช่วยลดงานซ้ำซ้อน',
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
      worksSub: 'สร้างขึ้นจากโจทย์หน้างานจริงในตลาดเอเชียตะวันออกเฉียงใต้ กดดูเดโมหรือขยายภาพหลักฐานข้อมูลแบบปิดบังความลับได้ทันที',
      btnReadDetail: 'ดูรายละเอียด',
      btnOpenDemo: 'เปิดดูเดโม ↗',
      btnZoomHint: 'แตะที่ภาพเพื่อขยายใหญ่',
      works: [
        {
          id: 'video-pipeline',
          plate: 'PLATE 01',
          year: '2026',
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
          id: 'influencer-ops',
          plate: 'PLATE 02',
          year: '2026',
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
          plate: 'PLATE 03',
          year: '2025–2026',
          tag: 'ปั้นบัญชี TIKTOK · ครีเอเตอร์ IP (ปิดบังข้อมูลลับ)',
          title: 'ผลงานปั้นบัญชี TikTok และพัฒนาครีเอเตอร์ IP',
          desc: 'มีส่วนร่วมวางแผนปั้นครีเอเตอร์ IP ในไทย สร้างช่องคอนเทนต์เพื่อการขาย และทดสอบคลิปไวรัลในบัญชีขนาดเล็ก ภาพหน้าจอทั้งหมดผ่านการปิดบังชื่อบัญชี Handle รูปโปรไฟล์ และบรรจุภัณฑ์แบรนด์เพื่อคุ้มครองทรัพย์สินขององค์กร โดยคงไว้เฉพาะตัวเลขผลลัพธ์จริงจากแพลตฟอร์ม',
          metrics: ['ผู้ติดตาม 108.7K · 1.7M ไลก์', 'ยอดวิวสูงสุด 4M / 2M', 'ช่อง 1K แตะ 104.5K วิว', 'ปิดบังข้อมูลความลับแล้ว'],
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
          summary: 'หลักฐานสถิติจริงจากหน้าบัญชี TikTok แบบปิดบังข้อมูลระบุตัวตน ครอบคลุมช่วงปั้นครีเอเตอร์และช่องขายสินค้าในไทย (บัญชี 01–02) และช่วงทดสอบคอนเทนต์แบรนด์ในเอเชียตะวันออกเฉียงใต้ (บัญชี 03)',
          points: [
            'พัฒนาครีเอเตอร์ IP (บัญชี 01): ร่วมวางโครงสร้างคอนเทนต์แบบตอนต่อเนื่องจนเติบโตถึง 108.7K ผู้ติดตามและ 1.7M ไลก์ มีคลิปทำยอดวิวสูงถึง 4M, 1.9M และ 613.9K พร้อมเชื่อมตะกร้าสินค้า Showcase',
            'สร้างช่องขายสินค้าเฉพาะกลุ่ม (บัญชี 02): เติบโตถึง 10.3K ผู้ติดตามและ 100.5K ไลก์ โดยมีคลิปปักหมุดทำยอดรับชม 2M และ 750.4K วิว',
            'ทดสอบไวรัลในบัญชีแบรนด์ขนาดเล็ก (บัญชี 03): ทดลองมุมเล่าเรื่องและฮุกเปิดคลิปจนสามารถดันคลิปปักหมุดแตะ 104.5K วิวได้ตั้งแต่ช่วงผู้ติดตาม 1,082 คน',
            'มาตรฐานการคุ้มครองข้อมูล: ปิดบังชื่อบัญชี Handle รูปโปรไฟล์ ลิงก์ภายนอก และภาพสินค้าแบรนด์ทั้งหมด เหลือเพียงตัวเลขสถิติจริงเพื่อประกอบการพิจารณา'
          ]
        }
      ],

      folioJourney: 'เส้นทางประสบการณ์',
      journeyTitle: 'ประสบการณ์การทำงานและการศึกษา',
      journeySub: 'รายละเอียดฉบับเต็มและข้อมูลเชิงลึกอยู่ในไฟล์เรซูเม่ด้านล่าง',
      timeline: [
        {
          period: 'ต.ค. 2026 – ธ.ค. 2026',
          role: 'ผู้จัดการโครงการอีคอมเมิร์ซ',
          org: 'บริษัทอีคอมเมิร์ซข้ามประเทศและ MCN ในประเทศไทย',
          desc: 'รับผิดชอบผลักดันโปรเจกต์ TikTok Shop ประเทศไทยตั้งแต่ศูนย์จนเปิดดำเนินการ ดูแลการวางแผนธุรกิจ การคำนวณต้นทุน การบริหารตารางงาน และการประสานงานทีมไทย-จีน ร่วมปั้นบัญชีครีเอเตอร์ IP พร้อมวางระบบจัดการอินฟลูเอนเซอร์ 233 รายบน Lark Base และเวิร์กโฟลว์อัตโนมัติด้วย AI'
        },
        {
          period: 'ก.ค. 2026 – ก.ย. 2026',
          role: 'พัฒนาธุรกิจและระบบชำระเงินข้ามประเทศ (พาร์ตไทม์)',
          org: 'บริษัทเทคโนโลยีการชำระเงินข้ามประเทศในเอเชียตะวันออกเฉียงใต้',
          desc: 'ร่วมขยายธุรกิจระบบชำระเงินข้ามประเทศไทย-จีน รวมถึงการออกบูธงานแสดงสินค้าในกรุงเทพฯ ดูแลการหาลูกค้า วิเคราะห์ความต้องการ เจรจาธุรกิจ และติดตามขั้นตอนการเปิดใช้งาน มีความเข้าใจธุรกิจข้ามประเทศ การดูแลลูกค้า และการเชื่อมโยงพันธมิตร'
        },
        {
          period: 'ต.ค. 2025 – ต.ค. 2026',
          role: 'ปฏิบัติการอีคอมเมิร์ซข้ามประเทศและพัฒนาธุรกิจ',
          org: 'บริษัทการตลาดและขยายแบรนด์เอเชียตะวันออกเฉียงใต้',
          desc: 'ดูแลการบริหารร้านค้าหลายแบรนด์ในตลาดเอเชียตะวันออกเฉียงใต้ การทดสอบคอนเทนต์ปั้นบัญชี การวางแผนการตลาด การร่วมงานกับครีเอเตอร์ และงานพัฒนาธุรกิจ ประสานงานเจ้าของแบรนด์ ทีมท้องถิ่น และพาร์ตเนอร์ภายนอกเพื่อผลักดันยอดขาย ทำยอดขายสะสม GMV กว่า 300,000 ดอลลาร์สหรัฐ บรรลุเป้าหมาย 120%+ และ ROI 3.5+'
        },
        {
          period: 'ต.ค. 2024 – มิ.ย. 2025',
          role: 'ปฏิบัติการทรัพยากรบุคคลและธุรการ (ฝึกงาน)',
          org: 'Green Energy Origin Technology (Jiangsu) Co., Ltd.',
          desc: 'ร่วมดูแลงานบริหารบุคคลและธุรการในบริษัทพลังงานหมุนเวียน ครอบคลุมการสรรหา พนักงานสัมพันธ์ และกระบวนการภายใน พร้อมบริหารจัดการงานเลี้ยงประจำปีผู้เข้าร่วมกว่า 400 คน กิจกรรมวัฒนธรรมองค์กร และการเตรียมงานนิทรรศการต่างประเทศ'
        },
        {
          period: 'ก.ย. 2021 – มิ.ย. 2025',
          role: 'ปริญญาตรี สาขาการจัดการสารสนเทศและจดหมายเหตุ',
          org: 'มหาวิทยาลัยหยางโจว (Yangzhou University)',
          desc: 'มีพื้นฐานด้านการจัดการสารสนเทศและองค์กร พร้อมประสบการณ์ 3 ปีในการวางแผนและจัดกิจกรรมระดับมหาวิทยาลัย เป็นสมาชิกแกนหลักจัดงานเทศกาลวิทยาศาสตร์และศิลปะของมหาวิทยาลัยต่อเนื่อง 3 ปี และได้รับรางวัลชนะเลิศอันดับ 1 ทุกปี'
        }
      ],
      fieldTitle: 'ภาพบรรยากาศการทำงาน · งานแสดงสินค้าและทีมไทย-จีน',
      fieldSub: 'บรรยากาศการออกบูธและทำงานร่วมกับทีมพัฒนาธุรกิจชำระเงินข้ามประเทศในกรุงเทพฯ (ปิดบังชื่อบริษัทและใบหน้าเพื่อนร่วมงานแล้ว)',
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
      playSub: 'ลากหมุนดูโมเดล 3D ได้รอบทิศทาง 360° และลองกดลูกเล่นเล็กๆ ด้านข้างได้เลยค่ะ',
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
      contactDesc: 'พำนักอยู่ในกรุงเทพฯ เปิดรับงานประจำ งานทางไกลระยะยาว และงานโปรเจกต์',
      boundaryNote: 'เปิดรับโอกาสงานประจำ งานทางไกล และความร่วมมือทางโปรเจกต์',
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
