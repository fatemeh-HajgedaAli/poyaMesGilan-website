import Link from "@/components/common/DemoLink";

export default function FooterNavigation({ locale, ariaLabel, links }) {
  const basePath = `/${locale}`;

  return (
    <nav aria-label={ariaLabel} className="mt-10 md:mt-14">
      <ul
        className="
    grid grid-cols-3
    justify-items-center
    gap-x-4 gap-y-4
    mt-0
    md:flex md:flex-wrap md:items-center md:justify-center
    md:gap-x-8 md:gap-y-4
    lg:gap-x-32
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
