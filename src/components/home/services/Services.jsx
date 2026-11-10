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
      className="
        flex min-h-[100svh] items-center
        overflow-hidden
        bg-[#f4f4f4]
        px-4 py-10
        sm:px-8 sm:py-12
        lg:px-12 lg:py-12
      "
    >
      <div className="mx-auto w-full max-w-5xl">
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
          className="
            mx-auto grid w-full
            grid-cols-1
            gap-4
            sm:grid-cols-2 sm:gap-5
            lg:grid-cols-3 lg:gap-5
          "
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
