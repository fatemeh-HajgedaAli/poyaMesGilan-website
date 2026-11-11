import Link from "next/link";

export default function HeaderLogo({ locale, companyName, onClick }) {
  return (
    <Link
      href={`/${locale}`}
      aria-label={companyName}
      onClick={onClick}
      className="flex shrink-0 items-center"
    >
      <img
        src="/images/logo/logo.webp"
        alt={companyName}
        className="h-9 w-auto sm:h-11"
      />
    </Link>
  );
}
