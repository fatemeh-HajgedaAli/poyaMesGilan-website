import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/i18n";
import ServiceDetails from "@/components/home/services/components/ServiceDetails";

export const dynamicParams = false;

export function generateStaticParams({ params } = {}) {
  const locales = params?.locale
    ? [params.locale]
    : ["fa", "en"];

  return locales.flatMap((locale) =>
    getDictionary(locale).services.items.map((item) => ({
      locale,
      slug: item.slug,
    }))
  );
}

export default async function ServicePage({ params }) {
  const { locale, slug } = await params;

  if (!["fa", "en"].includes(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  const service = dict.services.items.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetails service={service} locale={locale} />;
}
