
import { mockContactPage } from "./contact-page.mock.js";

let contactPageData = structuredClone(mockContactPage);

export function findContactPage() {
  return structuredClone(contactPageData);
}

export function updateContactPage(data) {
  const previousSocials = contactPageData.socials || {};
  const incomingSocials = data.socials || {};

  const socials = {};

  for (const key of ["instagram", "telegram", "whatsapp", "bale"]) {
    socials[key] = {
      ...previousSocials[key],
      ...(incomingSocials[key] || {}),
    };
  }

  contactPageData = {
    ...contactPageData,
    ...data,
    socials,
    updatedAt: new Date().toISOString(),
  };

  return structuredClone(contactPageData);
}
