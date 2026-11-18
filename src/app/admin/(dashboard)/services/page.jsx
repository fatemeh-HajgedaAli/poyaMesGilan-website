import Link from "next/link";

import ServicesTable from "@/components/admin/services/ServicesTable";
import { mockServices } from "@/features/service/service.mock";

export default function AdminServicesPage() {
  const activeCount = mockServices.filter((service) => service.isActive).length;

  const inactiveCount = mockServices.length - activeCount;

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">مدیریت خدمات</h1>

          <p className="mt-2 text-sm text-gray-500">
            مدیریت خدمات، اطلاعات فارسی و انگلیسی و جزئیات هر خدمت
          </p>
        </div>

        <Link
          href="/admin/services/create"
          className="inline-flex items-center
           justify-center rounded-lg  bg-dark px-4 py-2.5 text-sm
           !text-white transition hover:bg-sand hover:!text-dark"
        >
          + افزودن خدمت جدید
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="کل خدمات"
          value={mockServices.length}
          description="تعداد خدمات ثبت‌شده"
        />

        <StatCard
          title="خدمات فعال"
          value={activeCount}
          description="قابل نمایش در سایت"
        />

        <StatCard
          title="خدمات غیرفعال"
          value={inactiveCount}
          description="غیرفعال در پنل مدیریت"
        />
      </div>

      {/* Services Table */}
      <ServicesTable initialServices={mockServices} />
    </div>
  );
}

function StatCard({ title, value, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{title}</p>

      <p className="mt-3 text-3xl font-bold text-gray-900">{value}</p>

      <p className="mt-2 text-xs text-gray-400">{description}</p>
    </div>
  );
}
