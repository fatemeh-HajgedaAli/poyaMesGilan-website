import Image from "next/image";
import Link from "next/link";

export default function HeaderLogo({ locale, companyName, onClick }) {
  return (
    <Link
      href={`/${locale}`}
      aria-label={companyName}
      onClick={onClick}
      className="flex shrink-0 items-center"
    >
      <Image
        src="/images/logo/logo.webp"
        alt={companyName}
        width={180}
        height={60}
        priority
        className="h-9 w-auto sm:h-11"
      />
    </Link>
  );
}
