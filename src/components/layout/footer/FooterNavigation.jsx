import Link from "next/link";

export default function FooterNavigation({ locale, ariaLabel, links }) {
  const basePath = `/${locale}`;

  return (
    <nav aria-label={ariaLabel} className="mt-10 md:mt-14">
      <ul
        className="
    flex flex-wrap items-center justify-center
    gap-x-12 gap-y-4
    md:justify-center md:gap-x-8
    lg:gap-x-42
  "
      >
        {links.map(({ key, href, label }) => (
          <li key={key}>
            <Link
              href={`${basePath}${href}`}
              className="
                inline-flex items-center
                text-sm font-light tracking-wide
                text-white/85
                transition-colors duration-300
                hover:text-[#d9cbb0]
                sm:text-base
                lg:text-lg
              "
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
