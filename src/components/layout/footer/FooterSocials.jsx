import Image from "next/image";
const SOCIALS = [
  {
    key: "instagram",
    href: "https://instagram.com/",
    label: "Instagram",
    Icon: InstagramIcon,
  },
  {
    key: "telegram",
    href: "https://t.me/",
    label: "Telegram",
    Icon: TelegramIcon,
  },
  {
    key: "whatsapp",
    href: "https://wa.me/",
    label: "WhatsApp",
    Icon: WhatsappIcon,
  },
  {
    key: "eitaa",
    href: "https://eitaa.com/",
    label: "Eitaa",
    Icon: EitaaIcon,
  },
  {
    key: "bale",
    href: "https://ble.ir/",
    label: "Bale",
    Icon: BaleIcon,
  },
];

function EitaaIcon() {
  return (
    <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
      <Image
        src="/icons/eitaa.png"
        alt=""
        width={32}
        height={32}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function BaleIcon() {
  return (
    <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
      <Image
        src="/icons/bale.png"
        alt=""
        width={32}
        height={32}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M12 0a12 12 0 100 24 12 12 0 000-24zm5.6 8.2l-1.9 8.9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2-.1-.3-.4-.1l-6.7 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.3-4.4c.5-.2 1 .1.8 1z" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M3 21l1.7-5.1A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1L3 21z" />
      <path
        d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default function FooterSocials({ labels }) {
  return (
    <ul className="flex items-center gap-5 md:gap-6" dir="ltr">
      {SOCIALS.map(({ key, href, label, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels[key] || label}
            className="
              block h-7 w-7
              text-white/85
              transition-all duration-300
              hover:scale-110 hover:text-[#d9cbb0]
              md:h-8 md:w-8"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
