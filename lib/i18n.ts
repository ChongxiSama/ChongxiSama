export const LOCALES = ["en", "zh-cn"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getHtmlLang(locale: Locale): string {
  return locale === "zh-cn" ? "zh-CN" : "en-US";
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  role: string;
  slogan: string;
  nav: {
    practice: string;
    signals: string;
    connect: string;
    blog: string;
    github: string;
  };
  theme: {
    toLight: string;
    toDark: string;
    lightLabel: string;
    darkLabel: string;
  };
  langSwitch: {
    label: string;
    targetLocale: Locale;
    ariaLabel: string;
  };
  practice: {
    title: string;
    lead: string;
    cepatoTitle: string;
    cepatoBodyPrefix: string;
    cepatoBodyMiddle: string;
    cepatoBodySuffix: string;
    writingTitle: string;
    writingPrefix: string;
    writingCta: string;
  };
  signals: {
    title: string;
    liveTitle: string;
    stackTitle: string;
    idle: string;
    online: string;
    offline: string;
    playing: string;
    track: string;
    stackGroups: Record<string, string>;
  };
  connect: {
    title: string;
    sponsor: string;
    status: string;
    linkNames: Record<string, string>;
  };
}

const en: Dictionary = {
  meta: {
    title: "Chongxi's Homepage | CEPATO",
    description:
      "Full Stack Developer, Web3 Researcher & Tech Blogger. Exploration of Web3, SEO, and Android Technology.",
    ogLocale: "en_US",
  },
  role: "Developer · Researcher",
  slogan: "Exploring digital frontiers through code. An individual developer.",
  nav: {
    practice: "Practice",
    signals: "Signals",
    connect: "Connect",
    blog: "Blog",
    github: "GitHub",
  },
  theme: {
    toLight: "LIGHT",
    toDark: "DARK",
    lightLabel: "Switch to light theme",
    darkLabel: "Switch to dark theme",
  },
  langSwitch: {
    label: "中文",
    targetLocale: "zh-cn",
    ariaLabel: "切换到简体中文",
  },
  practice: {
    title: "Practice",
    lead: "Chongxi (重熙) is an independent developer and lead of CEPATO & ForestSeCond, building focused tools, web interfaces, and technical writing.",
    cepatoTitle: "CEPATO",
    cepatoBodyPrefix:
      "An umbrella entity (“cepat” for rapid, “O” for Origin) operated by ForestSeCond (FSC). Projects prefixed with ",
    cepatoBodyMiddle: " or powered by ",
    cepatoBodySuffix: " originate here.",
    writingTitle: "Writing",
    writingPrefix: "Long-form essays and technical notes live at",
    writingCta: "Full bio ↗",
  },
  signals: {
    title: "Signals & Stack",
    liveTitle: "Signals & Rotation",
    stackTitle: "Technical Stack",
    idle: "Idle",
    online: "Online",
    offline: "Offline",
    playing: "Playing",
    track: "Track",
    stackGroups: {
      Frameworks: "Frameworks",
      Languages: "Languages",
      Platforms: "Platforms",
    },
  },
  connect: {
    title: "Connect",
    sponsor: "Sponsor ↗",
    status: "Status ↗",
    linkNames: {
      GitHub: "GitHub",
      Telegram: "Telegram",
      Email: "Email",
      Blog: "Blog",
      Steam: "Steam",
    },
  },
};

const zhCn: Dictionary = {
  meta: {
    title: "Chongxi 的主页 | CEPATO",
    description: "独立开发者、Web3 研究者与技术博主。专注 Web3、SEO 与 Android 技术探索。",
    ogLocale: "zh_CN",
  },
  role: "开发者 · 研究者",
  slogan: "以代码探索数字边界。独立开发者。",
  nav: {
    practice: "实践",
    signals: "动态",
    connect: "联系",
    blog: "博客",
    github: "GitHub",
  },
  theme: {
    toLight: "浅色",
    toDark: "深色",
    lightLabel: "切换到浅色模式",
    darkLabel: "切换到深色模式",
  },
  langSwitch: {
    label: "EN",
    targetLocale: "en",
    ariaLabel: "Switch to English",
  },
  practice: {
    title: "实践",
    lead: "Chongxi（重熙），独立开发者，CEPATO 与 ForestSeCond 主理人，专注构建精简工具、Web 界面与技术写作。",
    cepatoTitle: "CEPATO",
    cepatoBodyPrefix:
      "由 ForestSeCond（FSC）运营的聚合品牌（cepat 意为迅速，O 代表 Origin）。以 ",
    cepatoBodyMiddle: " 为前缀或由 ",
    cepatoBodySuffix: " 微引擎驱动的项目均归属于此。",
    writingTitle: "写作",
    writingPrefix: "长篇随笔与技术笔记发布于",
    writingCta: "完整自述 ↗",
  },
  signals: {
    title: "动态与技术栈",
    liveTitle: "实时信号与常听",
    stackTitle: "技术栈",
    idle: "空闲",
    online: "在线",
    offline: "离线",
    playing: "正在游玩",
    track: "曲目",
    stackGroups: {
      Frameworks: "框架",
      Languages: "语言",
      Platforms: "平台",
    },
  },
  connect: {
    title: "联系",
    sponsor: "赞助 ↗",
    status: "服务状态 ↗",
    linkNames: {
      GitHub: "GitHub",
      Telegram: "Telegram",
      Email: "邮箱",
      Blog: "博客",
      Steam: "Steam",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "zh-cn" ? zhCn : en;
}
