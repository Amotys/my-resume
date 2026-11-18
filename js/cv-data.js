"use strict";

// 经常更新的简历资料都放在这里。姓名、求职方向和界面文案保留在 index.html / main.js。
// zh 和 en 必须一起填写；各个数组的顺序就是页面的显示顺序。
// 新增条目时复制同级对象即可，不需要新增编号、修改 HTML 或修改渲染逻辑。
// type 仅决定排版：list / education / experience / skills / portfolio。
const CV_DATA = {
  salary: {
    zh: "（1.2万-2.4万·12薪）",
    en: "CNY 12,000–24,000/month · 12 months"
  },
  profile: [
    {
      label: {
        zh: "年龄：",
        en: "Age:"
      },
      value: {
        zh: "31",
        en: "31"
      }
    },
    {
      label: {
        zh: "离职状态：",
        en: "Availability:"
      },
      value: {
        zh: "在职-月内到岗",
        en: "Employed · Available within a month"
      }
    },
    {
      label: {
        zh: "最高学历：",
        en: "Highest degree:"
      },
      value: {
        zh: "本科",
        en: "Bachelor's degree"
      }
    },
    {
      label: {
        zh: "意向城市：",
        en: "Preferred cities:"
      },
      value: {
        zh: "上海｜大连｜青岛",
        en: "Shanghai / Dalian / Qingdao"
      }
    },
    {
      label: {
        zh: "居住地：",
        en: "Location:"
      },
      value: {
        zh: "马鞍山-花山区",
        en: "Huashan District, Ma'anshan, China"
      }
    },
    {
      label: {
        zh: "政治面貌：",
        en: "Political affiliation:"
      },
      value: {
        zh: "普通公民",
        en: "Ordinary citizen"
      }
    },
    {
      label: {
        zh: "联系电话：",
        en: "Phone:"
      },
      value: {
        zh: "19921229649",
        en: "19921229649"
      },
      href: "tel:+8619921229649"
    },
    {
      label: {
        zh: "工作年限：",
        en: "Experience:"
      },
      value: {
        zh: "2.5年经验",
        en: "2.5 years"
      }
    },
    {
      label: {
        zh: "电子邮箱：",
        en: "Email:"
      },
      value: {
        zh: "amotyslee@gmail.com",
        en: "amotyslee@gmail.com"
      },
      href: "mailto:amotyslee@gmail.com",
      fullWidth: true
    }
  ],
  sections: [
    {
      type: "list",
      title: {
        zh: "个人优势",
        en: "Professional Summary"
      },
      items: [
        {
          zh: "2 年企业级软件开发经验。",
          en: "2 years of enterprise software development experience."
        },
        {
          zh: "主技术栈为 Vue3 + TypeScript。",
          en: "Primary technology stack: Vue3 + TypeScript."
        },
        {
          zh: "具备 B 端平台、企业 AI Agent、数据看板、实时互动与微信小程序项目经验。在既有架构与存量系统约束下，能够独立完成需求梳理、前端实现、REST API、权限逻辑、数据库调用、联调上线及后续维护。",
          en: "Experience with enterprise platforms, AI agents, data dashboards, real-time interaction and WeChat Mini Programs. Independently deliver requirements analysis, frontend implementation, REST APIs, authorization logic, database integration, release and maintenance within existing architectures and legacy systems."
        },
        {
          zh: "具备从 0 到 1 设计技术方案与工程边界的实践，关注复杂业务中的模块边界、数据可追溯性与长期维护成本。",
          en: "Hands-on experience designing technical solutions and engineering boundaries from the ground up, with a focus on module boundaries, data traceability and long-term maintenance costs in complex business systems."
        },
        {
          zh: "前端：Vue3、TypeScript、Element Plus、Vuetify3、Vue Router、Pinia、HTML / CSS、微信小程序。",
          en: "Frontend: Vue3, TypeScript, Element Plus, Vuetify3, Vue Router, Pinia, HTML / CSS, WeChat Mini Programs."
        },
        {
          zh: "数据可视化 / 实时：ECharts、复杂业务看板、WebSocket、消息同步与实时交互。",
          en: "Visualization / real-time: ECharts, complex business dashboards, WebSocket, message synchronization and real-time interaction."
        },
        {
          zh: "后端 / 数据：Node.js / Express、PHP、REST API、MySQL、PostgreSQL / pgvector、权限逻辑、缓存设计。",
          en: "Backend / data: Node.js / Express, PHP, REST APIs, MySQL, PostgreSQL / pgvector, authorization logic and caching."
        },
        {
          zh: "工程化：Vite、ESLint、Vitest、Git / GitHub、模块边界与类型建模、技术文档。",
          en: "Engineering: Vite, ESLint, Vitest, Git / GitHub, module boundaries, type modeling and technical documentation."
        },
        {
          zh: "AI / Agent：LLM Responses API、Tool Calling、SSE、向量召回、Tool Schema 与安全执行边界。",
          en: "AI / agents: LLM Responses API, tool calling, SSE, vector retrieval, tool schemas and safe execution boundaries."
        }
      ]
    },
    {
      type: "education",
      title: {
        zh: "教育经历",
        en: "Education"
      },
      entries: [
        {
          school: {
            zh: "奥克兰大学",
            en: "The University of Auckland"
          },
          major: {
            zh: "计算机科学与技术",
            en: "Computer Science and Technology"
          },
          degree: {
            zh: "本科",
            en: "Bachelor's degree"
          },
          period: {
            zh: "2020.03~2023.05",
            en: "2020.03~2023.05"
          }
        },
        {
          school: {
            zh: "东北大学",
            en: "Northeastern University"
          },
          major: {
            zh: "过程装备与控制工程",
            en: "Process Equipment and Control Engineering"
          },
          degree: {
            zh: "本科",
            en: "Bachelor's degree"
          },
          period: {
            zh: "2013.09~2018.07",
            en: "2013.09~2018.07"
          }
        }
      ]
    },
    {
      type: "experience",
      title: {
        zh: "工作经历",
        en: "Work Experience"
      },
      entries: [
        {
          title: {
            zh: "软件工程师",
            en: "Software Engineer"
          },
          company: {
            zh: "安徽钢之家电子商务有限公司",
            en: "Anhui SteelHome E-Commerce Co., Ltd."
          },
          period: {
            zh: "2024.09~至今",
            en: "2024.09–Present"
          },
          bullets: [
            {
              zh: "持续负责企业 OA / 经营协同平台核心业务迭代，在既有 Vue3 + Element Plus 与 PHP MVC 架构上新增 26 个独立路由业务页面及 40+ 配套组件，完成 / 维护 150+ 个后端接口，并从零搭建 10 个 Controller–Action–DAO 业务模块，覆盖公司 12 个部门、15 类业务场景。",
              en: "Develop and maintain the core functionality of an enterprise OA and business collaboration platform. Added 26 independently routed business pages and 40+ supporting components to an existing Vue3 + Element Plus and PHP MVC system; built or maintained 150+ backend endpoints and created 10 Controller–Action–DAO business modules from scratch, serving 12 departments and 15 business scenarios."
            },
            {
              zh: "负责会员详情、部门工作汇报、数据看板、人才 / 嘉宾信息库、会议互动墙与智能排车等核心模块，承担需求梳理、前后端开发、接口联调、数据处理及上线维护。",
              en: "Deliver core modules for member profiles, departmental work reports, dashboards, talent and guest databases, interactive conference walls and intelligent vehicle scheduling. Responsibilities span requirements analysis, frontend and backend development, API integration, data processing, release and maintenance."
            },
            {
              zh: "针对最高 2 亿+ 行行情明细及亿级访问日志设计日 / 月 / 年分层预计算与缓存机制，将典型历史统计查询由数十秒级优化至秒级，并支持 5 年历史数据按部门、频道及业务指标进行聚合与追溯。",
              en: "Designed daily, monthly and yearly precomputation and caching for over 200 million market-detail records and hundreds of millions of access logs. Reduced typical historical statistical queries from tens of seconds to a few seconds, enabling aggregation and tracing of 5 years of data by department, channel and business metric."
            },
            {
              zh: "负责嘉宾信息管理完整业务链路，覆盖 Excel 批量导入、重复识别与合并、会议关联、履历维护、组合筛选、数据导出及操作审计；实际验证数千条数据批量导入，并兼容历史存量数据。",
              en: "Implemented the complete guest-management workflow: Excel batch import, duplicate detection and merging, conference associations, profile maintenance, combined filters, export and audit logs. Validated imports of thousands of records while maintaining compatibility with legacy data."
            },
            {
              zh: "开发会议互动墙、微信小程序问卷及领奖系统，支撑 500 至 1,000 人规模现场活动，实现实时统计、多端状态同步及现场交互；同时完成企业 AI 服务的文件分片上传、SSE 流式解析、增量渲染与请求中止等能力接入。",
              en: "Built interactive conference walls, WeChat Mini Program questionnaires and prize-collection systems for events with 500–1,000 attendees, supporting real-time statistics, cross-device state synchronization and live interaction. Integrated chunked file uploads, SSE stream parsing, incremental rendering and request cancellation for enterprise AI services."
            }
          ]
        }
      ]
    },
    {
      type: "experience",
      title: {
        zh: "项目经历",
        en: "Project Experience"
      },
      entries: [
        {
          title: {
            zh: "企业 AI Agent 工作平台",
            en: "Enterprise AI Agent Platform"
          },
          company: {
            zh: "安徽钢之家电子商务有限公司",
            en: "Anhui SteelHome E-Commerce Co., Ltd."
          },
          period: {
            zh: "2026.09~至今",
            en: "2026.09–Present"
          },
          context: {
            zh: "独立架构设计与核心研发｜2026.09 启动｜内部研发迭代阶段｜PHP / PostgreSQL / pgvector / Responses API",
            en: "Independent architecture & core development | Started Sep 2026 | Internal development | PHP / PostgreSQL / pgvector / Responses API"
          },
          bullets: [
            {
              zh: "面向员工高频重复业务任务，从 0 到 1 独立负责企业 Agent 基础平台架构设计与核心模块研发；目前已完成 Agent Runtime、Tool 协议、安全执行边界与向量召回等底层能力，正在接入首批真实业务工具。",
              en: "Independently designed the platform architecture and developed core modules from scratch to automate employees' frequent, repetitive business tasks. Completed foundational capabilities including the Agent Runtime, tool protocol, safe execution boundaries and vector retrieval; currently integrating the first real business tools."
            },
            {
              zh: "设计 Manifest 驱动的工具体系，将向量检索限定为候选召回层；实际执行前由本地注册表、权限与副作用策略、Schema 校验及白名单映射复核，避免模型或向量索引直接决定可执行代码。",
              en: "Designed a manifest-driven tool system that limits vector search to candidate retrieval. Before execution, a local registry, permission and side-effect policies, schema validation and allowlist mappings verify each call, preventing the model or vector index from directly determining executable code."
            },
            {
              zh: "实现多轮 Tool Calling Runtime，覆盖上下文续接、参数校验、调用限制、工具结果回传、异常处理、Token 统计及分级诊断等执行链路。",
              en: "Implemented a multi-turn tool-calling runtime covering context continuation, argument validation, call limits, tool-result submission, exception handling, token accounting and tiered diagnostics."
            },
            {
              zh: "设计工具同步与增量向量化机制，通过内容指纹、数据库事务、回滚与 PostgreSQL Advisory Lock 管理 Tool 定义更新；核心运行时采用可注入依赖并建立自动化验证，当前处于首批真实业务工具接入阶段。",
              en: "Designed tool synchronization and incremental embedding using content fingerprints, database transactions, rollback and PostgreSQL advisory locks to manage tool-definition updates. Built the core runtime with injectable dependencies and automated verification; the first real business tools are being integrated."
            }
          ]
        },
        {
          title: {
            zh: "钢之家 AI 数智决策系统",
            en: "SteelHome AI Decision Support System"
          },
          company: {
            zh: "安徽钢之家电子商务有限公司",
            en: "Anhui SteelHome E-Commerce Co., Ltd."
          },
          period: {
            zh: "2026.03~至今",
            en: "2026.03–Present"
          },
          context: {
            zh: "前端偏全栈开发｜Vue3 / TypeScript / Vuetify3 / ECharts / Express",
            en: "Frontend-focused full-stack development | Vue3 / TypeScript / Vuetify3 / ECharts / Express"
          },
          bullets: [
            {
              zh: "负责前端工程结构、类型定义、页面功能、后端 API、权限逻辑与数据库调用；从零建立文件命名、类型定义和模块依赖规则，并随真实业务复杂度持续修正。",
              en: "Responsible for frontend project structure, type definitions, page functionality, backend APIs, authorization logic and database integration. Established file-naming, type-definition and module-dependency conventions from scratch, refining them as business complexity grew."
            },
            {
              zh: "负责核心指标、行情与基础数据等多来源信息模块的组织与展示，重点处理数据关系、可读性与后续维护边界。",
              en: "Organized and presented information from multiple sources, including core metrics, market data and reference data, focusing on data relationships, readability and maintainable module boundaries."
            }
          ]
        },
        {
          title: {
            zh: "CGC Web｜复杂内容与规则管理平台（TRPG）",
            en: "CGC Web | Complex Content & Rules Management (TRPG)"
          },
          period: {
            zh: "2026.01~至今",
            en: "2026.01–Present"
          },
          context: {
            zh: "核心个人项目 / 前端架构实践｜2026.01 - 至今｜Vue3 / TypeScript / Vite / Pinia / Vuetify / Vitest",
            en: "Core personal project / frontend architecture | Jan 2026–Present | Vue3 / TypeScript / Vite / Pinia / Vuetify / Vitest"
          },
          bullets: [
            {
              zh: "自主负责需求拆解、架构设计、领域建模、实现验收与长期维护；按 app / modules / infrastructure / shared 划分工程边界，并通过 ESLint 规则自动约束模块依赖方向。",
              en: "Independently handle requirements breakdown, architecture, domain modeling, implementation, acceptance and long-term maintenance. Divide the codebase into app / modules / infrastructure / shared, using ESLint rules to enforce dependency direction."
            },
            {
              zh: "使用 TypeScript 可辨识联合建模复杂规则与状态生命周期，并拆分静态定义和运行时实例；设计结构化日志处理流程，覆盖重复、冲突、循环、断链检测与跨片段聚合。",
              en: "Model complex rules and state lifecycles with TypeScript discriminated unions, separating static definitions from runtime instances. Designed structured-log processing for duplicate, conflict, cycle and broken-link detection, plus aggregation across fragments."
            },
            {
              zh: "完成复杂地图交互原型，涉及 Dijkstra 路径搜索、斜向移动成本、地形规则、战争迷雾、缩略图与垂直剖面等机制。",
              en: "Developed a complex interactive map prototype featuring Dijkstra pathfinding, diagonal movement costs, terrain rules, fog of war, minimaps and vertical cross-sections."
            }
          ]
        }
      ]
    },
    {
      type: "skills",
      title: {
        zh: "掌握技能",
        en: "Skills"
      },
      groups: [
        {
          label: {
            zh: "专业技能：",
            en: "Technical skills:"
          },
          items: [
            {
              text: {
                zh: "JavaScript",
                en: "JavaScript"
              },
              badge: {
                zh: "精通",
                en: "Proficient"
              }
            },
            {
              text: {
                zh: "CSS",
                en: "CSS"
              }
            },
            {
              text: {
                zh: "ECharts",
                en: "ECharts"
              }
            },
            {
              text: {
                zh: "HTML5",
                en: "HTML5"
              }
            },
            {
              text: {
                zh: "Node.js",
                en: "Node.js"
              }
            },
            {
              text: {
                zh: "React",
                en: "React"
              }
            },
            {
              text: {
                zh: "Vue",
                en: "Vue"
              }
            },
            {
              text: {
                zh: "Python",
                en: "Python"
              }
            },
            {
              text: {
                zh: "TypeScript",
                en: "TypeScript"
              }
            },
            {
              text: {
                zh: "计算机/软件工程相关专业",
                en: "Computer / Software Engineering"
              }
            },
            {
              text: {
                zh: "前端开发经验",
                en: "Frontend development"
              }
            },
            {
              text: {
                zh: "全栈开发",
                en: "Full-stack development"
              }
            }
          ]
        },
        {
          label: {
            zh: "语言技能：",
            en: "Languages:"
          },
          items: [
            {
              text: {
                zh: "英语",
                en: "English"
              },
              badge: {
                zh: "听说读写流利",
                en: "Fluent in speaking, listening, reading & writing"
              }
            }
          ]
        },
        {
          label: {
            zh: "资格证书：",
            en: "Certifications:"
          },
          items: [
            {
              text: {
                zh: "大学英语四级",
                en: "College English Test Band 4 (CET-4)"
              }
            },
            {
              text: {
                zh: "雅思",
                en: "IELTS"
              }
            }
          ]
        }
      ]
    },
    {
      type: "portfolio",
      title: {
        zh: "作品链接",
        en: "Portfolio"
      },
      entries: [
        {
          url: "https://amotys.github.io/cgc-web/#/",
          label: {
            zh: "https://amotys.github.io/cgc-web/#/",
            en: "https://amotys.github.io/cgc-web/#/"
          },
          bullets: [
            {
              zh: "CGC Web 最初版本，于 2025 年 1 月开始建设，于 2025 年 12 月停止维护，EOL 阶段版本号为 1.14。停止维护的原因是原框架设计简陋，无法支撑复杂的未来开发，维护成本增加，并且边界开始模糊。",
              en: "The original CGC Web was developed from January 2025 and reached end of life in December 2025 at version 1.14. Maintenance ended because the initial framework could no longer support future development complexity, maintenance costs were increasing and module boundaries had become unclear."
            },
            {
              zh: "新版本 2.0 尚未上线，仍在开发中。",
              en: "Version 2.0 is still under development and has not yet been released."
            }
          ]
        }
      ]
    }
  ]
};
