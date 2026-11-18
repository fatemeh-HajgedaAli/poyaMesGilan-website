import "server-only";

import * as newsRepository from "./news.repository.js";

const SUPPORTED_LOCALES = ["FA", "EN"];
const CONTENT_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"];

const LIMITS = {
  title: 200,
  slug: 191,
  seoTitle: 160,
  seoDescription: 320,
  coverImage: 500,
};

function validateOptionalString(value, field, maxLength) {
  if (value !== undefined && value !== null) {
    if (typeof value !== "string" || value.length > maxLength) {
      throw new Error(`Invalid ${field}.`);
    }
  }
}

function normalizePublishedAt(status, publishedAt, existingPublishedAt = null) {
  if (publishedAt !== undefined && publishedAt !== null) {
    const date = new Date(publishedAt);

    if (Number.isNaN(date.getTime())) {
      throw new Error("Invalid publication date.");
    }

    return date;
  }

  if (status === "PUBLISHED") {
    return existingPublishedAt ?? new Date();
  }

  return existingPublishedAt;
}

function validateTranslations(translations) {
  if (!Array.isArray(translations) || translations.length === 0) {
    throw new Error("At least one translation is required.");
  }

  const usedLocales = new Set();

  for (const translation of translations) {
    if (
      !translation ||
      typeof translation !== "object" ||
      Array.isArray(translation)
    ) {
      throw new Error("Invalid translation data.");
    }

    if (!SUPPORTED_LOCALES.includes(translation.locale)) {
      throw new Error("Unsupported locale.");
    }

    if (usedLocales.has(translation.locale)) {
      throw new Error("Duplicate translation locale.");
    }

    usedLocales.add(translation.locale);

    if (
      typeof translation.title !== "string" ||
      !translation.title.trim() ||
      translation.title.trim().length > LIMITS.title ||
      typeof translation.slug !== "string" ||
      !translation.slug.trim() ||
      translation.slug.trim().length > LIMITS.slug ||
      typeof translation.content !== "string" ||
      !translation.content.trim()
    ) {
      throw new Error("Invalid title, slug or content.");
    }

    if (
      translation.status !== undefined &&
      !CONTENT_STATUSES.includes(translation.status)
    ) {
      throw new Error("Invalid content status.");
    }

    validateOptionalString(translation.excerpt, "excerpt", 65535);

    validateOptionalString(translation.seoTitle, "SEO title", LIMITS.seoTitle);

    validateOptionalString(
      translation.seoDescription,
      "SEO description",
      LIMITS.seoDescription,
    );

    if (
      translation.publishedAt !== undefined &&
      translation.publishedAt !== null
    ) {
      const date = new Date(translation.publishedAt);

      if (Number.isNaN(date.getTime())) {
        throw new Error("Invalid publication date.");
      }
    }
  }
}

function validateNewsData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid news data.");
  }

  validateTranslations(data.translations);

  validateOptionalString(data.coverImage, "cover image", LIMITS.coverImage);
}

function normalizeTranslation(translation, existing = null) {
  const status = translation.status ?? existing?.status ?? "DRAFT";

  return {
    title: translation.title.trim(),
    slug: translation.slug.trim(),
    excerpt: translation.excerpt?.trim() || null,
    content: translation.content,
    seoTitle: translation.seoTitle?.trim() || null,
    seoDescription: translation.seoDescription?.trim() || null,
    status,
    publishedAt: normalizePublishedAt(
      status,
      translation.publishedAt,
      existing?.publishedAt ?? null,
    ),
  };
}

export async function getNewsList(options = {}) {
  const { skip = 0, take = 20, locale, status, search } = options;

  if (
    !Number.isInteger(skip) ||
    skip < 0 ||
    !Number.isInteger(take) ||
    take < 1 ||
    take > 100
  ) {
    throw new Error("Invalid pagination parameters.");
  }

  if (locale && !SUPPORTED_LOCALES.includes(locale)) {
    throw new Error("Unsupported locale.");
  }

  if (status && !CONTENT_STATUSES.includes(status)) {
    throw new Error("Invalid content status.");
  }

  return newsRepository.findNewsList({
    skip,
    take,
    locale,
    status,
    search: typeof search === "string" ? search.trim() : undefined,
  });
}

export async function getNewsById(id) {
  if (typeof id !== "string" || !id.trim()) {
    throw new Error("Invalid news ID.");
  }

  return newsRepository.findNewsById(id);
}

export async function createNews(data) {
  validateNewsData(data);

  return newsRepository.createNews({
    coverImage: data.coverImage?.trim() || null,
    translations: {
      create: data.translations.map((translation) => ({
        locale: translation.locale,
        ...normalizeTranslation(translation),
      })),
    },
  });
}

export async function updateNews(id, data) {
  if (typeof id !== "string" || !id.trim()) {
    throw new Error("Invalid news ID.");
  }

  validateNewsData(data);

  const existingNews = await newsRepository.findNewsById(id);

  if (!existingNews) {
    throw new Error("News not found.");
  }

  const existingTranslations = new Map(
    existingNews.translations.map((translation) => [
      translation.locale,
      translation,
    ]),
  );

  const updateData = {
    translations: {
      upsert: data.translations.map((translation) => {
        const existing = existingTranslations.get(translation.locale);
        const normalized = normalizeTranslation(translation, existing);

        return {
          where: {
            newsId_locale: {
              newsId: id,
              locale: translation.locale,
            },
          },
          create: {
            locale: translation.locale,
            ...normalized,
          },
          update: normalized,
        };
      }),
    },
  };

  if (data.coverImage !== undefined) {
    updateData.coverImage = data.coverImage?.trim() || null;
  }

  return newsRepository.updateNews(id, updateData);
}

export async function deleteNews(id) {
  if (typeof id !== "string" || !id.trim()) {
    throw new Error("Invalid news ID.");
  }

  return newsRepository.deleteNews(id);
}

export async function getNewsStats() {
  return newsRepository.findNewsStats();
}
