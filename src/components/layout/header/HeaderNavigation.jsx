import { ArrowUpLeft, ArrowUpRight } from "lucide-react";

const BASE_PATH = "/poyaMesGilan-website";

export default function HeaderNavigation({
  isOpen,
  isFa,
  locale,
  companyName,
  menuLabel,
  links,
}) {
  const linkCount = String(links.length).padStart(2, "0");

  const getHref = (href) => {
    const localePath = `${BASE_PATH}/${locale}`;

    if (href.startsWith("#")) {
      return `${localePath}/${href}`;
    }

    const cleanPath = href.replace(/^\/+|\/+$/g, "");

    return cleanPath
      ? `${localePath}/${cleanPath}/`
      : `${localePath}/`;
  };

  return (
    <nav
      id="header-navigation"
      dir={isFa ? "rtl" : "ltr"}
      aria-label={menuLabel}
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`
        fixed top-[84px] z-[60]
        w-[min(88vw,390px)]
        overflow-hidden rounded-[28px]
        border border-white/10
        bg-[#262b30]/95
        text-white shadow-2xl
        backdrop-blur-2xl
        transition-[transform,opacity,visibility]
        duration-700
        ease-[cubic-bezier(0.22,1,0.36,1)]
        sm:top-[96px]
        ${isFa ? "right-3 sm:right-6" : "left-3 sm:left-6"}
        ${
          isOpen
            ? "visible translate-x-0 opacity-100"
            : isFa
              ? "invisible translate-x-[110%] opacity-0"
              : "invisible -translate-x-[110%] opacity-0"
        }
      `}
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#d9c9a6]">
            Navigation
          </span>

          <h2 className="mt-2 text-xl font-bold">
            {menuLabel}
          </h2>
        </div>

        <span className="text-xs tracking-widest text-white/40">
          01 — {linkCount}
        </span>
      </div>

      {/* Navigation Links */}
      <ul className="px-4 py-5">
        {links.map((link, index) => (
          <li
            key={link.href}
            style={{
              transitionDelay: isOpen
                ? `${150 + index * 75}ms`
                : "0ms",
            }}
            className={`
              transition-all duration-500
              ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }
            `}
          >
            <a
              href={getHref(link.href)}
              onClick={link.onClick}
              className="
                group relative flex items-center
                justify-between overflow-hidden
                rounded-xl px-4 py-4
                transition-colors duration-300
                hover:bg-white/[0.06]
              "
            >
              <span className="
                absolute inset-y-2 start-0
                w-[3px] origin-center scale-y-0
                rounded-full bg-[#d9c9a6]
                transition-transform duration-300
                group-hover:scale-y-100
              " />

              <span className="flex items-center gap-4">
                <span className="
                  text-[11px] tabular-nums
                  text-[#d9c9a6]/60
                ">
                  {link.number}
                </span>

                <span className="
                  text-base font-medium
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:text-[#d9c9a6]
                ">
                  {link.label}
                </span>
              </span>

              {isFa ? (
                <ArrowUpLeft
                  size={17}
                  className="
                    text-white/30
                    transition-all duration-300
                    group-hover:-translate-x-1
                    group-hover:-translate-y-1
                    group-hover:text-[#d9c9a6]
                  "
                />
              ) : (
                <ArrowUpRight
                  size={17}
                  className="
                    text-white/30
                    transition-all duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    group-hover:text-[#d9c9a6]
                  "
                />
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* Drawer Footer */}
      <div className="border-t border-white/10 px-6 py-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/40">
            {companyName}
          </span>

          <span className="text-[10px] tracking-[0.2em] text-[#d9c9a6]">
            POYA MES GILAN
          </span>
        </div>
      </div>
    </nav>
  );
}