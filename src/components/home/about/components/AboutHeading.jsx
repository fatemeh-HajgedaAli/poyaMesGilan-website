"use client";

import { motion } from "framer-motion";

export default function AboutHeading({ isFa }) {
  return (
    <div className="mb-6">
      <motion.h2
        className="
          relative mb-4 mt-4
          text-center text-[28px] font-extrabold text-[#111]
          after:absolute after:-bottom-4 after:left-1/2
          after:h-[3px] after:w-32 after:-translate-x-1/2
          after:rounded-full after:bg-[#17221f]
          sm:text-3xl
          lg:text-[40px]
        "
      >
        {isFa ? "درباره ما" : "About Us"}
      </motion.h2>
    </div>
  );
}
