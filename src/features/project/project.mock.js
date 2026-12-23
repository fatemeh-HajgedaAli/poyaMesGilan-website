export const mockProjects = [
  {
    id: "project-001",
    image: "/poyaMesGilan-website/images/projects/project.webp",
    sortOrder: 1,
    isActive: true,
    createdAt: "2026-11-17T10:00:00",
    updatedAt: "2026-11-17T10:00:00",
    translations: [
      {
        locale: "FA",
        title: "پروژه سرچشمه",
        slug: "sarcheshmeh-project",
        description: "راه‌اندازی موفق خط تولید مفتول مسی در مجتمع مس سرچشمه.",
        status: "PUBLISHED",
      },
      {
        locale: "EN",
        title: "Sarcheshmeh Project",
        slug: "sarcheshmeh-project",
        description:
          "Successful commissioning of the copper wire rod production line at Sarcheshmeh Copper Complex.",
        status: "PUBLISHED",
      },
    ],
  },
];

export function getMockProjectById(id) {
  return mockProjects.find((project) => project.id === id) ?? null;
}