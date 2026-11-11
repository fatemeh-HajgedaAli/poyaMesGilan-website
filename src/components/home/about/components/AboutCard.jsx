import Image from "next/image";
import { Great_Vibes } from "next/font/google";

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export default function AboutCard({
  title,
  description,
  imageAlt,
  isOpen,
  onToggle,
}) {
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
          <span aria-hidden="true">About</span>
          <span className="sr-only">{title}</span>
        </h2>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close description" : "Read more"}
          className="
            absolute end-0 top-1/2 flex h-8 w-8
            -translate-y-1/2 items-center justify-center
            rounded-full border border-[#17221f]/15
            text-xl lg:hidden
          "
        >
          <span
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </div>

      {/* Mobile Description */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pt-2 text-sm leading-7 text-[#17221f]/85">
            {description}
          </p>
        </div>
      </div>

      {/* Desktop Description */}
      <p className="hidden shrink-0 pt-2 text-sm leading-7 text-[#17221f]/85 lg:block xl:text-base">
        {description}
      </p>

      {/* About Image */}
      <div className="mt-2 flex min-h-0 flex-1 items-center justify-center">
        <Image
          src="/images/about/aboutImage.webp"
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
