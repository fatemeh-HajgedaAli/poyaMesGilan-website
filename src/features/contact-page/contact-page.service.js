
import * as contactPageRepository from "./contact-page.repository.js";

const SOCIAL_KEYS = ["instagram", "telegram", "whatsapp", "bale"];

export function getContactPage() {
  return contactPageRepository.findContactPage();
}

export function saveContactPage(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("اطلاعات صفحه تماس با ما نامعتبر است.");
  }

  const allowedFields = [
    "phone",
    "email",
    "address",
    "workingHours",
  ];

  const sanitizedData = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(data, field)) {
      if (typeof data[field] !== "string") {
        throw new Error(`مقدار فیلد ${field} نامعتبر است.`);
      }

      sanitizedData[field] = data[field].trim();
    }
  }

  if (Object.hasOwn(data, "socials")) {
    if (
      !data.socials ||
      typeof data.socials !== "object" ||
      Array.isArray(data.socials)
    ) {
      throw new Error("اطلاعات شبکه‌های اجتماعی نامعتبر است.");
    }

    const sanitizedSocials = {};

    for (const key of SOCIAL_KEYS) {
      const social = data.socials[key];

      if (social === undefined) continue;

      if (!social || typeof social !== "object" || Array.isArray(social)) {
        throw new Error(`اطلاعات شبکه اجتماعی ${key} نامعتبر است.`);
      }

      const item = {};

      if (Object.hasOwn(social, "url")) {
        if (typeof social.url !== "string") {
          throw new Error("لینک شبکه اجتماعی نامعتبر است.");
        }

        item.url = social.url.trim();
      }

      if (Object.hasOwn(social, "icon")) {
        if (typeof social.icon !== "string") {
          throw new Error("آدرس تصویر آیکون نامعتبر است.");
        }

        item.icon = social.icon.trim();
      }

      if (Object.hasOwn(social, "isActive")) {
        if (typeof social.isActive !== "boolean") {
          throw new Error("وضعیت نمایش آیکون نامعتبر است.");
        }

        item.isActive = social.isActive;
      }

      if (Object.hasOwn(social, "sortOrder")) {
        const sortOrder = Number(social.sortOrder);

        if (!Number.isInteger(sortOrder) || sortOrder < 0) {
          throw new Error("ترتیب نمایش آیکون نامعتبر است.");
        }

        item.sortOrder = sortOrder;
      }

      sanitizedSocials[key] = item;
    }

    sanitizedData.socials = sanitizedSocials;
  }

  return contactPageRepository.updateContactPage(sanitizedData);
}
