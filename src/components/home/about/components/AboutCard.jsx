import Image from "next/image";
import { Great_Vibes } from "next/font/google";

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export default function AboutCard({ title, description, imageAlt }) {
  return (
    <article
      className="
        about-card flex min-h-[300px] flex-col
        overflow-hidden rounded-2xl bg-[#f8f8f8]
        p-4 text-center text-[#17221f] shadow-sm
        sm:min-h-[320px] sm:p-5
        lg:h-full lg:min-h-0 lg:p-5
        xl:p-6
      "
    >
      {/* Heading */}
      <div className="relative flex shrink-0 items-center justify-center">
        <h2
          className={`${script.className} text-4xl leading-tight lg:text-5xl`}
          dir="ltr"
        >
          <span aria-hidden="true">{title}</span>
          <span className="sr-only">{title}</span>
        </h2>
      </div>

      {/* Description - All Screens */}
      <p
        className="
          mx-auto w-full shrink-0
          pt-2 text-sm leading-7
          text-center text-[#17221f]/85
          sm:text-base
          lg:text-sm
          xl:text-base
        "
      >
        {description}
      </p>

      {/* About Image */}
      <div className="mt-3 flex min-h-0 flex-1 items-center justify-center">
        <Image
          src="/poyaMesGilan-website/images/about/aboutImage.webp"
          alt={imageAlt}
          width={700}
          height={500}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 45vw"
          className="
            about-image h-auto max-h-[190px] w-full
            object-contain
            sm:max-h-[220px]
            lg:max-h-full lg:w-[90%]
          "
        />
      </div>
    </article>
  );
}
