import * as aboutPageRepository from "./about-page.repository.js";

export function getAboutPage() {
  return aboutPageRepository.findAboutPage();
}

export function saveAboutPage(data) {
  if (!data || typeof data !== "object") {
    throw new Error("اطلاعات صفحه درباره ما نامعتبر است.");
  }

  return aboutPageRepository.updateAboutPage(data);
}