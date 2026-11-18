import {
  Newspaper,
  BriefcaseBusiness,
  FolderKanban,
  Eye,
  ArrowUpLeft,
  Clock3,
  Activity,
  FileText,
  ChartNoAxesCombined,
} from "lucide-react";

const statistics = [
  {
    title: "اخبار منتشرشده",
    value: "—",
    description: "تعداد اخبار منتشرشده",
    icon: Newspaper,
  },
  {
    title: "خدمات شرکت",
    value: "—",
    description: "خدمات ثبت‌شده",
    icon: BriefcaseBusiness,
  },
  {
    title: "پروژه‌ها",
    value: "—",
    description: "پروژه‌های ثبت‌شده",
    icon: FolderKanban,
  },
  {
    title: "بازدید سایت",
    value: "—",
    description: "آمار بازدیدکنندگان",
    icon: Eye,
  },
];

const activities = [];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-2xl bg-[#16181a] p-6 text-white sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "linear-gradient(115deg, transparent 20%, #3b3f43 60%, #8f8a7c 100%)",
          }}
        />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9c9a8]/30 bg-[#d9c9a8]/10 px-3 py-1.5 text-[11px] text-[#d9c9a8]">
            <Activity size={13} />
            مدیریت وب‌سایت
          </span>

          <h2 className="mt-5 text-xl font-bold sm:text-2xl">
            به پنل مدیریت پویا مس گیلان خوش آمدید
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-8 text-white/60">
            از این بخش می‌توانید محتوای وب‌سایت، اخبار، خدمات و پروژه‌های شرکت
            را مدیریت کنید.
          </p>
        </div>

        <div className="pointer-events-none absolute -bottom-20 left-10 size-64 rounded-full border border-[#d9c9a8]/10" />
        <div className="pointer-events-none absolute -bottom-12 left-24 size-44 rounded-full border border-[#d9c9a8]/10" />
      </section>

      {/* Page Heading */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">نمای کلی</h2>
            <p className="mt-2 text-xs text-[#8f8a7c]">
              خلاصه وضعیت وب‌سایت شرکت
            </p>
          </div>

          <span className="rounded-lg border border-[#e5e1d8] bg-white px-3 py-2 text-xs text-[#777]">
            داشبورد مدیریت
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="group rounded-2xl border border-[#eae7e0] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.03]"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#f3f0e9] text-[#777064] transition group-hover:bg-[#d9c9a8] group-hover:text-[#16181a]">
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <span className="text-2xl font-bold text-[#242628]">
                  {item.value}
                </span>
              </div>

              <h3 className="mt-5 text-sm font-semibold">{item.title}</h3>

              <p className="mt-2 text-xs text-[#999]">{item.description}</p>
            </article>
          );
        })}
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Activity */}
        <div className="rounded-2xl border border-[#eae7e0] bg-white p-5 sm:p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">فعالیت‌های اخیر</h3>

              <p className="mt-2 text-xs text-[#999]">
                آخرین تغییرات انجام‌شده در پنل
              </p>
            </div>

            <div className="flex size-10 items-center justify-center rounded-xl bg-[#f5f4f1] text-[#777064]">
              <Clock3 size={19} />
            </div>
          </div>

          {activities.length === 0 ? (
            <div className="flex min-h-[210px] flex-col items-center justify-center text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#f5f4f1] text-[#aaa18f]">
                <FileText size={25} />
              </div>

              <p className="mt-4 text-sm font-medium text-[#555]">
                هنوز فعالیتی ثبت نشده است
              </p>

              <p className="mt-2 text-xs text-[#999]">
                پس از شروع مدیریت محتوا، فعالیت‌ها در این بخش نمایش داده
                می‌شوند.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 border-b border-[#f0eee9] pb-4"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-[#f5f4f1]">
                    <Activity size={17} />
                  </div>

                  <div>
                    <p className="text-sm">{activity.title}</p>
                    <p className="mt-1 text-xs text-[#999]">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Website Status */}
        <div className="rounded-2xl border border-[#eae7e0] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">وضعیت سیستم</h3>

            <ChartNoAxesCombined size={20} className="text-[#8f8a7c]" />
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-xs text-[#999]">وضعیت پنل مدیریت</p>

              <div className="mt-3 flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#b58d4b]" />
                <span className="text-sm font-medium">
                  رابط کاربری در حال توسعه
                </span>
              </div>
            </div>

            <div className="h-px bg-[#f0eee9]" />

            <div>
              <p className="text-xs text-[#999]">وضعیت پایگاه داده</p>

              <p className="mt-3 text-sm font-medium text-[#777]">
                هنوز متصل نشده است
              </p>
            </div>

            <div className="h-px bg-[#f0eee9]" />

            <div>
              <p className="text-xs text-[#999]">سیستم مدیریت محتوا</p>

              <p className="mt-3 text-sm font-medium text-[#777]">
                در انتظار پیاده‌سازی
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e1d8] pt-5">
        <p className="text-xs text-[#999]">Poya Mes Gilan — Admin Panel</p>

        <p className="text-xs text-[#999]">نسخه توسعه</p>
      </footer>
    </div>
  );
}
