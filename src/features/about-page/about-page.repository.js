import { mockAboutPage } from "./about-page.mock.js";

let aboutPageData = structuredClone(mockAboutPage);

export function findAboutPage() {
  return structuredClone(aboutPageData);
}

export function updateAboutPage(data) {
  aboutPageData = {
    ...aboutPageData,
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return structuredClone(aboutPageData);
}