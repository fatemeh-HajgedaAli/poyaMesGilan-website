"use client";

import { motion } from "framer-motion";

import { headingVariants, viewportSettings } from "../animations";

export default function ServicesHeading({ title, shouldReduceMotion }) {
  return (
    <motion.h2
      variants={headingVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewportSettings}
      className="
        mb-12 lg:mt-[-10%]
        text-center text-[28px] font-extrabold text-[#111]
        sm:mb-16 sm:text-3xl
        lg:mb-[20px] lg:text-[40px]
      "
    >
      <span className="inline-block border-b-[3px] border-[#111] pb-3">
        {title}
      </span>
    </motion.h2>
  );
}
