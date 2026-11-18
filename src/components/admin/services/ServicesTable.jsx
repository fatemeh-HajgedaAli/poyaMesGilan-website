"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const inputClass =
  "w-16 rounded-md border border-sand bg-white px-2 py-1.5 text-center text-sm text-dark outline-none transition focus:border-dark focus:ring-2 focus:ring-sand/40";

function StatusBadge({ status }) {
  const isPublished = status === "PUBLISHED";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        isPublished ? "bg-sand text-dark" : "bg-sand-light text-[#665b43]"
      }`}
    >
      {isPublished ? "منتشر شده" : "پیش‌نویس"}
    </span>
  );
}

export default function ServicesTable({ initialServices = [] }) {
  const [services, setServices] = useState(initialServices);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [orderValue, setOrderValue] = useState("");

  function toggleActive(id) {
    setServices((current) =>
      current.map((service) =>
        service.id === id
          ? { ...service, isActive: !service.isActive }
          : service,
      ),
    );
  }

  function deleteService(id) {
    const confirmed = window.confirm(
      "آیا از حذف این خدمت از لیست مطمئن هستید؟",
    );

    if (!confirmed) return;

    setServices((current) => current.filter((service) => service.id !== id));
  }

  function startEditingOrder(service) {
    setEditingOrderId(service.id);
    setOrderValue(String(service.sortOrder));
  }

  function saveOrder(id) {
    const parsedOrder = Number(orderValue);

    if (!Number.isInteger(parsedOrder) || parsedOrder < 1) {
      window.alert("ترتیب نمایش باید یک عدد صحیح بزرگ‌تر از صفر باشد.");
      return;
    }

    setServices((current) =>
      current
        .map((service) =>
          service.id === id ? { ...service, sortOrder: parsedOrder } : service,
        )
        .sort((a, b) => a.sortOrder - b.sortOrder),
    );

    setEditingOrderId(null);
    setOrderValue("");
  }

  const sortedServices = [...services].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  if (sortedServices.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-sand bg-white px-6 py-16 text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-sand-light text-2xl text-dark">
          +
        </div>

        <p className="text-sm font-medium text-dark">
          هنوز خدمتی ثبت نشده است.
        </p>

        <Link
          href="/admin/services/create"
          className="mt-4 inline-flex rounded-lg bg-dark px-5 py-2.5 text-sm font-medium text-white transition hover:bg-dark-2"
        >
          افزودن اولین خدمت
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-sand bg-white shadow-[0_3px_14px_rgba(23,34,31,0.04)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand px-5 py-4">
        <div>
          <h2 className="font-semibold text-dark">لیست خدمات</h2>

          <p className="mt-1 text-xs text-[#747b75]">
            {services.length} خدمت ثبت شده است
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-right text-sm">
          <thead className="bg-sand-light text-xs text-dark">
            <tr>
              <th className="px-5 py-4 font-semibold">خدمت</th>
              <th className="px-5 py-4 font-semibold">وضعیت فارسی</th>
              <th className="px-5 py-4 font-semibold">وضعیت انگلیسی</th>
              <th className="px-5 py-4 font-semibold">ترتیب</th>
              <th className="px-5 py-4 font-semibold">وضعیت نمایش</th>
              <th className="px-5 py-4 font-semibold">عملیات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-sand-light">
            {sortedServices.map((service) => {
              const fa = service.translations.find(
                (item) => item.locale === "FA",
              );

              const en = service.translations.find(
                (item) => item.locale === "EN",
              );

              return (
                <tr
                  key={service.id}
                  className="transition hover:bg-sand-light/40"
                >
                  {/* Service */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-sand bg-sand-light">
                        {service.image && (
                          <Image
                            src={service.image}
                            alt={fa?.title || "Service"}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="font-medium text-dark">
                          {fa?.title || "بدون عنوان"}
                        </p>

                        <p
                          dir="ltr"
                          className="mt-1 text-left text-xs text-[#858b84]"
                        >
                          {en?.title || "No English title"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Persian Status */}
                  <td className="px-5 py-4">
                    <StatusBadge status={fa?.status} />
                  </td>

                  {/* English Status */}
                  <td className="px-5 py-4">
                    <StatusBadge status={en?.status} />
                  </td>

                  {/* Sort Order */}
                  <td className="px-5 py-4">
                    {editingOrderId === service.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="1"
                          value={orderValue}
                          onChange={(event) =>
                            setOrderValue(event.target.value)
                          }
                          className={inputClass}
                        />

                        <button
                          type="button"
                          onClick={() => saveOrder(service.id)}
                          className="text-xs font-semibold text-dark transition hover:text-dark-2"
                        >
                          ذخیره
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingOrderId(null);
                            setOrderValue("");
                          }}
                          className="text-xs text-[#858b84] transition hover:text-dark"
                        >
                          لغو
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEditingOrder(service)}
                        className="rounded-md bg-sand-light px-3 py-1.5 text-xs font-medium text-dark transition hover:bg-sand"
                      >
                        {service.sortOrder} · ویرایش
                      </button>
                    )}
                  </td>

                  {/* Active Status */}
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleActive(service.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        service.isActive
                          ? "bg-sand text-dark hover:bg-sand-light"
                          : "bg-[#f1f1ed] text-[#747b75] hover:bg-sand-light"
                      }`}
                    >
                      {service.isActive ? "فعال" : "غیرفعال"}
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/services/${service.id}/edit`}
                        className="text-xs font-medium text-dark transition hover:text-dark-2 hover:underline"
                      >
                        ویرایش
                      </Link>

                      <button
                        type="button"
                        onClick={() => deleteService(service.id)}
                        className="text-xs font-medium text-red-600 transition hover:text-red-800"
                      >
                        حذف
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="border-t border-sand-light px-5 py-3">
        <p className="text-xs text-[#858b84]">
          تغییرات این جدول موقت هستند و با بارگذاری مجدد صفحه بازنشانی می‌شوند.
        </p>
      </div>
    </div>
  );
}
