
export const mockAboutPage = {
  id: "about-page-001",

  company: {
    name: {
      fa: "پویا مس گیلان",
      en: "Poya Mes Gilan",
    },
    tagline: {
      fa: "مهندسی، تولید و توسعه صنعت مس",
      en: "Engineering, Production & Copper Industry",
    },
  },

  content: {
    title: {
      fa: "پویا مس گیلان",
      en: "Poya Mes Gilan",
    },

    description: {
      fa: "پویا مس گیلان؛ تأسیس‌شده در سال ۱۴۰۳ با تمرکز بر صنعت مس و مفتول مسی، ارائه‌دهنده خدمات تخصصی نصب و راه‌اندازی خطوط تولید مفتول مسی.",
      en: "Poya Mes Gilan, established in 2024, focuses on the copper and copper wire industry, providing specialized installation and commissioning services for copper wire production lines.",
    },

    companyDescription: {
      fa: "ارائه‌دهنده خدمات تخصصی نصب و راه‌اندازی خطوط تولید مفتول مسی.",
      en: "Specialized installation and commissioning services for copper wire production lines.",
    },

    image: "/poyaMesGilan-website/images/project.webp",

    imageAlt: {
      fa: "خط تولید مفتول مسی",
      en: "Copper wire production line",
    },

    imageCaption: {
      fa: "نگاهی به توانمندی‌های ما",
      en: "A Look at Our Capabilities",
    },
  },

  stats: {
    title: {
      fa: "توانمندی‌های ما در یک نگاه",
      en: "Our Company at a Glance",
    },

    items: [
      {
        id: "stat-001",
        value: "+10",
        label: {
          fa: "تعداد پروژه‌ها",
          en: "Projects",
        },
        sortOrder: 1,
      },
      {
        id: "stat-002",
        value: "+2",
        label: {
          fa: "سال تجربه",
          en: "Years of Experience",
        },
        sortOrder: 2,
      },
      {
        id: "stat-003",
        value: "+5",
        label: {
          fa: "استان",
          en: "Provinces",
        },
        sortOrder: 3,
      },
      {
        id: "stat-004",
        value: "+20",
        label: {
          fa: "نیروی متخصص",
          en: "Specialists",
        },
        sortOrder: 4,
      },
    ],
  },

  updatedAt: "2026-11-18T00:00:00.000Z",
};

export function getMockAboutPage() {
  return mockAboutPage;
}

export function getMockAboutPageByLocale(locale = "fa") {
  const normalizedLocale = locale === "en" ? "en" : "fa";

  return {
    company: {
      name: mockAboutPage.company.name[normalizedLocale],
      tagline: mockAboutPage.company.tagline[normalizedLocale],
    },

    content: {
      title: mockAboutPage.content.title[normalizedLocale],
      description: mockAboutPage.content.description[normalizedLocale],
      companyDescription:
        mockAboutPage.content.companyDescription[normalizedLocale],
      image: mockAboutPage.content.image,
      imageAlt: mockAboutPage.content.imageAlt[normalizedLocale],
      imageCaption: mockAboutPage.content.imageCaption[normalizedLocale],
    },

    stats: {
      title: mockAboutPage.stats.title[normalizedLocale],
      items: [...mockAboutPage.stats.items]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((stat) => ({
          id: stat.id,
          value: stat.value,
          label: stat.label[normalizedLocale],
          sortOrder: stat.sortOrder,
        })),
    },
  };
}
