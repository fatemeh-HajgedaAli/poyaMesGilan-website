import Image from "next/image";

import AboutStats from "./AboutStats";

export default function CompanyCard({ companyName, description, stats }) {
  return (
    <div
      className="company-card
     flex flex-col gap-2 lg:gap-4 "
    >
      {/* Logo + Description */}
      <div
        className="
          flex flex-col items-center justify-center
          gap-5
          rounded-xl
          bg-[#0f1720]
          px-6 py-4
          text-center text-white
          shadow-sm
          lg:px-8 
        "
      >
        <Image
          src="/poyaMesGilan-website/images/logo/logo.webp"
          alt={companyName}
          width={360}
          height={200}
          sizes="140px"
          className="h-auto max-h-[90px] max-w-[140px] object-contain"
        />

        <p className="text-lg leading-9 text-white sm:text-xl lg:text-xl">
          {description}
        </p>
      </div>

      {/* Statistics */}
      <AboutStats stats={stats} />
    </div>
  );
}
