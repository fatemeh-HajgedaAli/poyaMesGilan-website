import { Languages, Menu, X } from "lucide-react";

export default function HeaderControls({
  isOpen,
  isFa,
  labels,
  onLanguageChange,
  onMenuToggle,
}) {
  return (
    <div className="flex items-center gap-3 sm:gap-5">
      {/* Language Switcher */}
      <button
        type="button"
        onClick={onLanguageChange}
        aria-label={labels.language}
        className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold transition-colors hover:text-[#d9c9a6]"
      >
        <Languages size={22} />
        <span>{isFa ? "EN" : "فا"}</span>
      </button>

      <span className="h-7 w-px bg-white/20" />

      {/* Menu Toggle */}
      <button
        type="button"
        onClick={onMenuToggle}
        aria-label={isOpen ? labels.closeMenu : labels.menu}
        aria-expanded={isOpen}
        aria-controls="header-navigation"
        className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 transition-all duration-300 hover:border-[#d9c9a6]/50 hover:bg-[#d9c9a6]/10"
      >
        <span
          className={`absolute inset-0 rounded-full bg-[#d9c9a6]/10 transition-transform duration-500 ${
            isOpen ? "scale-100" : "scale-0"
          }`}
        />

        <span className="relative transition-transform duration-300 group-hover:rotate-90">
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </span>
      </button>
    </div>
  );
}
