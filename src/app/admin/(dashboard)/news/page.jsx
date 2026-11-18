import Link from "next/link";
import { Plus, Search, Newspaper, FileText, Eye, Clock3 } from "lucide-react";
import { mockNews } from "@/features/news/news.mock";
import NewsRowActions from "@/components/admin/news/NewsRowActions";
const PAGE_SIZE = 5;

const statusLabels = {
  DRAFT: "پیش‌نویس",
  PUBLISHED: "منتشر شده",
  ARCHIVED: "بایگانی شده",
};

const statusStyles = {
  DRAFT: "bg-amber-50 text-amber-700",
  PUBLISHED: "bg-emerald-50 text-emerald-700",
  ARCHIVED: "bg-gray-100 text-gray-600",
};

const numberFormatter = new Intl.NumberFormat("fa-IR");

function formatDate(date) {
  if (!date) return "—";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

function getNewsTitle(news) {
  const translation =
    news.translations.find((item) => item.locale === "FA") ??
    news.translations[0];

  return translation?.title ?? "بدون عنوان";
}

function getNewsStatus(news) {
  return news.translations;
}

export default async function AdminNewsPage({ searchParams }) {
  const params = await searchParams;

  const search = typeof params?.search === "string" ? params.search.trim() : "";

  const status = typeof params?.status === "string" ? params.status : "ALL";

  const requestedPage = Number(params?.page ?? 1);
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const stats = [
    {
      title: "کل اخبار",
      value: mockNews.length,
      icon: Newspaper,
    },
    {
      title: "منتشر شده",
      value: mockNews.filter((news) =>
        news.translations.some(
          (translation) => translation.status === "PUBLISHED",
        ),
      ).length,
      icon: Eye,
    },
    {
      title: "پیش‌نویس",
      value: mockNews.filter((news) =>
        news.translations.some((translation) => translation.status === "DRAFT"),
      ).length,
      icon: FileText,
    },
  ];

  const filteredNews = mockNews.filter((news) => {
    const matchesSearch =
      !search ||
      news.translations.some(
        (translation) =>
          translation.title.toLowerCase().includes(search.toLowerCase()) ||
          (translation.excerpt ?? "")
            .toLowerCase()
            .includes(search.toLowerCase()),
      );

    const matchesStatus =
      status === "ALL" ||
      news.translations.some((translation) => translation.status === status);

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / PAGE_SIZE));

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;

  const paginatedNews = filteredNews.slice(startIndex, startIndex + PAGE_SIZE);

  function getPageUrl(page) {
    const query = new URLSearchParams();

    if (search) query.set("search", search);
    if (status !== "ALL") query.set("status", status);
    query.set("page", String(page));

    return `/admin/news?${query.toString()}`;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#999]">
            <span>مدیریت محتوا</span>
            <span>/</span>
            <span className="text-[#3b3f43]">اخبار</span>
          </div>

          <h2 className="text-xl font-bold text-[#202124] sm:text-2xl">
            مدیریت اخبار
          </h2>

          <p className="mt-2 text-sm text-[#888]">
            اخبار و مقالات وب‌سایت را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/news/create"
          className="inline-flex h-11 items-center justify-center gap-2
           rounded-xl bg-[#3b3f43] px-5 text-sm font-medium !text-white
            transition hover:bg-[#202124]"
        >
          <Plus size={18} />
          افزودن خبر جدید
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#eae7e0] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#888]">{stat.title}</span>

                <div className="flex size-10 items-center justify-center rounded-xl bg-[#f5f4f1] text-[#8f8a7c]">
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-5 text-2xl font-bold text-[#202124]">
                {numberFormatter.format(stat.value)}
              </p>
            </div>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#eae7e0] bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-[#eeeae3] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#202124]">فهرست اخبار</h3>
            <p className="mt-1 text-xs text-[#999]">
              مدیریت و ویرایش محتوای خبری
            </p>
          </div>

          <form
            action="/admin/news"
            method="GET"
            className="flex flex-col gap-2 sm:flex-row"
          >
            <div className="relative w-full sm:w-[230px]">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999]"
              />

              <input
                type="search"
                name="search"
                defaultValue={search}
                placeholder="جستجوی اخبار..."
                className="h-10 w-full rounded-xl border border-[#eeeae3] bg-[#faf9f7] pr-10 pl-3 text-xs outline-none focus:border-[#b9a88b]"
              />
            </div>

            <select
              name="status"
              defaultValue={status}
              className="h-10 rounded-xl border border-[#eeeae3] bg-[#faf9f7] px-3 text-xs text-[#555] outline-none focus:border-[#b9a88b]"
            >
              <option value="ALL">همه وضعیت‌ها</option>
              <option value="PUBLISHED">منتشر شده</option>
              <option value="DRAFT">پیش‌نویس</option>
              <option value="ARCHIVED">بایگانی شده</option>
            </select>

            <button
              type="submit"
              className="h-10 rounded-xl bg-[#3b3f43] px-4 text-xs font-medium text-white transition hover:bg-[#202124]"
            >
              جستجو
            </button>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-right">
            <thead className="bg-[#faf9f7] text-xs text-[#888]">
              <tr>
                <th className="px-6 py-4 font-medium">عنوان خبر</th>
                <th className="px-6 py-4 font-medium">زبان و وضعیت</th>
                <th className="px-6 py-4 font-medium">تاریخ انتشار</th>
                <th className="px-6 py-4 font-medium">بازدید</th>
                <th className="px-6 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0ede7]">
              {paginatedNews.map((news) => (
                <tr key={news.id} className="transition hover:bg-[#fcfbf9]">
                  <td className="px-6 py-5">
                    <p className="max-w-[280px] truncate text-sm font-semibold text-[#333]">
                      {getNewsTitle(news)}
                    </p>
                    <p className="mt-1 text-[11px] text-[#aaa]">{news.id}</p>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-2">
                      {getNewsStatus(news).map((translation) => (
                        <span
                          key={translation.locale}
                          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] ${statusStyles[translation.status]}`}
                        >
                          {translation.locale}
                          <span>{statusLabels[translation.status]}</span>
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-6 py-5 text-xs text-[#777]">
                    {formatDate(
                      news.translations.find(
                        (item) => item.status === "PUBLISHED",
                      )?.publishedAt,
                    )}
                  </td>

                  <td className="px-6 py-5 text-xs text-[#777]">
                    {numberFormatter.format(news.viewCount)}
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <NewsRowActions newsId={news.id} />

                      <Clock3
                        size={17}
                        className="text-[#bbb]"
                        aria-label="تاریخ ایجاد"
                      />
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedNews.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#f5f4f1] text-[#aaa]">
                      <Newspaper size={25} />
                    </div>

                    <h4 className="mt-4 text-sm font-bold text-[#555]">
                      خبری پیدا نشد
                    </h4>

                    <p className="mt-2 text-xs text-[#999]">
                      عبارت جستجو یا فیلتر انتخابی را تغییر دهید.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#eeeae3] px-5 py-4 text-xs text-[#999] sm:flex-row sm:items-center">
          <span>
            نمایش{" "}
            {numberFormatter.format(
              filteredNews.length === 0 ? 0 : startIndex + 1,
            )}{" "}
            تا{" "}
            {numberFormatter.format(
              Math.min(startIndex + PAGE_SIZE, filteredNews.length),
            )}{" "}
            از {numberFormatter.format(filteredNews.length)} خبر
          </span>

          <div className="flex items-center gap-3">
            <Link
              href={getPageUrl(Math.max(1, safePage - 1))}
              aria-disabled={safePage <= 1}
              className={`rounded-lg border border-[#eeeae3] px-3 py-2 ${
                safePage <= 1
                  ? "pointer-events-none opacity-40"
                  : "hover:bg-[#faf9f7]"
              }`}
            >
              قبلی
            </Link>

            <span>
              صفحه {numberFormatter.format(safePage)} از{" "}
              {numberFormatter.format(totalPages)}
            </span>

            <Link
              href={getPageUrl(Math.min(totalPages, safePage + 1))}
              aria-disabled={safePage >= totalPages}
              className={`rounded-lg border border-[#eeeae3] px-3 py-2 ${
                safePage >= totalPages
                  ? "pointer-events-none opacity-40"
                  : "hover:bg-[#faf9f7]"
              }`}
            >
              بعدی
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
