import Image from "next/image";
import Link from "@/components/common/DemoLink";

export default function HeaderLogo({ locale, companyName, onClick }) {
  return (
    <Link
      href={`/poyaMesGilan-website/${locale}/`}
      aria-label={companyName}
      onClick={onClick}
      className="flex shrink-0 items-center"
    >
      <Image
        src="/poyaMesGilan-website/images/logo/logo.webp"
        alt={companyName}
        width={180}
        height={60}
        priority
        className="h-9 w-auto sm:h-11"
      />
    </Link>
  );
}
