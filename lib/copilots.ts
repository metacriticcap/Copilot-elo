export interface Copilot {
  id: string;
  name: string;
  category: string;
  description: string;
}

export const categories = [
  "Chatbots",
  "Enterprise Platforms",
  "Apps in Other Apps",
  "Desktop Apps",
  "Hardware",
  "Business Software",
  "Developer Tools",
] as const;

export type Category = (typeof categories)[number];

export const copilots: Copilot[] = [
  // ── Chatbots ──
  {
    id: "microsoft-copilot",
    name: "Microsoft Copilot",
    category: "Chatbots",
    description:
      "Microsoft's general-purpose AI assistant for consumers. Answers questions, generates text and images, and summarises content. Launched as Bing Chat in February 2023, renamed Microsoft Copilot in September 2023.",
  },
  {
    id: "microsoft-copilot-pro",
    name: "Microsoft Copilot Pro",
    category: "Chatbots",
    description:
      "Paid upgrade to the consumer Copilot offering, adding faster model access and integration with Microsoft 365 apps. Launched January 2024.",
  },

  // ── Enterprise Platforms ──
  {
    id: "microsoft-365-copilot",
    name: "Microsoft 365 Copilot",
    category: "Enterprise Platforms",
    description:
      "Enterprise AI layer across the full Microsoft 365 suite: Word, Excel, PowerPoint, Outlook, Teams, etc. Launched in March 2023; generally available November 2023.",
  },
  {
    id: "microsoft-365-copilot-chat",
    name: "Microsoft 365 Copilot Chat",
    category: "Enterprise Platforms",
    description:
      "Chat interface for an individual organisation's data: emails, documents, meetings etc. Originally Bing Chat Enterprise, then renamed to Microsoft Copilot with commercial data protection, then rebranded as Microsoft 365 Copilot Chat in early 2025. Now included at no extra cost for Microsoft 365 subscribers.",
  },
  {
    id: "microsoft-365-copilot-app",
    name: "Microsoft 365 Copilot app",
    category: "Enterprise Platforms",
    description:
      "Standalone app which is the main entry point for Microsoft 365 Copilot features including Chat, Pages, and Notebooks. Launched early 2025, replacing and rebranding the existing Microsoft 365 (Office) app.",
  },
  {
    id: "microsoft-365-copilot-smb",
    name: "Microsoft 365 Copilot for SMB",
    category: "Enterprise Platforms",
    description:
      "Microsoft 365 Copilot features packaged for small and medium-sized businesses via Microsoft 365 Business plans. Also referred to as Copilot Business.",
  },
  {
    id: "microsoft-365-copilot-sales",
    name: "Microsoft 365 Copilot for Sales",
    category: "Enterprise Platforms",
    description:
      "An AI assistant for salespeople that connects Microsoft 365 Copilot with CRM systems to draft customer emails, prepare for meetings, and update sales records. Launched February 2024. Originally called Microsoft Sales Copilot, then renamed Microsoft 365 Copilot for Sales in early 2025.",
  },
  {
    id: "microsoft-365-copilot-service",
    name: "Microsoft 365 Copilot for Service",
    category: "Enterprise Platforms",
    description:
      "An AI assistant for customer service agents that brings conversation summaries, knowledge suggestions, and case assistance into contact centre tools. Launched February 2024. Originally called Microsoft Copilot for Service.",
  },
  {
    id: "microsoft-copilot-studio",
    name: "Microsoft Copilot Studio",
    category: "Enterprise Platforms",
    description:
      "A platform for building custom Copilots. Launched November 2023. Originally called Power Virtual Agents, then renamed Copilot Studio in 2024 when Microsoft started telling everyone to follow their lead and build more Copilots.",
  },

  // ── Apps in Other Apps ──
  {
    id: "copilot-pages",
    name: "Copilot Pages",
    category: "Apps in Other Apps",
    description:
      "AI-generated collaborative documents within Microsoft 365 Copilot Chat: Users can turn an AI response into a shareable, editable page that multiple people can work on together. Launched September 2024.",
  },
  {
    id: "copilot-notebooks",
    name: "Copilot Notebooks",
    category: "Apps in Other Apps",
    description:
      "A feature in the Microsoft 365 Copilot app that lets users upload large amounts of content and have a persistent AI conversation grounded in that material. Launched late 2024/early 2025.",
  },
  {
    id: "copilot-in-word",
    name: "Copilot in Word",
    category: "Apps in Other Apps",
    description:
      "An AI assistant inside Microsoft Word that drafts, rewrites, and summarises documents. Launched November 2023 as part of the Microsoft 365 Copilot rollout.",
  },
  {
    id: "copilot-in-excel",
    name: "Copilot in Excel",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Excel that analyses data, writes formulas, generates charts, and surfaces insights in plain English. Launched November 2023.",
  },
  {
    id: "copilot-in-powerpoint",
    name: "Copilot in PowerPoint",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in PowerPoint that creates slide decks from a text prompt or Word document, adds speaker notes, and reformats presentations.",
  },
  {
    id: "copilot-in-outlook",
    name: "Copilot in Outlook",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Outlook that drafts emails, summarises long threads, and suggests replies. Launched November 2023.",
  },
  {
    id: "copilot-in-teams",
    name: "Copilot in Teams",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Teams that transcribes and summarises meetings in real time, answers questions about what was said, and recaps missed conversations. Was previously a separate feature under Teams Premium.",
  },
  {
    id: "copilot-in-onenote",
    name: "Copilot in OneNote",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in OneNote that drafts notes, summarises pages, and creates to-do lists. Rolled out in 2024 as part of the Microsoft 365 Copilot suite.",
  },
  {
    id: "copilot-in-loop",
    name: "Copilot in Loop",
    category: "Apps in Other Apps",
    description:
      "An AI assistant inside Microsoft Loop, a collaborative workspace app, that helps draft content within Loop components and pages. Launched 2024.",
  },
  {
    id: "copilot-in-whiteboard",
    name: "Copilot in Whiteboard",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Microsoft Whiteboard that generates and categorises ideas, summarises whiteboard content, and suggests layouts. Rolled out 2023/2024.",
  },
  {
    id: "copilot-in-sharepoint",
    name: "Copilot in SharePoint",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in SharePoint that helps create and manage intranet sites, summarise documents, and find stored information. Launched 2024 as part of Microsoft 365 Copilot.",
  },
  {
    id: "copilot-in-onedrive",
    name: "Copilot in OneDrive",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in OneDrive that lets users summarise, compare, and ask questions about files stored in the cloud without opening each one. Rolled out in 2024.",
  },
  {
    id: "copilot-in-planner",
    name: "Copilot in Planner",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Microsoft Planner that helps create project plans, generate tasks from goals, and summarise progress. Rolled out 2024. Planner itself was relaunched in 2024, absorbing what was formerly Microsoft Project for the web.",
  },
  {
    id: "copilot-in-stream",
    name: "Copilot in Stream",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Microsoft Stream — a platform for internal video — that generates transcripts, summaries, and lets users ask questions about video content. Launched 2024.",
  },
  {
    id: "copilot-in-forms",
    name: "Copilot in Forms",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Microsoft Forms that creates surveys, quizzes, and polls from a plain-language description. Launched 2024.",
  },
  {
    id: "copilot-in-viva-engage",
    name: "Copilot in Viva Engage",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Viva Engage — Microsoft's enterprise social network — that helps write posts and summarise community conversations. Viva Engage was itself renamed from Yammer in 2022. Rolled out as part of Microsoft 365 Copilot.",
  },
  {
    id: "copilot-in-viva-goals",
    name: "Copilot in Viva Goals",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Viva Goals, an OKR and goal-tracking tool, that helps write and refine objectives and key results. Part of the Microsoft 365 Copilot suite.",
  },
  {
    id: "copilot-in-viva-insights",
    name: "Copilot in Viva Insights",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Viva Insights, a workplace analytics tool, that helps managers interpret productivity and wellbeing data and suggests action steps. Part of the Microsoft 365 Copilot suite.",
  },
  {
    id: "copilot-in-viva-learning",
    name: "Copilot in Viva Learning",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Viva Learning, an in-app training hub, that recommends courses, summarises content, and answers learning questions. Part of the Microsoft 365 Copilot suite.",
  },
  {
    id: "copilot-in-viva-pulse",
    name: "Copilot in Viva Pulse",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Viva Pulse, an employee feedback tool, that helps managers interpret survey results and draft follow-up action plans. Part of the Microsoft 365 Copilot suite.",
  },
  {
    id: "copilot-in-viva-glint",
    name: "Copilot in Viva Glint",
    category: "Apps in Other Apps",
    description:
      "An AI assistant in Viva Glint, an enterprise employee engagement platform, that helps HR and managers analyse large volumes of survey feedback.",
  },
  {
    id: "copilot-dashboard-viva-insights",
    name: "Microsoft Copilot Dashboard (Viva Insights)",
    category: "Apps in Other Apps",
    description:
      "A reporting dashboard built on Viva Insights showing organisations how employees are adopting Microsoft 365 Copilot. Launched November 2023 alongside Microsoft 365 Copilot.",
  },

  // ── Desktop Apps ──
  {
    id: "copilot-in-windows",
    name: "Copilot in Windows",
    category: "Desktop Apps",
    description:
      "An AI assistant built into Windows 11, which lives in the taskbar. Answers questions, adjusts system settings, and performs tasks across Windows.",
  },
  {
    id: "copilot-mode-in-edge",
    name: "Copilot Mode in Edge",
    category: "Desktop Apps",
    description:
      "An AI assistant panel built into the Microsoft Edge browser that summarises web pages, answers questions about content on screen, and helps draft text.",
  },
  {
    id: "copilot-in-notepad",
    name: "Copilot in Notepad",
    category: "Desktop Apps",
    description:
      "An AI writing assistant added to Windows Notepad that can summarise, edit, and expand notes. Launched in 2024, initially on Copilot+ PCs.",
  },
  {
    id: "copilot-in-paint",
    name: "Copilot in Paint (Cocreator)",
    category: "Desktop Apps",
    description:
      "An AI image generation feature in Windows Paint called Cocreator. Users describe an image in text and it is generated or modified within the app.",
  },
  {
    id: "copilot-in-photos",
    name: "Copilot in Photos",
    category: "Desktop Apps",
    description:
      "AI features in the Windows Photos app including background removal, object erasure, and image enhancement. Rolled out progressively through 2024.",
  },
  {
    id: "copilot-in-file-explorer",
    name: "Copilot in File Explorer",
    category: "Desktop Apps",
    description:
      "An AI assistant inside Windows File Explorer that can summarise files and answer questions about documents without opening them individually.",
  },

  // ── Hardware ──
  {
    id: "copilot-plus-pcs",
    name: "Copilot+ PCs",
    category: "Hardware",
    description:
      "A category of Windows laptops designed to run AI features. Launched June 2024.",
  },
  {
    id: "copilot-key",
    name: "Copilot key",
    category: "Hardware",
    description:
      "A physical key added to Windows PC keyboards that launches the 'Copilot experience'. Launched Feb 2024.",
  },

  // ── Business Software ──
  {
    id: "microsoft-security-copilot",
    name: "Microsoft Security Copilot",
    category: "Business Software",
    description:
      "An AI assistant for cybersecurity professionals that helps investigate incidents, understand threats, write security scripts, and summarise complex security data.",
  },
  {
    id: "copilot-in-defender",
    name: "Copilot in Microsoft Defender",
    category: "Business Software",
    description:
      "AI capabilities embedded in Microsoft Defender that help security analysts triage alerts, summarise incidents, and get guided remediation steps.",
  },
  {
    id: "copilot-in-sentinel",
    name: "Copilot in Microsoft Sentinel",
    category: "Business Software",
    description:
      "AI capabilities in Microsoft Sentinel, a cloud-native SIEM platform, that help analysts investigate incidents by summarising threat data.",
  },
  {
    id: "copilot-in-entra",
    name: "Copilot in Microsoft Entra",
    category: "Business Software",
    description:
      "AI capabilities in Microsoft Entra, the identity and access management platform, that helps IT admins investigate risky users and troubleshoot access issues.",
  },
  {
    id: "copilot-in-purview",
    name: "Copilot in Microsoft Purview",
    category: "Business Software",
    description:
      "AI capabilities in Microsoft Purview, the data governance and compliance platform, that help compliance teams investigate data risks.",
  },
  {
    id: "copilot-in-intune",
    name: "Copilot in Microsoft Intune",
    category: "Business Software",
    description:
      "AI capabilities in Microsoft Intune, the device and endpoint management platform, that help IT admins troubleshoot device issues.",
  },
  {
    id: "azure-copilot",
    name: "Azure Copilot",
    category: "Business Software",
    description:
      "An AI assistant embedded in Azure that helps cloud administrators manage resources, diagnose problems, and write infrastructure scripts in plain language.",
  },
  {
    id: "copilot-in-power-apps",
    name: "Copilot in Power Apps",
    category: "Business Software",
    description:
      "An AI assistant in Power Apps, Microsoft's low-code app-building tool, that lets users describe an app in plain language and have it built automatically.",
  },
  {
    id: "copilot-in-power-automate",
    name: "Copilot in Power Automate",
    category: "Business Software",
    description:
      "An AI assistant in Power Automate, Microsoft's workflow automation tool, that creates and debugs automated workflows from natural language descriptions.",
  },
  {
    id: "copilot-in-power-bi",
    name: "Copilot in Power BI",
    category: "Business Software",
    description:
      "An AI assistant in Power BI that creates reports, writes DAX formulas, summarises data insights, and answers questions about datasets in plain English.",
  },
  {
    id: "copilot-in-power-pages",
    name: "Copilot in Power Pages",
    category: "Business Software",
    description:
      "An AI assistant in Power Pages, a low-code tool for building external websites, that generates page layouts, forms, and content from text descriptions.",
  },
  {
    id: "copilot-in-fabric",
    name: "Copilot in Microsoft Fabric",
    category: "Business Software",
    description:
      "An AI assistant built into Microsoft Fabric, an end-to-end analytics platform unifying data engineering, warehousing, and BI.",
  },
  {
    id: "copilot-for-dynamics-365",
    name: "Copilot for Dynamics 365",
    category: "Business Software",
    description:
      "The overarching brand for AI capabilities across all Dynamics 365 business applications, covering sales, service, finance, supply chain, HR, and more.",
  },
  {
    id: "copilot-in-d365-sales",
    name: "Copilot in Dynamics 365 Sales",
    category: "Business Software",
    description:
      "An AI assistant in Dynamics 365 Sales CRM that drafts customer emails, prepares meeting briefings, summarises opportunities, and updates records.",
  },
  {
    id: "copilot-in-d365-customer-service",
    name: "Copilot in Dynamics 365 Customer Service",
    category: "Business Software",
    description:
      "An AI assistant for customer service agents that suggests replies, summarises cases, drafts emails, and surfaces relevant knowledge articles in real time.",
  },
  {
    id: "copilot-in-d365-business-central",
    name: "Copilot in Dynamics 365 Business Central",
    category: "Business Software",
    description:
      "An AI assistant in Business Central, Microsoft's ERP for small and mid-sized businesses, that helps create product descriptions and analyse financial data.",
  },
  {
    id: "copilot-in-d365-finance",
    name: "Copilot in Dynamics 365 Finance",
    category: "Business Software",
    description:
      "An AI assistant in the enterprise financial management application that helps finance teams with collections summaries, financial reporting, and anomaly detection.",
  },
  {
    id: "copilot-in-d365-supply-chain",
    name: "Copilot in Dynamics 365 Supply Chain Management",
    category: "Business Software",
    description:
      "An AI assistant in the supply chain application that identifies disruptions, generates purchase order summaries, and answers inventory and logistics questions.",
  },
  {
    id: "copilot-in-d365-field-service",
    name: "Copilot in Dynamics 365 Field Service",
    category: "Business Software",
    description:
      "An AI assistant for field service technicians and dispatchers that helps schedule work orders, summarise service history, and draft technician instructions.",
  },
  {
    id: "copilot-in-d365-customer-insights",
    name: "Copilot in Dynamics 365 Customer Insights",
    category: "Business Software",
    description:
      "An AI assistant in the customer data platform that lets marketers query customer data, build audience segments, and generate marketing content in plain language.",
  },
  {
    id: "copilot-in-d365-commerce",
    name: "Copilot in Dynamics 365 Commerce",
    category: "Business Software",
    description:
      "An AI assistant in the retail and e-commerce platform that helps write product descriptions, generate promotional content, and analyse sales performance.",
  },
  {
    id: "copilot-in-d365-human-resources",
    name: "Copilot in Dynamics 365 Human Resources",
    category: "Business Software",
    description:
      "An AI assistant in the HR management application that helps draft job descriptions, summarise employee data, and answer HR policy questions.",
  },
  {
    id: "copilot-in-d365-project-operations",
    name: "Copilot in Dynamics 365 Project Operations",
    category: "Business Software",
    description:
      "An AI assistant in the project management application that helps create project plans, track risks, and summarise project status.",
  },

  // ── Developer Tools ──
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    category: "Developer Tools",
    description:
      "The O.G. Copilot. An AI coding assistant which suggests code completions inside a code editor as a developer types. Launched June 2021.",
  },
  {
    id: "github-copilot-free",
    name: "GitHub Copilot Free",
    category: "Developer Tools",
    description:
      "A free tier of GitHub Copilot available to any GitHub user. Launched December 2024.",
  },
  {
    id: "github-copilot-student",
    name: "GitHub Copilot Student",
    category: "Developer Tools",
    description:
      "Free access to GitHub Copilot for students through the GitHub Education programme. Available since Copilot's general availability in 2022.",
  },
  {
    id: "github-copilot-pro",
    name: "GitHub Copilot Pro",
    category: "Developer Tools",
    description:
      "The standard individual paid tier of GitHub Copilot. Previously called GitHub Copilot Individual; renamed Pro in early 2025.",
  },
  {
    id: "github-copilot-pro-plus",
    name: "GitHub Copilot Pro+",
    category: "Developer Tools",
    description:
      "A premium individual Github Copilot plan with access to more powerful AI models. Launched March 2025.",
  },
  {
    id: "github-copilot-business",
    name: "GitHub Copilot Business",
    category: "Developer Tools",
    description:
      "An organisational plan for Github Copilot adding management features and policy controls. Launched February 2023.",
  },
  {
    id: "github-copilot-enterprise",
    name: "GitHub Copilot Enterprise",
    category: "Developer Tools",
    description:
      "The highest-tier GitHub Copilot plan, with customisation on private codebases and organisation-specific knowledge bases. Launched February 2024.",
  },
  {
    id: "github-copilot-chat",
    name: "GitHub Copilot Chat",
    category: "Developer Tools",
    description:
      "A conversational AI interface where developers ask questions about code, request explanations, debug errors, and discuss architecture. Launched December 2023.",
  },
  {
    id: "github-copilot-cli",
    name: "GitHub Copilot CLI",
    category: "Developer Tools",
    description:
      "An AI assistant for command lines that suggests shell commands, explains what a command does, and helps fix failing commands. Launched 2024.",
  },
  {
    id: "github-copilot-coding-agent",
    name: "GitHub Copilot Coding Agent",
    category: "Developer Tools",
    description:
      "An autonomous AI agent that takes a GitHub issue, plans a solution, writes and tests code, and opens a pull request. Launched in 2025.",
  },
  {
    id: "github-copilot-code-review",
    name: "GitHub Copilot Code Review",
    category: "Developer Tools",
    description:
      "An AI feature that automatically reviews code and leaves comments flagging potential bugs, suggesting improvements, and explaining changes. Launched 2025.",
  },
  {
    id: "github-copilot-desktop",
    name: "GitHub Copilot in GitHub Desktop",
    category: "Developer Tools",
    description:
      "Integration of GitHub Copilot features into the GitHub Desktop app for managing repositories. Launched 2024.",
  },
  {
    id: "github-copilot-mobile",
    name: "GitHub Copilot in GitHub Mobile",
    category: "Developer Tools",
    description:
      "Integration of GitHub Copilot Chat into the GitHub Mobile app for asking coding questions on the go. Available from 2024.",
  },
  {
    id: "github-copilot-spaces",
    name: "GitHub Copilot Spaces",
    category: "Developer Tools",
    description:
      "A Github Copilot feature letting developers create focused environments combining files, documentation, and instructions. Launched in 2025.",
  },
  {
    id: "github-copilot-workspace",
    name: "GitHub Copilot Workspace",
    category: "Developer Tools",
    description:
      "An environment where a developer describes what they want to build or fix, and Copilot helps plan, write, and iterate on code. Launched April 2024.",
  },
];

export function getRandomPair(): [Copilot, Copilot] {
  const shuffled = [...copilots].sort(() => Math.random() - 0.5);
  return [shuffled[0], shuffled[1]];
}

export function getCopilotById(id: string): Copilot | undefined {
  return copilots.find((c) => c.id === id);
}
