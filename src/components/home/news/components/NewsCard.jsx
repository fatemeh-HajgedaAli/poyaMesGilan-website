import Image from "next/image";
import Link from "@/components/common/DemoLink";

import { CalendarIcon, ArrowUpLeftIcon } from "./NewsIcons";

export default function NewsCard({ item, locale, readMoreLabel }) {
  return (
    <article
      className="
        flex flex-col overflow-hidden
        rounded-2xl
        bg-[#17221f]
        text-white
        shadow-xl
        transition-transform duration-300
        hover:-translate-y-1
        lg:rounded-3xl
      "
    >
      {/* Image */}
      <Link
        href={`/${locale}/${item.href}`}
        aria-label={`${readMoreLabel}: ${item.title}`}
        className="relative block h-44 w-full overflow-hidden sm:h-52 md:h-48 lg:h-[210px] xl:h-[230px]"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="
            object-cover
            transition-transform duration-700
            hover:scale-105
          "
        />

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#17221f] to-transparent" />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5 lg:px-5 lg:pb-5">
        {/* Title */}
        <h3 className="line-clamp-2 text-base font-bold leading-7 sm:text-lg sm:leading-7">
          {item.title}
        </h3>

        {/* Excerpt */}
        <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/70 sm:text-sm sm:leading-7">
          {item.excerpt}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <time
            dateTime={item.dateTime}
            className="flex items-center gap-2 text-xs text-white/80 sm:text-sm"
          >
            <CalendarIcon />
            <span>{item.date}</span>
          </time>

          <Link
            href={`/${locale}/${item.href}`}
            aria-label={`${readMoreLabel}: ${item.title}`}
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl
              bg-[#d9c9a6]
              text-[#17221f]
              transition duration-300
              hover:scale-105
              hover:bg-[#c49a6c]
              sm:h-12 sm:w-12
            "
          >
            <ArrowUpLeftIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
