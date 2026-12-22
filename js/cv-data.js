"use strict";

// 经常更新的简历资料都放在这里。姓名、求职方向和界面文案保留在 index.html / main.js。
// zh 和 en 必须一起填写；各个数组的顺序就是页面的显示顺序。
// 新增条目时复制同级对象即可，不需要新增编号、修改 HTML 或修改渲染逻辑。
// type 仅决定排版：list / education / experience / skills / portfolio。
const CV_DATA = {
    // 默认按完整年、月显示；改为 decimalYears 可按总天数 / 365.25 保留两位小数。
    experience: {
        startDate: "2024-09-18",
        format: "yearsMonths"
    },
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
                zh: "{experience}",
                en: "{experience}"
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
                zh: "专业概述",
                en: "Professional Summary"
            },
            items: [
                {
                    zh: "以 AI 应用与 Agent 工程为方向，具备{experience}的企业软件开发经验，覆盖 Vue3 / TypeScript 前端、PHP / Node.js 服务端及业务数据接入。",
                    en: "AI application and agent engineering focus, with {experience} of enterprise software development experience spanning Vue3 / TypeScript frontends, PHP / Node.js services and business data integration."
                },
                {
                    zh: "负责企业 Agent 整体规划与框架设计，围绕模型调用、检索、工具执行和业务交互建设可扩展平台，已进入内部试用并完成管理层演示。",
                    en: "Lead overall planning and framework design for an enterprise agent platform, connecting model APIs, retrieval, tool execution and business interfaces. The platform is in internal trials and has been demonstrated to senior management."
                },
                {
                    zh: "具备从需求拆解、接口与数据模型设计到联调交付的全栈实践，能够在既有系统中推进增量改造。",
                    en: "Deliver across requirements analysis, API and data-model design, implementation and integration, including incremental improvements to existing systems."
                },
                {
                    zh: "重视可信执行与可维护性，实践工具白名单、Schema 校验、证据引用约束、错误诊断和自动化回归。",
                    en: "Focus on controlled execution and maintainability through tool allowlists, schema validation, evidence-reference constraints, diagnostics and automated regression tests."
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
                            zh: "负责企业 OA 与主站业务迭代，交付会员详情、工作汇报、嘉宾库和数据看板等模块，涵盖需求梳理、前后端实现、数据处理与上线维护。",
                            en: "Develop enterprise OA and main-site business modules, including member profiles, work reports, guest management and dashboards, from requirements and frontend/backend implementation to data processing, release and maintenance."
                        },
                        {
                            zh: "负责企业 Agent 的总体规划与框架设计，承担核心及部分前后端模块开发，推动资讯、行情、宏观与知识库等业务能力接入。",
                            en: "Lead enterprise agent planning and framework design, develop core and selected frontend/backend modules, and support integration of news, market, macroeconomic and knowledge-base capabilities."
                        },
                        {
                            zh: "开发会议互动墙、微信小程序问卷与领奖流程，支撑线下活动的实时统计、多端状态同步与现场交互。",
                            en: "Develop interactive conference walls, WeChat Mini Program questionnaires and prize-collection flows, supporting live statistics, cross-device state synchronization and event interaction."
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
                        zh: "企业 AI Agent 平台",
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
                        zh: "项目规划与框架设计 / 核心模块开发｜内部研发与试用｜PHP / PostgreSQL / pgvector / Vue3 / TypeScript",
                        en: "Project planning, framework design & core development | Internal development and trials | PHP / PostgreSQL / pgvector / Vue3 / TypeScript"
                    },
                    bullets: [
                        {
                            zh: "设计通用 Runtime 与声明式工具体系，将业务模块通过 Profile、Manifest 和统一协议接入；支持基于 Responses API 的多轮 Tool Calling 和会话上下文续接。",
                            en: "Design a common runtime and declarative tool system with profiles, manifests and a shared integration protocol, supporting multi-turn tool calling and conversation continuation through the Responses API."
                        },
                        {
                            zh: "实现领域→工具两阶段向量召回与精确别名补充，结合领域偏好与候选配额；通过内容指纹、分批同步和事务锁维护工具索引及多模型向量一致性。",
                            en: "Implement two-stage domain-to-tool vector retrieval with exact-alias matching, domain preferences and candidate quotas. Maintain tool indexes and multi-model embedding consistency using content fingerprints, batched synchronization and transaction locks."
                        },
                        {
                            zh: "将召回与执行解耦：执行前验证本地注册表、权限、副作用策略及输入/输出 Schema；当前仅开放受控只读工具，不允许模型直接指定可执行代码。",
                            en: "Separate retrieval from execution: validate the local registry, permissions, side-effect policies and input/output schemas before invoking tools. Currently expose only controlled read-only tools; model output cannot directly choose executable code."
                        },
                        {
                            zh: "实现请求内任务规划、依赖调度、证据账本、同参结果复用与无进展收束；加入结果满足度核验、一次性资讯补查和异常响应修复，保留部分完成与无数据状态。",
                            en: "Implement request-scoped planning, dependency scheduling, evidence tracking, argument-based result reuse and no-progress termination. Add result-adequacy checks, a single news fallback and bounded response recovery, retaining partial and no-data outcomes."
                        },
                        {
                            zh: "打通 SSE 增量输出、完成事件校验、请求中止与 JSON 降级，避免业务错误或已完成响应引发重复执行；记录模型、工具和任务耗时，配套确定性回归测试。",
                            en: "Deliver SSE streaming, completion-event validation, cancellation and JSON fallback without retrying business errors or completed responses. Record model, tool and task timings and cover execution paths with deterministic regression tests."
                        }
                    ]
                },
                {
                    title: {
                        zh: "企业 OA 与业务数据平台",
                        en: "Enterprise OA & Business Data Platform"
                    },
                    company: {
                        zh: "安徽钢之家电子商务有限公司",
                        en: "Anhui SteelHome E-Commerce Co., Ltd."
                    },
                    period: {
                        zh: "2024.09~至今",
                        en: "2024.09–Present"
                    },
                    context: {
                        zh: "业务模块全栈开发｜Vue3 / Element Plus / PHP MVC / MySQL",
                        en: "Full-stack business module development | Vue3 / Element Plus / PHP MVC / MySQL"
                    },
                    bullets: [
                        {
                            zh: "在既有 Vue3 / PHP MVC 架构上新增 26 个业务页面与 40+ 配套组件，完成/维护 150+ 后端接口；处理跨部门数据聚合、权限逻辑、历史兼容和导入导出。",
                            en: "Add 26 business pages and 40+ supporting components to an existing Vue3 / PHP MVC platform, and build or maintain 150+ backend endpoints, covering cross-department aggregation, authorization logic, legacy compatibility and import/export workflows."
                        },
                        {
                            zh: "针对行情与访问统计建设日/月/年预计算与缓存，支持历史数据聚合与追溯；实现嘉宾批量导入、去重合并、会议关联及操作审计。",
                            en: "Build daily/monthly/yearly precomputation and caching for market and access statistics, supporting historical aggregation and tracing. Implement guest batch import, deduplication, merging, conference associations and audit logs."
                        }
                    ]
                },
                {
                    title: {
                        zh: "钢晨库在线沟通",
                        en: "Gangchenku Online Messaging"
                    },
                    company: {
                        zh: "安徽钢之家电子商务有限公司",
                        en: "Anhui SteelHome E-Commerce Co., Ltd."
                    },
                    period: {
                        zh: "2025",
                        en: "2025"
                    },
                    context: {
                        zh: "前后端开发｜Vue3 / TypeScript / Node.js / Express / WebSocket / MySQL / Redis",
                        en: "Frontend & backend development | Vue3 / TypeScript / Node.js / Express / WebSocket / MySQL / Redis"
                    },
                    bullets: [
                        {
              zh: "开发 Vue3 / TypeScript 客户端与 Node.js / Express 服务接口，接入既有账号会话、MySQL 消息与在线状态存储，以及 Redis 用户信息缓存。",
              en: "Develop a Vue3 / TypeScript client and Node.js / Express APIs, integrating existing account sessions, MySQL message and presence storage, and Redis user-information caching."
                        },
                        {
                            zh: "通过 WebSocket 支持实时消息、心跳检测、未读统计和历史记录；处理消息内容清洗与已有 PHP 接口兼容。",
                            en: "Support real-time messaging, heartbeat checks, unread counts and message history through WebSocket integration, with message sanitization and compatibility with existing PHP endpoints."
                        }
                    ]
                },
                {
                    title: {
                        zh: "CGC 2.0｜个人全栈项目",
                        en: "CGC 2.0 | Personal Full-Stack Project"
                    },
                    period: {
                        zh: "2026.01~至今",
                        en: "2026.01–Present"
                    },
                    context: {
                        zh: "个人规划与开发｜持续研发｜TypeScript / Vue3 / Node.js / Express / Zod / XState / Vitest",
                        en: "Personal project planning & development | In development | TypeScript / Vue3 / Node.js / Express / Zod / XState / Vitest"
                    },
                    bullets: [
                        {
                            zh: "将客户端、服务端与共享领域组织为 npm monorepo，抽离跨端类型、Schema 和纯规则，通过 ESLint、严格 TypeScript 与依赖检查约束分层和循环引用。",
                            en: "Organize client, server and a shared domain package in an npm monorepo. Share types, schemas and pure rules across platforms, enforcing layers and preventing dependency cycles with ESLint, strict TypeScript and dependency checks."
                        },
                        {
                            zh: "设计并实现事务与审批/工作流内核，包含版本校验、执行租约及恢复机制；以本地内存事务和确定性测试验证，生产持久化与完整登录流程仍在建设。",
                            en: "Design and implement transaction, approval and workflow cores with version checks, execution leases and recovery mechanisms. Validate with in-memory transactions and deterministic tests; production persistence and the full login flow remain in development."
                        },
                        {
                            zh: "通过类型与规则建模复杂角色、地图和日志数据，实现路径搜索、状态推演、日志冲突与断链检测等可测试模块。",
                            en: "Model character, map and log data through explicit types and rules, implementing testable modules for pathfinding, state transitions, log-conflict detection and broken-link checks."
                        }
                    ]
                }
            ]
        },
        {
            type: "skills",
            title: {
                zh: "技术能力",
                en: "Technical Skills"
            },
            groups: [
                {
                    label: {
                        zh: "AI 工程：",
                        en: "AI engineering:"
                    },
                    items: [
                        {
                            text: {
                                zh: "Responses API / Tool Calling",
                                en: "Responses API / Tool Calling"
                            }
                        },
                        {
                            text: {
                                zh: "pgvector / Embedding",
                                en: "pgvector / Embedding"
                            }
                        },
                        {
                            text: {
                                zh: "任务编排与证据约束",
                                en: "Task orchestration & evidence constraints"
                            }
                        },
                        {
                            text: {
                                zh: "SSE",
                                en: "SSE"
                            }
                        }
                    ]
                },
                {
                    label: {
                        zh: "后端与数据：",
                        en: "Backend & data:"
                    },
                    items: [
                        {
                            text: {
                                zh: "PHP / Node.js / Express",
                                en: "PHP / Node.js / Express"
                            }
                        },
                        {
                            text: {
                                zh: "MySQL / PostgreSQL / Redis",
                                en: "MySQL / PostgreSQL / Redis"
                            }
                        },
                        {
                            text: {
                                zh: "REST API / WebSocket",
                                en: "REST API / WebSocket"
                            }
                        }
                    ]
                },
                {
                    label: {
                        zh: "前端交付：",
                        en: "Frontend delivery:"
                    },
                    items: [
                        {
                            text: {
                                zh: "Vue3 / TypeScript",
                                en: "Vue3 / TypeScript"
                            }
                        },
                        {
                            text: {
                                zh: "Vuetify / Element Plus",
                                en: "Vuetify / Element Plus"
                            }
                        },
                        {
                            text: {
                                zh: "ECharts / 微信小程序",
                                en: "ECharts / WeChat Mini Programs"
                            }
                        }
                    ]
                },
                {
                    label: {
                        zh: "工程质量：",
                        en: "Engineering:"
                    },
                    items: [
                        {
                            text: {
                                zh: "Git / Vite",
                                en: "Git / Vite"
                            }
                        },
                        {
                            text: {
                                zh: "Vitest / 回归测试",
                                en: "Vitest / Regression testing"
                            }
                        },
                        {
                            text: {
                                zh: "Zod / XState",
                                en: "Zod / XState"
                            }
                        },
                        {
                            text: {
                                zh: "模块边界与依赖治理",
                                en: "Module boundaries & dependency checks"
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
            type: "portfolio",
            title: {
                zh: "作品链接",
                en: "Portfolio"
            },
            entries: [
                {
                    url: "https://amotys.github.io/cgc-web/#/",
                    label: {
                        zh: "CGC 1.14 历史演示",
                        en: "CGC 1.14 Historical Demo"
                    },
                    bullets: [
                        {
                            zh: "该链接为 2025 年底停止维护的 1.14 历史版本；当前 CGC 2.0 正在进行前后端重构与持续研发，历史演示不代表现行版本。",
                            en: "This link shows version 1.14, which reached end of life in late 2025. CGC 2.0 is under active frontend/backend redevelopment; the historical demo does not represent the current version."
                        }
                    ]
                }
            ]
        }
    ]
};
