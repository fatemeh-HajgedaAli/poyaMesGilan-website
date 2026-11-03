"use client";

import { useParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import { getDictionary } from "@/lib/i18n/index";

import { gridVariants, viewportSettings } from "./animations";
import ServicesHeading from "./components/ServicesHeading";
import ServiceCard from "./components/ServiceCard";

export default function Services() {
  const { locale } = useParams();
  const dict = getDictionary(locale);
  const shouldReduceMotion = useReducedMotion();

  const services = dict.services.items;

  return (
    <section
      id="services"
      dir={locale === "fa" ? "rtl" : "ltr"}
      lang={locale}
      className="overflow-hidden bg-[#f4f4f4] px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <ServicesHeading
          title={dict.services.title}
          subtitle={dict.services.subtitle}
          shouldReduceMotion={shouldReduceMotion}
        />

        <motion.div
          variants={shouldReduceMotion ? {} : gridVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportSettings}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {services.map((item) => (
            <ServiceCard
              key={item.id}
              item={item}
              detailsLabel={dict.services.details}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
