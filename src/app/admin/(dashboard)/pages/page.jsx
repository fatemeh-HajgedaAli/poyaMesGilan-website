import Link from "next/link";
import { FileText, Phone, ChevronLeft } from "lucide-react";

const PAGES = [
  {
    title: "درباره ما",
    description: "مدیریت محتوای معرفی شرکت، توضیحات و آمار مجموعه",
    href: "/admin/pages/about",
    Icon: FileText,
  },
  {
    title: "تماس با ما",
    description: "مدیریت شماره تماس، ایمیل، آدرس و شبکه‌های اجتماعی",
    href: "/admin/pages/contact",
    Icon: Phone,
  },
];

export default function AdminPagesPage() {
  return (
    <div dir="rtl" className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">مدیریت صفحات</h1>

        <p className="mt-2 text-sm leading-7 text-slate-500">
          محتوای صفحات اصلی وب‌سایت را از این بخش مدیریت کنید.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {PAGES.map(({ title, description, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#b89b68] hover:shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f5f1e8] text-[#a88b59]">
                <Icon size={26} strokeWidth={1.7} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">{title}</h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {description}
                </p>
              </div>
            </div>

            <ChevronLeft
              size={20}
              className="shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-[#a88b59]"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
