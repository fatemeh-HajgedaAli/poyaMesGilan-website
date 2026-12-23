"use client";

import { useHeader } from "./header/useHeader";

import HeaderLogo from "./header/HeaderLogo";
import HeaderControls from "./header/HeaderControls";
import HeaderBackdrop from "./header/HeaderBackdrop";
import HeaderNavigation from "./header/HeaderNavigation";

export default function Header() {
  const {
    isOpen,
    locale,
    isFa,
    dictionary,
    closeMenu,
    toggleMenu,
    changeLanguage,
  } = useHeader();

  const t = dictionary;

  const links = [
    {
      href: "/about",
      label: t.common.about,
      number: "01",
    },
    {
      href: "/services",
      label: t.common.services,
      number: "02",
    },
    {
      href: "/projects",
      label: t.common.projects,
      number: "03",
    },
    {
      href: "#process",
      label: t.common.process,
      number: "04",
    },
    {
      href: "#news",
      label: t.common.news,
      number: "05",
    },
    {
      href: "/contact",
      label: t.common.contact,
      number: "06",
    },
  ];

  return (
    <>
      <header className="
        fixed inset-x-0 top-0 z-50
        flex justify-center px-3 sm:px-4
      ">
        <div className="
          w-full max-w-[1100px]
          overflow-hidden rounded-b-[24px]
          border border-white/10
          bg-[#262b30]/95 text-white
          shadow-xl backdrop-blur-xl
          sm:rounded-b-[32px]
        ">
          <div
            dir={isFa ? "rtl" : "ltr"}
            className="
              flex h-[68px]
              items-center justify-between
              px-4 sm:h-[76px] sm:px-8
            "
          >
            <HeaderLogo
              locale={locale}
              companyName={t.company.name}
              onClick={closeMenu}
            />

            <HeaderControls
              isOpen={isOpen}
              isFa={isFa}
              labels={t.common}
              onLanguageChange={changeLanguage}
              onMenuToggle={toggleMenu}
            />
          </div>
        </div>

        <HeaderBackdrop
          isOpen={isOpen}
          closeLabel={t.common.closeMenu}
          onClose={closeMenu}
        />
      </header>

      <HeaderNavigation
        isOpen={isOpen}
        isFa={isFa}
        locale={locale}
        companyName={t.company.name}
        menuLabel={t.common.menu}
        links={links.map((link) => ({
          ...link,
          onClick: closeMenu,
        }))}
      />
    </>
  );
}