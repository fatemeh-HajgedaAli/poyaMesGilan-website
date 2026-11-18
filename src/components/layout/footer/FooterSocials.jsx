
import Image from "next/image";

const SOCIALS = [
  {
    key: "instagram",
    label: "Instagram",
    Icon: InstagramIcon,
  },
  {
    key: "telegram",
    label: "Telegram",
    Icon: TelegramIcon,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    Icon: WhatsappIcon,
  },
  {
    key: "bale",
    label: "Bale",
    Icon: BaleIcon,
  },
];

function BaleIcon() {
  return (
    <Image
      src="/icons/bale.png"
      alt=""
      width={32}
      height={32}
      className="h-full w-full object-contain"
    />
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" className="h-full w-full" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor"
      className="h-full w-full" aria-hidden="true">
      <path d="M12 0a12 12 0 100 24 12 12 0 000-24zm5.6 8.2l-1.9 8.9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2-.1-.3-.4-.1l-6.7 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.3-4.4c.5-.2 1 .1.8 1z" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor"
      className="h-full w-full" aria-hidden="true">
      <path d="M20.52 3.48A11.87 11.87 0 0012.05 0C5.48 0 .13 5.35.13 11.92c0 2.1.55 4.16 1.6 5.97L0 24l6.27-1.65a11.9 11.9 0 005.78 1.48h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.43zM12.06 21.8a9.9 9.9 0 01-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.85 9.85 0 01-1.52-5.27c0-5.46 4.45-9.91 9.91-9.91a9.84 9.84 0 017.01 2.91 9.84 9.84 0 012.9 7.01c0 5.46-4.45 9.87-9.93 9.87zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export default function FooterSocials({ labels, socials }) {
  const items = SOCIALS.map((item, index) => {
    const value = socials?.[item.key];

    const config =
      typeof value === "string"
        ? {
            url: value,
            icon: "",
            isActive: true,
            sortOrder: index + 1,
          }
        : {
            url: value?.url || "",
            icon: value?.icon || "",
            isActive: value?.isActive ?? true,
            sortOrder: value?.sortOrder ?? index + 1,
          };

    return { ...item, ...config };
  })
    .filter((item) => item.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (items.length === 0) return null;

  return (
    <ul className="flex items-center gap-5 md:gap-6" dir="ltr">
      {items.map(({ key, label, Icon, url, icon }) => {
        const commonClass =
          "block h-7 w-7 text-white/85 transition-all duration-300 md:h-8 md:w-8 hover:scale-110 hover:text-[#d9cbb0]";

        const content = icon ? (
          <Image
            src={icon}
            alt=""
            width={32}
            height={32}
            unoptimized
            className="h-full w-full object-contain"
          />
        ) : (
          <Icon />
        );

        return (
          <li key={key}>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={labels?.[key] || label}
                className={commonClass}
              >
                {content}
              </a>
            ) : (
              <span
                aria-label={labels?.[key] || label}
                title={labels?.[key] || label}
                className={`${commonClass} opacity-70`}
              >
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
