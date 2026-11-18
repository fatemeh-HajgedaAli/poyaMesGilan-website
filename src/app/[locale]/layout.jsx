
import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { getContactPage } from "@/features/contact-page/contact-page.service.js";

const locales = ["fa", "en"];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const contactData = getContactPage();

  return (
    <div lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
      <Header />
      {children}
      <Footer contactData={contactData} />
    </div>
  );
}
