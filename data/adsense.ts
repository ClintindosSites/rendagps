export const adsense = {
  enabled: process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true",

  publisherId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "",

  slots: {
    articleTop: process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_TOP ?? "",

    articleMiddle: process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_MIDDLE ?? "",

    articleBottom: process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_BOTTOM ?? "",

    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR ?? "",

    home: process.env.NEXT_PUBLIC_ADSENSE_HOME ?? "",

    blog: process.env.NEXT_PUBLIC_ADSENSE_BLOG ?? "",

    tools: process.env.NEXT_PUBLIC_ADSENSE_TOOLS ?? "",
  },
};

export type AdPlacement = keyof typeof adsense.slots;
