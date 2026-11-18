import "server-only";

import { getPrisma } from "@/lib/prisma";

const TRANSLATIONS_ORDER = {
  locale: "asc",
};

const NEWS_ORDER = [{ createdAt: "desc" }, { id: "desc" }];

export async function findNewsList({
  skip = 0,
  take = 20,
  locale,
  status,
  search,
} = {}) {
  const prisma = getPrisma();

  const translationFilter = {};

  if (locale) {
    translationFilter.locale = locale;
  }

  if (status) {
    translationFilter.status = status;
  }

  if (search) {
    translationFilter.OR = [
      { title: { contains: search } },
      { excerpt: { contains: search } },
    ];
  }

  const where = Object.keys(translationFilter).length
    ? {
        translations: {
          some: translationFilter,
        },
      }
    : {};

  const [items, total] = await Promise.all([
    prisma.news.findMany({
      where,
      skip,
      take,
      orderBy: NEWS_ORDER,
      include: {
        translations: {
          orderBy: TRANSLATIONS_ORDER,
        },
      },
    }),

    prisma.news.count({
      where,
    }),
  ]);

  return {
    items,
    total,
    skip,
    take,
  };
}

export async function findNewsById(id) {
  const prisma = getPrisma();

  return prisma.news.findUnique({
    where: { id },
    include: {
      translations: {
        orderBy: TRANSLATIONS_ORDER,
      },
    },
  });
}

export async function createNews(data) {
  const prisma = getPrisma();

  return prisma.news.create({
    data,
    include: {
      translations: {
        orderBy: TRANSLATIONS_ORDER,
      },
    },
  });
}

export async function updateNews(id, data) {
  const prisma = getPrisma();

  return prisma.news.update({
    where: { id },
    data,
    include: {
      translations: {
        orderBy: TRANSLATIONS_ORDER,
      },
    },
  });
}

export async function deleteNews(id) {
  const prisma = getPrisma();

  return prisma.news.delete({
    where: { id },
  });
}

export async function findNewsStats() {
  const prisma = getPrisma();

  const [total, published, drafts] = await Promise.all([
    prisma.news.count(),

    prisma.news.count({
      where: {
        translations: {
          some: {
            status: "PUBLISHED",
          },
        },
      },
    }),

    prisma.news.count({
      where: {
        translations: {
          some: {
            status: "DRAFT",
          },
        },
      },
    }),
  ]);

  return {
    total,
    published,
    drafts,
  };
}
