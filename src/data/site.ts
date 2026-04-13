export type Locale = "zh" | "en";
export type Theme = "dark" | "light";
export type Ownership = "owned" | "deep" | "collab";

export const sectionIds = [
  "about",
  "education",
  "experience",
  "selected-projects",
  "skills",
  "awards",
  "resume",
  "portfolio",
  "built-with-codex",
  "contact",
] as const;

const zh = {
  meta: {
    name: "于航",
    positioning: "AI 产品经理",
    rolePrefix: "AI 产品经理",
    roleSuffix: "工业设计与产品战略研究生",
    oneLiner:
      "既懂体验，也懂 AI 产品落地；擅长把复杂能力组织成清晰、可执行、可迭代的产品。",
    shortDescription:
      "聚焦 AI 应用与 Agent 产品，具备设计训练、结构化产品思考与 0-1 推进经验。",
    email: "18754153867@163.com",
    phone: "18754153867",
    availability: "求职方向：AI 产品经理 / 产品经理，偏 AI 应用与 Agent 产品",
  },
  navigation: [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "selected-projects", label: "Selected Projects" },
    { id: "skills", label: "Skills" },
    { id: "awards", label: "Awards" },
    { id: "resume", label: "Resume" },
    { id: "portfolio", label: "Portfolio" },
    { id: "built-with-codex", label: "Codex" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    badge: "AI Product Manager",
    audience: "聚焦 AI 应用、Agent 产品与体验驱动的产品设计",
    title: "于航",
    roleLine: "AI 产品经理｜工业设计与产品战略研究生",
    message:
      "设计背景让我更关注体验与表达，AI 产品实践让我更理解能力边界与落地路径，我希望做真正可用、可迭代的 AI 产品。",
    tags: ["AI Product", "Design x Product", "Built with Codex"],
    quickFacts: [
      { label: "当前身份", value: "江南大学设计学院研究生" },
      { label: "求职方向", value: "AI 产品经理 / Agent 产品" },
      { label: "毕业时间", value: "2027 年 7 月" },
    ],
    ctas: {
      project: "查看项目",
      resume: "下载简历",
      contact: "联系我",
    },
    supportTitle: "我能为团队带来的价值",
    supportPoints: [
      "把复杂 AI 能力整理成可理解、可执行的产品路径。",
      "兼顾体验细节、产品结构与跨角色协同推进。",
      "能够在 0-1 场景中快速形成方案并持续迭代落地。",
    ],
  },
  about: {
    eyebrow: "About Me",
    title: "设计训练、AI 产品实践与项目推进能力，是我当前最稳定的能力组合",
    description:
      "我希望加入重视产品结构、用户体验与落地效率的团队，持续深耕 AI 应用与 Agent 产品。",
    introLabel: "我为什么适合做 AI 产品",
    introLead:
      "我不是从单一路径进入产品，而是在设计训练、真实项目与持续推进中，逐渐形成了现在这套更偏 AI 产品的能力组合。",
    introParagraphs: [
      "设计背景让我更关注人在场景中的真实感受，也更习惯从信息层级、交互路径和表达方式去理解一个产品是否真正可用。",
      "进入 AI 产品实践后，我开始更在意能力边界、任务流拆解和组织落地，希望把模型能力转化成团队能理解、能接入、能持续迭代的产品系统。",
    ],
    snapshotLabel: "个人快照",
    snapshotItems: [
      {
        label: "当前阶段",
        value: "研究生在读，持续积累 AI 产品与体验落地经验",
      },
      {
        label: "求职方向",
        value: "AI 产品经理 / Agent 产品，偏应用层与工作流产品",
      },
      {
        label: "协作方式",
        value: "喜欢和设计、研发、业务一起快速对齐并推进",
      },
    ],
    focusLabel: "当前最关注的事",
    focusItems: [
      "把复杂 AI 能力整理成清晰的任务流、状态流和信息结构，而不是只堆功能。",
      "在前台体验与后台配置之间找到产品化平衡，让系统既可用也可扩展。",
      "面对模糊问题时，先定义边界和优先级，再推动方案落地与持续迭代。",
    ],
    strengthsLabel: "我更稳定的三项能力",
    mediaLabel: "现场补充",
    blocks: [
      {
        title: "设计背景",
        description: "工业设计训练让我更敏感于体验、信息表达与落地细节。",
      },
      {
        title: "AI 产品方向",
        description: "关注 AI 应用与 Agent 产品，把模型能力转成可执行、可追踪的工作流。",
      },
      {
        title: "工作方式",
        description: "习惯先拆问题与边界，再推进方案、细节与协作节奏。",
      },
    ],
    media: [
      {
        src: "/images/about/about-01.jpg",
        alt: "于航在江南大学设计学院的个人状态照片",
        caption: "在设计学院的日常状态",
        width: 1600,
        height: 1099,
      },
      {
        src: "/images/about/about-02.jpg",
        alt: "于航参与校园线下活动的照片",
        caption: "校园活动中的交流与参与",
        width: 1600,
        height: 1099,
      },
      {
        src: "/images/about/about-03.jpg",
        alt: "于航在线下活动现场的照片",
        caption: "线下活动中的个人在场",
        width: 1600,
        height: 1053,
      },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "工业设计训练与产品战略研究，构成了我的方法基础",
    description:
      "一端是体验表达与用户洞察，一端是产品策略与问题定义，这也是我进入 AI 产品方向的重要起点。",
    items: [
      {
        school: "江南大学",
        period: "2024.09 - 2027.07",
        college: "设计学院",
        track: "工业设计与产品战略方向",
        degree: "研究生",
      },
      {
        school: "山东建筑大学",
        period: "2019.09 - 2023.07",
        college: "艺术学院",
        track: "工业设计专业（工科）",
        degree: "本科",
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "近两年的实习与项目经历，集中在 AI 产品与体验落地",
    description:
      "从任务型 AI 工作台、企业级 AI 助手，到无障碍体验策划，我持续在不同场景里验证自己的产品方法与协作能力。",
    items: [
      {
        period: "2025.09 - 2026.04",
        company: "百度（中国）有限公司",
        role: "AI 产品经理",
        mediaLabel: "现场补充",
        projects: [
          "研判助手｜多 Agent 协同侦搜大模型",
          "数探｜亿级数据智能化过滤与治理平台",
        ],
        summary:
          "围绕公安复杂侦搜任务构建任务型 AI 产品工作台，负责前台关键模块与后台配置能力建设。",
        results: [
          "负责态势分析、历史任务列表、任务空间、文件空间、因事研判、案件串并等关键链路。",
          "推动用户配置、菜单管理、工具管理等后台能力建设，打通权限化治理与工具接入机制。",
          "支撑全域智搜 MVP 覆盖 4 个警种场景，并将单案分析耗时从 24 小时压缩至 4 小时。",
        ],
        tags: ["Task-centric AI", "Multi-Agent", "RAG", "任务状态驱动 UI"],
        media: [
          {
            src: "/images/experience/baidu/baidu-01.jpg",
            alt: "于航在百度实习期间参加线下活动的照片 1",
            caption: "百度阶段的线下活动片段",
            width: 1600,
            height: 1070,
          },
          {
            src: "/images/experience/baidu/baidu-02.jpg",
            alt: "于航在百度实习期间的工作交流照片 2",
            caption: "工作日常中的团队交流",
            width: 1600,
            height: 1052,
          },
          {
            src: "/images/experience/baidu/baidu-03.jpg",
            alt: "于航在百度实习期间的活动记录照片 3",
            caption: "阶段性活动记录",
            width: 1600,
            height: 1024,
          },
          {
            src: "/images/experience/baidu/baidu-04.jpg",
            alt: "于航在百度实习期间的团队现场照片 4",
            caption: "实习现场与团队氛围",
            width: 1600,
            height: 1062,
          },
          {
            src: "/images/experience/baidu/baidu-05.jpg",
            alt: "于航在百度实习期间的园区现场照片 5",
            caption: "办公园区外的现场片段",
            width: 1600,
            height: 1070,
          },
        ],
      },
      {
        period: "2025.05 - 2025.09",
        company: "江苏雅迪科技有限公司",
        role: "AI 产品经理",
        mediaLabel: "现场补充",
        projects: ["AIDI｜企业级 AI 智能助手平台迭代项目"],
        summary:
          "参与企业级 AI 助手平台迭代，关注多角色协作场景下的产品路径、配置机制与使用体验。",
        results: [
          "梳理平台内不同角色的核心任务流与使用边界，帮助需求收敛与优先级判断。",
          "协同推进平台迭代需求设计，兼顾前台使用体验与后台配置管理。",
          "从企业场景出发沉淀 AI 助手产品化思路，为后续能力扩展留出结构空间。",
        ],
        tags: ["Enterprise AI", "产品迭代", "配置机制", "多角色体验"],
        media: [
          {
            src: "/images/experience/yadea/yadea-01.jpg",
            alt: "于航在雅迪阶段的团队现场照片 1",
            caption: "雅迪阶段的团队现场",
            width: 1600,
            height: 1061,
          },
          {
            src: "/images/experience/yadea/yadea-02.jpg",
            alt: "于航在雅迪阶段的协作记录照片 2",
            caption: "企业场景中的协作记录",
            width: 1600,
            height: 1061,
          },
        ],
      },
      {
        period: "2025.02 - 2025.05",
        company: "无锡荟聚",
        role: "项目核心成员",
        mediaLabel: "现场补充",
        projects: ["春风好轻松｜盲健共创市集策划项目"],
        summary:
          "围绕盲健共创主题参与项目策划与落地，从服务体验与活动机制角度组织线下方案。",
        results: [
          "参与项目主题定义、场景设计与执行方案梳理，推动活动机制更清晰可落地。",
          "在共创与无障碍视角下优化参与体验，让活动叙事更有温度与可理解性。",
          "协同多方资源推进项目落地，强化从概念到执行的闭环能力。",
        ],
        tags: ["服务体验", "共创策划", "线下落地", "跨团队协同"],
        media: [
          {
            src: "/images/experience/livat/livat-01.jpg",
            alt: "于航在无锡荟聚项目现场的照片 1",
            caption: "无锡荟聚项目现场",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-02.jpg",
            alt: "于航在无锡荟聚共创活动中的照片 2",
            caption: "共创活动的执行片段",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-03.jpg",
            alt: "于航在无锡荟聚项目中的活动照片 3",
            caption: "品牌与无障碍体验结合的现场",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-04.jpg",
            alt: "于航在无锡荟聚市集活动中的照片 4",
            caption: "市集活动中的在场记录",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-05.jpg",
            alt: "于航在无锡荟聚项目的活动协同照片 5",
            caption: "线下协同与活动氛围",
            width: 1600,
            height: 1099,
          },
        ],
      },
    ],
  },
  projectHighlights: {
    eyebrow: "Selected Projects",
    title: "代表性的三类项目实践",
    description: "覆盖任务型 AI、企业级 AI 平台迭代与无障碍体验策划。",
    quickJumpLabel: "项目定位",
    collapseLabel: "收起完整案例",
    items: [
      {
        anchorId: "selected-project-research-assistant",
        title: "研判助手｜多 Agent 协同侦搜大模型",
        label: "重点案例",
        period: "百度｜2025.09 - 2026.04",
        description:
          "面向公安复杂侦搜任务的 Task-centric AI 产品，通过 Multi-Agent、RAG 与 NL2SQL 组织完整的研判闭环。",
        background:
          "服务多警种复杂研判场景，目标是把碎片化工具升级为可执行、可追踪的 AI 工作台。",
        role:
          "负责态势分析、历史任务列表、任务空间、文件空间、因事研判、案件串并，以及后台用户、菜单、工具管理等关键模块。",
        actions: [
          "重构前台任务执行与结果组织链路。",
          "打通历史任务、文件空间与后台工具管理机制。",
          "推动产品从问答式交互走向任务状态驱动 UI。",
        ],
        outcomes: [
          "全域智搜 MVP 覆盖 4 个警种业务场景。",
          "自由研判扩展至 2 个数据平台，数探 + LBS 覆盖 2 个重点场景。",
          "单案分析耗时从 24 小时缩短至 4 小时。",
        ],
        metrics: ["4 个警种", "24h → 4h", "Task-centric AI"],
        ctaLabel: "查看完整案例",
        href: "#selected-project-research-assistant",
        featured: true,
      },
      {
        anchorId: "selected-project-aidi",
        title: "AIDI｜企业级 AI 智能助手平台迭代项目",
        label: "平台迭代",
        period: "江苏雅迪｜2025.05 - 2025.09",
        description:
          "围绕企业内部协同与效率场景，参与企业级 AI 智能助手平台的迭代设计与能力梳理。",
        background:
          "项目重点在于提升多角色使用路径的清晰度，以及前后台配置关系的稳定性。",
        role:
          "作为 AI 产品经理参与平台迭代，围绕角色差异、需求边界与配置逻辑推进方案设计。",
        actions: [
          "梳理不同角色的核心任务流与产品边界。",
          "协同推进功能迭代与后台配置机制设计。",
          "从企业场景中沉淀可复用的 AI 助手产品化思路。",
        ],
        outcomes: [
          "帮助需求范围更聚焦，优先级判断更清晰。",
          "让前台体验与后台管理的联动关系更顺畅。",
          "为后续能力扩展与组织内落地建立更清晰的产品框架。",
        ],
        metrics: ["Enterprise AI", "多角色协作", "平台迭代"],
      },
      {
        anchorId: "selected-project-spring-breeze",
        title: "春风好轻松｜盲健共创市集策划项目",
        label: "体验策划",
        period: "无锡荟聚｜2025.02 - 2025.05",
        description:
          "围绕盲健共创主题的市集策划项目，将品牌叙事、无障碍体验与线下执行组织在同一场景中。",
        background:
          "项目强调公共活动中的包容性体验，以及品牌表达与社会议题之间的连接方式。",
        role:
          "作为项目核心成员，参与主题定义、场景设计、活动机制与现场落地协同。",
        actions: [
          "从盲健共创视角重组活动叙事与参与路径。",
          "兼顾品牌表达、参与者触点与无障碍体验细节。",
          "协同多方资源推进活动方案落地。",
        ],
        outcomes: [
          "提升活动的可理解性、参与感与现场体验完整度。",
          "让品牌表达与社会议题形成更清晰的连接。",
          "成为我作品集中较具代表性的社会创新项目之一。",
        ],
        metrics: ["无障碍体验", "品牌叙事", "多方协同"],
      },
    ],
  },
  flagshipProject: {
    eyebrow: "Flagship Project",
    title: "研判助手",
    subtitle: "把问答式工具升级为任务型 AI 研判工作台",
    description:
      "这是我在百度实习期间参与最深、责任最重的项目，也最能代表我在 AI 产品结构设计、复杂任务流程组织与前后台协同上的实践。",
    overview: {
      label: "项目简要介绍",
      oneLiner:
        "研判助手是一款面向公安复杂侦搜任务的 Task-centric AI 产品，融合 Multi-Agent、RAG、NL2SQL 与 Skills 等能力，帮助用户完成从线索输入、任务规划、工具执行到结果输出的完整研判闭环。",
      users:
        "公安多警种一线业务人员与研判人员，包括刑侦、经侦、反诈、治安、情指等场景下的业务使用者；同时覆盖具备后台配置需求的系统管理员与运营配置人员。",
      problem:
        "传统警务研判存在多警种数据孤岛、任务链路长、人工分析效率低、执行过程不透明、复杂任务难以通过单轮问答完成等问题。",
      value:
        "通过任务拆解、工具调用、数据查询、知识问答与结果聚合，提升复杂研判任务的执行效率、过程可理解性与结果可信度，并支撑多警种、多场景的持续扩展。",
      tags: ["Task-centric AI", "Multi-Agent", "RAG", "NL2SQL", "Skills / Tools", "RBAC + ABAC"],
    },
    architecture: {
      label: "整体架构",
      flowTitle: "输入到输出链路",
      flow: [
        "用户输入线索 / 问题 / 文件 / 图片",
        "系统进行 Query 判断与任务规划",
        "Agent 拆解任务并分配执行",
        "调用知识库、数据表、调证工具与第三方能力",
        "中间结果在任务空间 / 文件空间 / 导图空间中组织展示",
        "输出研判结论、侦察导图或分析报告，并沉淀为可追溯历史任务",
      ],
      layers: [
        {
          title: "用户交互层",
          description: "态势分析、超级搜索、因案研判、因事研判、案件串并、系统管理等前台业务入口与任务界面。",
        },
        {
          title: "任务编排层",
          description: "Query 判断与改写、任务拆解、Agent 协同、状态跟踪、任务流调度。",
        },
        {
          title: "能力组件层",
          description: "RAG、NL2SQL、Skills / Tools、知识检索、推理分析、多模态输入处理。",
        },
        {
          title: "数据与系统底座层",
          description: "多源业务数据、私有知识库、RBAC + ABAC 权限体系、日志、配置中心、工具管理。",
        },
      ],
      capabilities: [
        "Multi-Agent 协同",
        "RAG 检索增强",
        "NL2SQL 数据表查询",
        "Skills / 工具调用",
        "任务状态驱动 UI",
        "导图空间",
        "文件空间",
        "历史任务持久化",
        "权限管理与工具管理底座",
      ],
    },
    productMap: {
      label: "职责版图",
      legend: [
        { status: "owned", label: "我负责" },
        { status: "deep", label: "深度参与" },
        { status: "collab", label: "协同参与" },
      ],
      groups: [
        {
          title: "用户侧",
          items: [
            {
              name: "态势分析",
              status: "owned",
              description: "用区域统计、地图联动与辖区警情展示，帮助用户快速理解宏观态势。",
            },
            {
              name: "超级搜索 - 历史任务列表",
              status: "owned",
              description: "管理任务生成、搜索与追溯，支撑连续分析和复用。",
            },
            {
              name: "超级搜索 - 任务空间",
              status: "owned",
              description: "聚合执行状态与中间结果，让复杂任务推进过程可见。",
            },
            {
              name: "超级搜索 - 文件空间",
              status: "owned",
              description: "管理材料与附件，支持分层存储、预览、引用和下载。",
            },
            {
              name: "超级搜索 - 思考模式 / 规划视图 / 导图空间 / 参考来源",
              status: "collab",
              description: "帮助用户理解任务规划逻辑、参考来源与关系结构。",
            },
            {
              name: "因案研判",
              status: "collab",
              description: "围绕案件组织多线索信息与结构化分析过程。",
            },
            {
              name: "因事研判",
              status: "owned",
              description: "以单实体或单事件为核心展开自由调证与推理闭环。",
            },
            {
              name: "案件串并",
              status: "owned",
              description: "支持跨案件的线索关联、比对与串并分析。",
            },
            {
              name: "系统管理",
              status: "collab",
              description: "承接前台能力配置、菜单组织与系统级设置。",
            },
          ],
        },
        {
          title: "后台侧",
          items: [
            {
              name: "用户配置",
              status: "owned",
              description: "管理用户账号、角色分配与使用范围，是权限治理的基础入口。",
            },
            {
              name: "应用配置",
              status: "collab",
              description: "配置不同业务场景下的应用能力、入口策略与使用方式。",
            },
            {
              name: "权限配置",
              status: "collab",
              description: "控制不同角色对数据、工具与模块的访问边界。",
            },
            {
              name: "菜单管理",
              status: "owned",
              description: "组织前后台导航结构与功能入口，保证不同角色进入正确链路。",
            },
            {
              name: "工具管理",
              status: "owned",
              description: "配置技能与工具的接入、启停与可调用范围，支撑能力扩展。",
            },
          ],
        },
      ],
      depthSummary: [
        "深度参与超级搜索整体任务工作台的产品体验设计。",
        "深度参与前台任务执行与结果组织相关链路。",
        "深度参与自由研判相关业务场景的产品化承接。",
        "深度参与前后台联动的菜单、用户与工具配置机制。",
      ],
      collabSummary: [
        "协同参与多警种场景拓展与能力落地。",
        "协同参与因案研判与导图空间等相关链路。",
        "协同参与应用配置、权限配置等后台支撑能力。",
      ],
    },
    results: {
      label: "工作成果",
      metrics: [
        { value: "4", suffix: "个警种场景", label: "全域智搜 MVP 覆盖" },
        { value: "2", suffix: "个数据平台", label: "自由研判扩展" },
        { value: "2", suffix: "个重点场景", label: "数探 + LBS 覆盖" },
        { value: "24h → 4h", suffix: "", label: "单案分析耗时" },
      ],
      items: [
        {
          action: "负责态势分析模块",
          outcome: "设计区域数据统计、地图联动与子辖区警情展示能力，增强宏观态势判断效率。",
          metric: "区域警情查询与可视化表达能力增强",
        },
        {
          action: "建立历史任务列表",
          outcome: "打通任务生成、搜索、重命名、删除与持久化机制，让任务复用与追溯更顺畅。",
          metric: "任务复用、追溯与连续分析能力提升",
        },
        {
          action: "搭建任务空间",
          outcome: "聚合工具执行状态、调证结果、查询结果与分析结果，提高复杂任务执行过程的透明度。",
          metric: "AI 中间结果更可理解、更可控",
        },
        {
          action: "设计文件空间",
          outcome: "通过两级树状结构与文档预览、引用、下载能力，支撑复杂任务中的材料管理。",
          metric: "多文档协同与材料管理能力强化",
        },
        {
          action: "推进因事研判模块",
          outcome: "围绕单个实体线索设计自由调证与研判闭环，承接自由研判核心场景。",
          metric: "单线索调证与侦察导图生成能力提升",
        },
        {
          action: "建设案件串并模块",
          outcome: "支持多案件线索关联分析与关系展示，提升跨案件串联效率。",
          metric: "跨案件线索串联与关联研判能力增强",
        },
        {
          action: "建设后台配置能力",
          outcome: "负责用户配置、菜单管理、工具管理，支撑前台能力的权限化配置与工具接入。",
          metric: "系统可配置性、可治理性、可扩展性提升",
        },
        {
          action: "推动产品范式升级",
          outcome: "深度参与超级搜索任务型产品框架建设，推动 AI 能力从问答式交互转向任务状态驱动 UI。",
          metric: "从工具型 AI 升级为任务型 AI 工作台",
        },
      ],
    },
    okr: {
      label: "OKR",
      summary: "围绕产品力、多警种能力与任务型体验建设的阶段性收束。",
      items: [
        {
          code: "O1",
          title: "产品力建设",
          objective: "推动大模型自由研判扩展多警种，扩大覆盖场景并加速产品落地。",
          keyResults: [
            "自由研判在反诈场景持续深化，扩展经侦云、探照灯等数据平台接入。",
            "全域智搜 MVP 上线，覆盖 4 个警种业务场景。",
          ],
        },
        {
          code: "O2",
          title: "多警种能力建设",
          objective: "加强公安大模型多警种适配能力，提升轻量化原子能力供给。",
          keyResults: [
            "新增侦搜技战法技能，提升轻量化原子能力的广度与深度。",
            "优化意图识别与线索挖掘能力，支撑“小蜜蜂”生态规模化拓展。",
          ],
        },
        {
          code: "O3",
          title: "任务型产品体验建设",
          objective: "推动研判助手从问答式工具升级为可执行、可追踪、可管理的任务型 AI 产品。",
          keyResults: [
            "完成历史任务列表、任务空间、文件空间等关键模块建设，打通任务沉淀、执行展示与材料管理链路。",
            "完成用户配置、菜单管理、工具管理等后台支撑能力建设，提升系统可配置性与工具扩展能力。",
          ],
        },
      ],
    },
    assets: {
      label: "后续可继续扩展的证明材料",
      items: ["架构图", "流程图", "页面原型图", "截图展示", "脱敏附件"],
    },
  },
  skills: {
    eyebrow: "Skills",
    title: "能力结构",
    description: "当前能力组合主要围绕产品、AI、数据、设计与协作工具五个维度展开。",
    groups: [
      {
        title: "产品能力",
        items: ["用户研究", "需求分析", "PRD 撰写", "信息架构", "高保真原型", "项目推进"],
      },
      {
        title: "AI 产品能力",
        items: ["Agent 产品理解", "RAG 相关认知", "多步任务型产品设计", "Prompt 协作", "AI 功能测试与反馈闭环", "数据飞轮意识"],
      },
      {
        title: "数据能力",
        items: ["SQL 数据处理", "指标分析", "效果复盘", "Badcase 分析"],
      },
      {
        title: "设计能力",
        items: ["Figma", "Axure", "交互设计", "视觉规范"],
      },
      {
        title: "AI 协作 / 工具能力",
        items: ["ChatGPT", "Claude", "Gemini", "XMind", "Codex"],
      },
    ],
  },
  awards: {
    eyebrow: "Selected Awards",
    title: "部分奖项与认可",
    description: "来自设计、体验与创新方向的阶段性认可，也构成了我作品集的重要补充。",
    secondaryLabel: "其他奖项",
    featured: [
      {
        title: "第九届“米兰设计周-中国高校设计学科师生优秀作品展”（全国总决赛）",
        result: "二等奖",
        note: "证明我具备把概念表达、方案完成度与设计叙事整合到同一作品中的能力。",
      },
      {
        title: "2025 home+国际服务设计大赛",
        result: "优秀奖",
        note: "说明我不仅关注产品形态，也能从服务流程、触点设计与整体体验角度思考问题。",
      },
      {
        title: "DIA 第十届中国设计智造大奖（全国总决赛）",
        result: "佳作奖",
        note: "体现了我在设计创新、落地逻辑与产业关联性上的综合能力。",
      },
      {
        title: "UXDA 第十七届国际用户创新体验设计大赛（全国总决赛）",
        result: "三等奖",
        note: "证明我在用户体验、交互逻辑与完整体验系统构建上具备稳定的设计判断力。",
      },
    ],
    secondary: [
      "第九届“米兰设计周-中国高校设计学科师生优秀作品展”（江苏赛区）/ 一等奖",
      "第十三届未来设计师全国高校数字艺术设计大赛（江苏赛区）/ 一等奖",
      "第十三届未来设计师全国高校数字艺术设计大赛（浙江赛区）/ 三等奖",
      "第十届两岸新锐设计竞赛·华灿奖（全国总决赛）/ 三等奖",
      "第十届两岸新锐设计竞赛·华灿奖（区赛）/ 二等奖",
    ],
  },
  resume: {
    eyebrow: "Resume",
    title: "简历与快速了解入口",
    description: "适合投递附件、面试前预读和一页式浏览。",
    cards: [
      {
        title: "下载完整简历",
        description: "完整 PDF 简历，适合作为正式投递附件或在面试前进行快速预读。",
        href: "/files/yuhang-resume.pdf",
        cta: "下载简历",
        meta: "PDF · 完整版",
      },
      {
        title: "在线查看 Resume",
        description: "一页式在线简历，适合在面试前快速了解我的教育、经历与能力结构。",
        href: "/resume",
        cta: "在线查看",
        meta: "Web · 一页式",
      },
    ],
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "作品集与项目资料",
    description: "如果你希望进一步了解我的设计训练、项目过程与最终产出，可以从下面的资料进入。",
    items: [
      {
        title: "完整作品集",
        description: "系统查看我的工业设计训练、产品思考方式与跨项目方法脉络。",
        context: "适合先整体了解我",
        actionLabel: "查看资料",
        href: "https://pan.baidu.com/s/11N6Y3mlemXhG-a99hrQCIw?pwd=1234",
      },
      {
        title: "UniGrip",
        description: "聚焦产品定义、体验设计与方案表达的代表项目资料。",
        context: "适合看设计与问题定义",
        actionLabel: "查看资料",
        href: "https://pan.baidu.com/s/1q83Wg9aevSsH2VMc-O9vXQ?pwd=1234",
      },
      {
        title: "MediCruise",
        description: "补充医疗与跨领域设计项目，帮助了解我的场景迁移能力。",
        context: "适合看跨领域项目",
        actionLabel: "查看资料",
        href: "https://pan.baidu.com/s/1HaMCB138HvuJpP7N8hw3Mg?pwd=1234",
      },
    ],
    platform: "百度网盘",
    password: "1234",
  },
  codex: {
    eyebrow: "Built with Codex",
    title: "与 Codex 协作完成",
    description:
      "这个站点由我先定义信息结构、视觉约束与内容框架，再与 Codex 协作完成前端实现和迭代优化。",
    steps: [
      {
        title: "明确定位与结构",
        description: "先梳理受众、内容优先级与页面层级，让表达更贴近招聘场景。",
      },
      {
        title: "拆分组件与实现",
        description: "把内容、设计 token、组件职责与技术栈一起纳入约束，确保生成结果可维护、可继续迭代。",
      },
      {
        title: "打磨文案与层级",
        description: "围绕文案密度、视觉成熟度与滚动节奏持续调整，减少模板感与说明书语气。",
      },
      {
        title: "完成运行验证",
        description: "补齐本地运行、构建、联系表单与部署说明，让结果能够直接打开、查看与分享。",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "欢迎联系我",
    description:
      "如果你在寻找兼顾体验、结构化思考与 AI 产品落地能力的产品经理，欢迎直接与我联系。",
    methods: [
      { label: "邮箱", value: "18754153867@163.com", href: "mailto:18754153867@163.com" },
      { label: "微信 / 手机", value: "18754153867", href: "tel:18754153867" },
    ],
    helper: "也欢迎先查看简历与作品集，再决定是否安排进一步沟通。",
    form: {
      name: "Name",
      email: "Email",
      company: "Company / Team",
      message: "Message",
      submit: "发送联系信息",
      submitting: "发送中...",
      success: "已为你打开默认邮件客户端并填入草稿；如果没有自动打开，也欢迎直接通过邮箱联系我。",
      error: "未能打开邮件客户端，请直接通过邮箱联系我。",
      required: "请补充必填信息。",
      emailInvalid: "请输入有效邮箱地址。",
      messageTooShort: "请至少输入 10 个字符，让我更快理解你的需求。",
    },
  },
  floatingActions: {
    project: "项目",
    resume: "简历",
    contact: "联系",
  },
  footer: "© 2026 于航 · Built with Next.js, Tailwind, Framer Motion and Codex.",
} as const;

const en = {
  meta: {
    name: "Yuhang Yu",
    positioning: "AI Product Manager",
    rolePrefix: "AI Product Manager",
    roleSuffix: "M.A. Candidate in Industrial Design & Product Strategy",
    oneLiner:
      "Grounded in experience design, sharp on AI product delivery, and comfortable turning complexity into a structured, executable product system.",
    shortDescription:
      "Focused on AI applications and agent products, with a background in industrial design, structured product thinking, and 0-to-1 execution.",
    email: "18754153867@163.com",
    phone: "18754153867",
    availability: "Target roles: AI Product Manager / Product Manager, especially AI applications and agent products",
  },
  navigation: [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "selected-projects", label: "Selected Projects" },
    { id: "skills", label: "Skills" },
    { id: "awards", label: "Awards" },
    { id: "resume", label: "Resume" },
    { id: "portfolio", label: "Portfolio" },
    { id: "built-with-codex", label: "Codex" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    badge: "AI Product Manager",
    audience: "Focused on AI applications, agent products, and experience-led product work",
    title: "Yuhang Yu",
    roleLine: "AI Product Manager | Industrial Design & Product Strategy Graduate Student",
    message:
      "My design background keeps me close to experience and expression. My AI product practice keeps me grounded in model boundaries and deployment paths. I want to build AI products that are genuinely usable and iteratively improvable.",
    tags: ["AI Product", "Design x Product", "Built with Codex"],
    quickFacts: [
      { label: "Current", value: "Graduate student at Jiangnan University" },
      { label: "Seeking", value: "AI Product Manager / Agent Product roles" },
      { label: "Graduation", value: "July 2027" },
    ],
    ctas: {
      project: "View projects",
      resume: "Download resume",
      contact: "Contact me",
    },
    supportTitle: "What I bring to a team",
    supportPoints: [
      "I can turn complex AI capability into product flows that people can actually understand and use.",
      "I balance experience quality, product structure, and cross-functional execution.",
      "I am comfortable working from early framing through iterative launch and refinement.",
    ],
  },
  about: {
    eyebrow: "About Me",
    title: "Design training, AI product practice, and a strong execution rhythm define my current profile",
    description:
      "I am looking for AI product roles where product structure, user experience, and fast iteration all matter.",
    introLabel: "Why AI product work fits me",
    introLead:
      "I did not arrive at product work through a single PM track. My current perspective was built gradually through design training, real project work, and the habit of pushing ambiguous work forward.",
    introParagraphs: [
      "A design background keeps me close to people in context. It also makes me pay attention to information hierarchy, interaction flow, and whether a product is genuinely understandable and usable.",
      "In AI product work, I care more and more about capability boundaries, workflow decomposition, and organizational adoption. I want to turn model capability into systems a team can understand, plug into, and iterate on.",
    ],
    snapshotLabel: "Profile Snapshot",
    snapshotItems: [
      {
        label: "Current stage",
        value:
          "Graduate student continuing to build hands-on AI product and experience-shaping work",
      },
      {
        label: "Roles I seek",
        value:
          "AI Product Manager / Agent Product roles, especially application and workflow products",
      },
      {
        label: "Collaboration style",
        value:
          "I like aligning quickly with design, engineering, and business partners and moving work forward together",
      },
    ],
    focusLabel: "What I am focused on now",
    focusItems: [
      "Turning complex AI capability into clear task flow, state flow, and information structure instead of stacking disconnected features.",
      "Balancing frontstage experience with backstage configuration so a system can be both usable and extensible.",
      "When the problem is ambiguous, defining boundaries and priorities first, then pushing execution and iteration forward.",
    ],
    strengthsLabel: "The three strengths I trust most",
    mediaLabel: "Field moments",
    blocks: [
      {
        title: "Design foundation",
        description:
          "Industrial design training made me more sensitive to experience quality, information expression, and delivery detail.",
      },
      {
        title: "AI product focus",
        description:
          "I focus on AI applications and agent products that turn model capability into executable, traceable workflows.",
      },
      {
        title: "How I work",
        description:
          "I usually define the problem and constraints first, then move into solution detail and execution rhythm.",
      },
    ],
    media: [
      {
        src: "/images/about/about-01.jpg",
        alt: "Portrait of Yuhang Yu at Jiangnan University",
        caption: "A daily moment from design school",
        width: 1600,
        height: 1099,
      },
      {
        src: "/images/about/about-02.jpg",
        alt: "Yuhang Yu at an on-campus activity",
        caption: "Participation in an offline campus event",
        width: 1600,
        height: 1099,
      },
      {
        src: "/images/about/about-03.jpg",
        alt: "Yuhang Yu at an in-person activity",
        caption: "A personal moment from an offline event",
        width: 1600,
        height: 1053,
      },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Industrial design training and product strategy research shaped the way I work",
    description:
      "One side of my training is experience expression and user understanding. The other is problem framing and strategic thinking. Together they led me toward AI product work.",
    items: [
      {
        school: "Jiangnan University",
        period: "09/2024 - 07/2027",
        college: "School of Design",
        track: "Industrial Design & Product Strategy",
        degree: "Master's Degree",
      },
      {
        school: "Shandong Jianzhu University",
        period: "09/2019 - 07/2023",
        college: "School of Art",
        track: "Industrial Design (Engineering Track)",
        degree: "Bachelor's Degree",
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Recent work across AI products, enterprise tooling, and inclusive experience design",
    description:
      "My recent work spans task-centric AI products, enterprise AI platform iteration, and public-facing service experience projects.",
    items: [
      {
        period: "09/2025 - 04/2026",
        company: "Baidu, Inc.",
        role: "AI Product Manager",
        mediaLabel: "Field moments",
        projects: [
          "Research Assistant | Multi-agent investigative intelligence model",
          "DataScope | Intelligent filtering and governance platform for massive-scale data",
        ],
        summary:
          "Built a task-centric AI workspace for complex public-security investigation scenarios, owning key frontend modules and backend configuration capabilities.",
        results: [
          "Owned major workflows including situational analysis, historical task list, task space, file space, clue-based investigation, and case correlation.",
          "Helped build backend user, menu, and tool management to support permission-driven governance and tool integration.",
          "Supported the MVP launch across four police scenarios and reduced single-case analysis time from 24 hours to 4 hours.",
        ],
        tags: ["Task-centric AI", "Multi-Agent", "RAG", "State-driven UI"],
        media: [
          {
            src: "/images/experience/baidu/baidu-01.jpg",
            alt: "Yuhang Yu during an offline Baidu activity 1",
            caption: "Offline activity during the Baidu internship",
            width: 1600,
            height: 1070,
          },
          {
            src: "/images/experience/baidu/baidu-02.jpg",
            alt: "Yuhang Yu in a Baidu work scene 2",
            caption: "A moment of team interaction",
            width: 1600,
            height: 1052,
          },
          {
            src: "/images/experience/baidu/baidu-03.jpg",
            alt: "Yuhang Yu at a Baidu activity 3",
            caption: "A record of internship-stage activities",
            width: 1600,
            height: 1024,
          },
          {
            src: "/images/experience/baidu/baidu-04.jpg",
            alt: "Yuhang Yu with teammates at Baidu 4",
            caption: "Team atmosphere on site",
            width: 1600,
            height: 1062,
          },
          {
            src: "/images/experience/baidu/baidu-05.jpg",
            alt: "Yuhang Yu at Baidu campus 5",
            caption: "A scene outside the office campus",
            width: 1600,
            height: 1070,
          },
        ],
      },
      {
        period: "05/2025 - 09/2025",
        company: "Jiangsu Yadea Technology Co., Ltd.",
        role: "AI Product Manager",
        mediaLabel: "Field moments",
        projects: ["AIDI | Enterprise AI assistant platform iteration"],
        summary:
          "Worked on the iteration of an enterprise AI assistant platform, focusing on role-based workflows, configuration logic, and the overall usage experience.",
        results: [
          "Mapped key task flows and product boundaries for different user roles, improving requirement scoping and prioritization.",
          "Coordinated iteration planning with attention to both the user-facing experience and backend administration.",
          "Turned enterprise use cases into reusable product thinking for future AI capability expansion.",
        ],
        tags: ["Enterprise AI", "Iteration", "Configuration", "Multi-role UX"],
        media: [
          {
            src: "/images/experience/yadea/yadea-01.jpg",
            alt: "Yuhang Yu with the Yadea team 1",
            caption: "A team moment during the Yadea stage",
            width: 1600,
            height: 1061,
          },
          {
            src: "/images/experience/yadea/yadea-02.jpg",
            alt: "Yuhang Yu in a Yadea collaboration setting 2",
            caption: "Collaboration in an enterprise setting",
            width: 1600,
            height: 1061,
          },
        ],
      },
      {
        period: "02/2025 - 05/2025",
        company: "Wuxi LIVAT",
        role: "Core Project Member",
        mediaLabel: "Field moments",
        projects: ["Spring Breeze, Easy Mind | Co-creation market for blind and sighted participants"],
        summary:
          "Contributed to project planning and delivery around an inclusive co-creation market, with a focus on service experience and execution structure.",
        results: [
          "Participated in theme framing, scenario design, and execution planning to make the event more coherent and executable.",
          "Improved participation experience from an accessibility and co-creation perspective.",
          "Coordinated multiple stakeholders and strengthened my concept-to-delivery capability.",
        ],
        tags: ["Service experience", "Co-creation", "Offline delivery", "Cross-team collaboration"],
        media: [
          {
            src: "/images/experience/livat/livat-01.jpg",
            alt: "Yuhang Yu at the Wuxi LIVAT project site 1",
            caption: "On site at the Wuxi LIVAT project",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-02.jpg",
            alt: "Yuhang Yu at a co-creation activity 2",
            caption: "Execution during the co-creation event",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-03.jpg",
            alt: "Yuhang Yu at a LIVAT project activity 3",
            caption: "Where brand narrative met accessibility",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-04.jpg",
            alt: "Yuhang Yu at the market activity 4",
            caption: "A moment from the market event",
            width: 1600,
            height: 1099,
          },
          {
            src: "/images/experience/livat/livat-05.jpg",
            alt: "Yuhang Yu during project coordination at LIVAT 5",
            caption: "Offline coordination and event atmosphere",
            width: 1600,
            height: 1099,
          },
        ],
      },
    ],
  },
  projectHighlights: {
    eyebrow: "Selected Projects",
    title: "Selected project work",
    description:
      "A concise view of my practice across task-centric AI, enterprise AI platform iteration, and inclusive experience design.",
    quickJumpLabel: "Jump to",
    collapseLabel: "Collapse full case",
    items: [
      {
        anchorId: "selected-project-research-assistant",
        title: "Research Assistant | Multi-agent investigative intelligence model",
        label: "Flagship case",
        period: "Baidu | 09/2025 - 04/2026",
        description:
          "A task-centric AI product for complex public-security investigation work, combining multi-agent collaboration, RAG, and NL2SQL into one end-to-end workflow.",
        background:
          "The goal was to move beyond fragmented tools and create an AI workspace that could execute, track, and explain complex investigation tasks.",
        role:
          "I owned key modules including situational analysis, history list, task space, file space, clue-based investigation, case correlation, and backend user/menu/tool management.",
        actions: [
          "Restructured the execution and result-organization flow on the front end.",
          "Connected history, file management, and backend tool governance into one coherent system.",
          "Helped push the product from chat-style interaction toward a state-driven task UI.",
        ],
        outcomes: [
          "Supported the MVP across four police scenario groups.",
          "Extended free-form investigation into two data platforms and expanded DataScope + LBS into two key scenarios.",
          "Reduced single-case analysis time from 24 hours to 4 hours.",
        ],
        metrics: ["4 scenario groups", "24h → 4h", "Task-centric AI"],
        ctaLabel: "View full case",
        href: "#selected-project-research-assistant",
        featured: true,
      },
      {
        anchorId: "selected-project-aidi",
        title: "AIDI | Enterprise AI assistant platform iteration",
        label: "Platform iteration",
        period: "Yadea | 05/2025 - 09/2025",
        description:
          "An enterprise AI assistant platform iteration focused on role-based usage paths, product boundaries, and platform extensibility.",
        background:
          "The work centered on making the platform easier to use across different roles while keeping the admin-side configuration logic coherent.",
        role:
          "As an AI Product Manager, I worked on role differences, product scope, and the relationship between frontstage experience and backstage configuration.",
        actions: [
          "Mapped the core task flows and product boundaries for different user roles.",
          "Collaborated on feature iteration and backend configuration design.",
          "Turned enterprise use cases into reusable product thinking for future AI assistant expansion.",
        ],
        outcomes: [
          "Made requirement scope and prioritization clearer.",
          "Improved the connection between user-facing experience and admin management.",
          "Helped establish a cleaner product frame for future rollout and expansion.",
        ],
        metrics: ["Enterprise AI", "Multi-role workflows", "Platform iteration"],
      },
      {
        anchorId: "selected-project-spring-breeze",
        title: "Spring Breeze, Easy Mind | Co-creation market for blind and sighted participants",
        label: "Experience design",
        period: "Wuxi LIVAT | 02/2025 - 05/2025",
        description:
          "A co-creation market project that brought brand storytelling, accessibility, and offline experience design into a single public-facing event.",
        background:
          "The project focused on inclusive participation and on building a clearer connection between brand expression and social value.",
        role:
          "As a core project member, I contributed to concept framing, scenario design, event mechanics, and execution coordination.",
        actions: [
          "Reframed the event narrative from a blind-sighted co-creation perspective.",
          "Balanced brand expression, participant touchpoints, and accessibility details.",
          "Coordinated multiple stakeholders to move the plan into execution.",
        ],
        outcomes: [
          "Improved clarity, participation, and the overall on-site experience.",
          "Made the relationship between the brand story and the social theme more legible.",
          "Became one of the stronger social-innovation projects in my portfolio.",
        ],
        metrics: ["Accessibility", "Brand narrative", "Cross-team delivery"],
      },
    ],
  },
  flagshipProject: {
    eyebrow: "Flagship Project",
    title: "Research Assistant",
    subtitle: "From a Q&A tool to a task-centric AI investigation workspace",
    description:
      "This was the most substantial project during my Baidu internship and the one that best reflects my approach to AI product structure, complex workflow design, and frontstage-backstage coordination.",
    overview: {
      label: "Project overview",
      oneLiner:
        "Research Assistant is a task-centric AI product for complex public-security investigative work. It combines multi-agent collaboration, RAG, NL2SQL, and skills/tool orchestration to complete the full loop from clue intake to task planning, execution, and report output.",
      users:
        "Primary users include frontline officers and analysts across criminal investigation, economic crime, anti-fraud, public security, and command-intelligence scenarios, plus administrators and operation managers responsible for backend configuration.",
      problem:
        "Traditional police analysis is constrained by data silos, long task chains, low manual efficiency, opaque execution, and the inability to finish complex analysis through single-turn chat.",
      value:
        "The product upgrades an AI tool into a task-oriented system by combining decomposition, tool invocation, data querying, knowledge answering, and result aggregation to improve speed, transparency, trust, and extensibility.",
      tags: ["Task-centric AI", "Multi-Agent", "RAG", "NL2SQL", "Skills / Tools", "RBAC + ABAC"],
    },
    architecture: {
      label: "Architecture",
      flowTitle: "Input-to-output flow",
      flow: [
        "Users input clues, questions, files, or images",
        "The system judges and rewrites the query, then plans the task",
        "Agents decompose the task and execute in coordination",
        "Knowledge bases, structured tables, investigative tools, and third-party capabilities are invoked",
        "Intermediate results are organized inside task space, file space, and map space",
        "The system outputs investigative conclusions, relation maps, or analytical reports and persists the task history",
      ],
      layers: [
        {
          title: "User interaction layer",
          description: "Situational analysis, super search, case-based analysis, clue-based analysis, case correlation, and admin-facing interfaces.",
        },
        {
          title: "Task orchestration layer",
          description: "Query judgment and rewrite, task decomposition, agent coordination, status tracking, and workflow scheduling.",
        },
        {
          title: "Capability layer",
          description: "RAG, NL2SQL, skills/tools, knowledge retrieval, reasoning analysis, and multimodal input processing.",
        },
        {
          title: "Data & system foundation",
          description: "Multi-source business data, private knowledge base, RBAC + ABAC permissions, logs, config center, and tool management.",
        },
      ],
      capabilities: [
        "Multi-agent coordination",
        "RAG augmentation",
        "NL2SQL querying",
        "Skills / tool invocation",
        "State-driven task UI",
        "Map space",
        "File space",
        "Persistent task history",
        "Permission and tool management foundation",
      ],
    },
    productMap: {
      label: "Ownership map",
      legend: [
        { status: "owned", label: "Owned" },
        { status: "deep", label: "Deeply involved" },
        { status: "collab", label: "Collaborated" },
      ],
      groups: [
        {
          title: "User-facing modules",
          items: [
            {
              name: "Situational analysis",
              status: "owned",
              description: "Helps users read macro-level conditions through regional metrics, map linkage, and incident views.",
            },
            {
              name: "Super search - history list",
              status: "owned",
              description: "Manages task generation, search, and traceability for continued analysis.",
            },
            {
              name: "Super search - task space",
              status: "owned",
              description: "Aggregates execution state and intermediate output into one visible workspace.",
            },
            {
              name: "Super search - file space",
              status: "owned",
              description: "Handles layered material management with preview, reference, and download.",
            },
            {
              name: "Super search - thinking mode / planning view / map space / references",
              status: "collab",
              description: "Helps users understand planning logic, supporting references, and relationship views.",
            },
            {
              name: "Case-based analysis",
              status: "collab",
              description: "Supports structured analysis around a case by organizing multiple clue streams.",
            },
            {
              name: "Clue-based analysis",
              status: "owned",
              description: "Builds a free-form investigation loop around a single clue, entity, or event.",
            },
            {
              name: "Case correlation",
              status: "owned",
              description: "Connects clues across multiple cases and supports comparison and linkage reasoning.",
            },
            {
              name: "System management",
              status: "collab",
              description: "Supports frontstage configuration, menu organization, and system-level settings.",
            },
          ],
        },
        {
          title: "Admin modules",
          items: [
            {
              name: "User configuration",
              status: "owned",
              description: "Manages accounts, role allocation, and usage scope as the basis of permission governance.",
            },
            {
              name: "Application configuration",
              status: "collab",
              description: "Configures capability packages, entrances, and usage strategies for different scenarios.",
            },
            {
              name: "Permission configuration",
              status: "collab",
              description: "Controls role-based access boundaries across data, tools, and modules.",
            },
            {
              name: "Menu management",
              status: "owned",
              description: "Organizes navigation structure and feature entrances across frontstage and backstage modules.",
            },
            {
              name: "Tool management",
              status: "owned",
              description: "Configures tool and skill access, lifecycle, and callable scope to support extensibility.",
            },
          ],
        },
      ],
      depthSummary: [
        "Deeply involved in the overall task-workbench experience of super search.",
        "Deeply involved in execution and result-organization flows in the frontstage workspace.",
        "Deeply involved in how free-form investigation scenarios were productized.",
        "Deeply involved in the joint mechanism across menu, user, and tool configuration.",
      ],
      collabSummary: [
        "Collaborated on multi-scenario expansion across police departments.",
        "Collaborated on case-based analysis and map-space related flows.",
        "Collaborated on backend support capabilities such as app and permission configuration.",
      ],
    },
    results: {
      label: "Work delivered",
      metrics: [
        { value: "4", suffix: "scenario groups", label: "MVP coverage" },
        { value: "2", suffix: "data platforms", label: "Free investigation expanded" },
        { value: "2", suffix: "new coverage areas", label: "DataScope + LBS" },
        { value: "24h → 4h", suffix: "", label: "Single-case analysis" },
      ],
      items: [
        {
          action: "Owned the situational analysis module",
          outcome: "Designed regional stats, map linkage, and sub-jurisdiction incident displays to improve macro-level judgment.",
          metric: "Better regional querying and visual analysis",
        },
        {
          action: "Built the history task list",
          outcome: "Connected generation, search, rename, delete, and persistence to support reuse and traceability.",
          metric: "Higher continuity in repeated analysis",
        },
        {
          action: "Designed the task space",
          outcome: "Aggregated execution status, evidence output, query results, and analytical output into one clear workspace.",
          metric: "AI execution became more transparent and controllable",
        },
        {
          action: "Designed the file space",
          outcome: "Used a two-level tree, preview, reference, and download capability to support material management in complex tasks.",
          metric: "Stronger multi-document collaboration",
        },
        {
          action: "Drove clue-based investigation",
          outcome: "Designed the free-form investigation loop around a single entity clue and connected it with map generation.",
          metric: "Better single-clue investigation capability",
        },
        {
          action: "Built case correlation",
          outcome: "Supported relation analysis across multiple cases and exposed linked clues more clearly.",
          metric: "Faster cross-case reasoning",
        },
        {
          action: "Built backend configuration",
          outcome: "Owned user, menu, and tool management to support permissionized configuration and capability access.",
          metric: "Improved governance and scalability",
        },
        {
          action: "Pushed the product paradigm forward",
          outcome: "Helped turn super search from a Q&A utility into a task-centric AI workbench with state-driven UI.",
          metric: "A tool became a workspace",
        },
      ],
    },
    okr: {
      label: "OKRs",
      summary:
        "A closing view of the product, multi-scenario capability, and task-experience goals that framed the project.",
      items: [
        {
          code: "O1",
          title: "Product capability building",
          objective: "Expand free-form large-model investigation across police scenarios and accelerate product landing.",
          keyResults: [
            "Deepen anti-fraud scenarios and extend new data platforms such as Jingzhen Cloud and Searchlight.",
            "Launch the MVP and cover four police scenario groups.",
          ],
        },
        {
          code: "O2",
          title: "Multi-scenario capability",
          objective: "Improve the adaptability of public-security large models and increase supply of atomic capabilities.",
          keyResults: [
            "Add investigative tactics as skills to broaden and deepen atomic capability supply.",
            "Optimize intent recognition and clue mining to support ecosystem-level expansion.",
          ],
        },
        {
          code: "O3",
          title: "Task-centric product experience",
          objective: "Upgrade the assistant from a Q&A tool to an executable, traceable, and manageable task-centric AI product.",
          keyResults: [
            "Complete the history list, task space, and file space to connect task persistence, execution visibility, and material management.",
            "Complete user, menu, and tool management to improve configurability and tool extensibility.",
          ],
        },
      ],
    },
    assets: {
      label: "Proof assets I can keep adding next",
      items: ["Architecture diagrams", "Flow diagrams", "Wireframes", "Screenshots", "Sanitized attachments"],
    },
  },
  skills: {
    eyebrow: "Skills",
    title: "Capability Structure",
    description:
      "My current toolkit is best understood across product, AI, data, design, and collaboration workflows.",
    groups: [
      {
        title: "Product capability",
        items: ["User research", "Requirement analysis", "PRD writing", "Information architecture", "High-fidelity prototyping", "Project coordination"],
      },
      {
        title: "AI product capability",
        items: ["Agent product understanding", "RAG literacy", "Multi-step task design", "Prompt collaboration", "AI testing and feedback loops", "Data-flywheel thinking"],
      },
      {
        title: "Data capability",
        items: ["SQL processing", "Metric analysis", "Effect review", "Badcase analysis"],
      },
      {
        title: "Design capability",
        items: ["Figma", "Axure", "Interaction design", "Visual system"],
      },
      {
        title: "AI collaboration / tools",
        items: ["ChatGPT", "Claude", "Gemini", "XMind", "Codex"],
      },
    ],
  },
  awards: {
    eyebrow: "Selected Awards",
    title: "Selected Recognition",
    description:
      "A selected group of recognitions across design, experience, and innovation work.",
    secondaryLabel: "Other Awards",
    featured: [
      {
        title: "9th Milan Design Week – Outstanding Works Exhibition for Chinese University Design Faculty and Students (National Finals)",
        result: "Second Prize",
        note: "Shows my ability to combine concept expression, finish quality, and design storytelling in one coherent piece of work.",
      },
      {
        title: "2025 home+ International Service Design Competition",
        result: "Honorable Mention",
        note: "Shows that I can think beyond product form and work through service flow, touchpoints, and overall experience design.",
      },
      {
        title: "10th DIA China Design Intelligence Award (National Finals)",
        result: "Merit Award",
        note: "Reflects strength in design innovation, implementation logic, and connecting ideas to real-world industrial contexts.",
      },
      {
        title: "UXDA 17th International User Experience Innovation Competition (National Finals)",
        result: "Third Prize",
        note: "Shows stable judgment in user experience, interaction logic, and building complete experience systems.",
      },
    ],
    secondary: [
      "9th Milan Design Week – Outstanding Works Exhibition for Chinese University Design Faculty and Students (Jiangsu Division) / First Prize",
      "13th Future Designer National Digital Art & Design Awards (Jiangsu Division) / First Prize",
      "13th Future Designer National Digital Art & Design Awards (Zhejiang Division) / Third Prize",
      "10th Cross-Strait Emerging Design Competition · Huacan Award (National Finals) / Third Prize",
      "10th Cross-Strait Emerging Design Competition · Huacan Award (Regional Division) / Second Prize",
    ],
  },
  resume: {
    eyebrow: "Resume",
    title: "Résumé & Quick Overview",
    description:
      "Useful for applications, pre-interview review, and quick one-page browsing.",
    cards: [
      {
        title: "Download full résumé",
        description: "A complete PDF résumé prepared for formal applications and quick pre-interview review.",
        href: "/files/yuhang-resume.pdf",
        cta: "Download resume",
        meta: "PDF · Full version",
      },
      {
        title: "View online résumé",
        description: "A one-page résumé view for interviewers who want a quick pre-read before the conversation.",
        href: "/resume",
        cta: "Open résumé",
        meta: "Web · One-page view",
      },
    ],
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Portfolio & Project Materials",
    description:
      "If you want a deeper view of my design training, product process, and final outcomes, these links are the best place to start.",
    items: [
      {
        title: "Full portfolio",
        description: "A broad view of my industrial design background, product thinking, and cross-project method.",
        context: "Best for an overall review",
        actionLabel: "Open file",
        href: "https://pan.baidu.com/s/11N6Y3mlemXhG-a99hrQCIw?pwd=1234",
      },
      {
        title: "UniGrip",
        description: "A representative project package focused on framing, experience design, and solution storytelling.",
        context: "Best for design and problem framing",
        actionLabel: "Open file",
        href: "https://pan.baidu.com/s/1q83Wg9aevSsH2VMc-O9vXQ?pwd=1234",
      },
      {
        title: "MediCruise",
        description: "A complementary project package that shows how I work across healthcare and adjacent domains.",
        context: "Best for cross-domain work",
        actionLabel: "Open file",
        href: "https://pan.baidu.com/s/1HaMCB138HvuJpP7N8hw3Mg?pwd=1234",
      },
    ],
    platform: "Baidu Netdisk",
    password: "1234",
  },
  codex: {
    eyebrow: "Built with Codex",
    title: "Built in Collaboration with Codex",
    description:
      "I defined the information structure, visual constraints, and content direction first, then used Codex as a hands-on collaborator to implement and refine the frontend.",
    steps: [
      {
        title: "Frame the brief",
        description: "I set the audience, tone, priorities, and information hierarchy before moving into implementation.",
      },
      {
        title: "Translate into UI",
        description: "Content, design tokens, component boundaries, and the technical stack were treated as explicit constraints.",
      },
      {
        title: "Refine the narrative",
        description: "Copy density, layout rhythm, and information hierarchy were iterated until the site felt closer to a real brand page than a generated draft.",
      },
      {
        title: "Ship with verification",
        description: "Local verification, build readiness, README guidance, and form behavior were all checked so the site could actually run and be shared.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's Connect",
    description:
      "If you are hiring for an AI product role that values product structure, design sensitivity, and execution, I would be glad to speak.",
    methods: [
      { label: "Email", value: "18754153867@163.com", href: "mailto:18754153867@163.com" },
      { label: "WeChat / Phone", value: "18754153867", href: "tel:18754153867" },
    ],
    helper: "You are also welcome to review the résumé or portfolio first and reach out when the timing is right.",
    form: {
      name: "Name",
      email: "Email",
      company: "Company / Team",
      message: "Message",
      submit: "Send message",
      submitting: "Sending...",
      success: "Your default mail app has been opened with a drafted message. If it does not open automatically, please email me directly.",
      error: "I could not open your mail app. Please reach out by email directly.",
      required: "Please fill in the required fields.",
      emailInvalid: "Please enter a valid email address.",
      messageTooShort: "Please provide at least 10 characters so I can understand the request quickly.",
    },
  },
  floatingActions: {
    project: "Project",
    resume: "Resume",
    contact: "Contact",
  },
  footer: "© 2026 Yuhang Yu · Built with Next.js, Tailwind, Framer Motion, and Codex.",
} as const;

export const siteContent = { zh, en } as const;

export type SiteCopy = (typeof siteContent)[Locale];
export type SectionId = (typeof sectionIds)[number];
export type NavigationItem = SiteCopy["navigation"][number];
export type MediaItemData = SiteCopy["about"]["media"][number];
export type ExperienceItemData = SiteCopy["experience"]["items"][number];
export type ProjectHighlightData = SiteCopy["projectHighlights"]["items"][number];
export type SkillGroupData = SiteCopy["skills"]["groups"][number];
export type ResumeCardData = SiteCopy["resume"]["cards"][number];
export type PortfolioItemData = SiteCopy["portfolio"]["items"][number];
export type OwnershipLegend = SiteCopy["flagshipProject"]["productMap"]["legend"][number];
