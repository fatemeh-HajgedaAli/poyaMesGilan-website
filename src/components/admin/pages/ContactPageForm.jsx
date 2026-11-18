
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveContactPageAction } from "@/app/admin/actions.js";

const SOCIAL_FIELDS = [
  { key: "instagram", label: "اینستاگرام", placeholder: "https://instagram.com/..." },
  { key: "telegram", label: "تلگرام", placeholder: "https://t.me/..." },
  { key: "whatsapp", label: "واتساپ", placeholder: "https://wa.me/..." },
  { key: "bale", label: "بله", placeholder: "https://ble.ir/..." },
];

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#b89b68] focus:ring-2 focus:ring-[#b89b68]/10";

function createInitialSocials(initialData) {
  return Object.fromEntries(
    SOCIAL_FIELDS.map(({ key }, index) => {
      const existing = initialData?.socials?.[key];

      return [
        key,
        {
          url: typeof existing === "string" ? existing : existing?.url || "",
          icon: typeof existing === "object" ? existing?.icon || "" : "",
          isActive:
            typeof existing === "object"
              ? existing?.isActive ?? true
              : true,
          sortOrder:
            typeof existing === "object"
              ? existing?.sortOrder ?? index + 1
              : index + 1,
        },
      ];
    }),
  );
}

export default function ContactPageForm({ initialData }) {
  const router = useRouter();

  const [form, setForm] = useState(() => ({
    phone: initialData?.phone || "",
    email: initialData?.email || "",
    address: initialData?.address || "",
    workingHours: initialData?.workingHours || "",
    socials: createInitialSocials(initialData),
  }));

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState({});
  const [message, setMessage] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSocialChange(key, field, value) {
    setForm((previous) => ({
      ...previous,
      socials: {
        ...previous.socials,
        [key]: {
          ...previous.socials[key],
          [field]: value,
        },
      },
    }));
  }

  async function handleIconUpload(key, file) {
    if (!file) return;

    setMessage(null);

    setUploading((previous) => ({
      ...previous,
      [key]: true,
    }));

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch(
        "/api/admin/contact/socials/upload",
        {
          method: "POST",
          body,
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "آپلود آیکون انجام نشد.");
      }

      handleSocialChange(key, "icon", result.url);

      setMessage({
        type: "success",
        text: `آیکون ${SOCIAL_FIELDS.find((item) => item.key === key)?.label} آپلود شد.`,
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "خطا در آپلود تصویر.",
      });
    } finally {
      setUploading((previous) => ({
        ...previous,
        [key]: false,
      }));
    }
  }

  function removeIcon(key) {
    handleSocialChange(key, "icon", "");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage(null);

    try {
      const result = await saveContactPageAction(form);

      setMessage({
        type: result.success ? "success" : "error",
        text: result.message,
      });

      if (result.success) {
        router.refresh();
      }
    } catch {
      setMessage({
        type: "error",
        text: "خطا در ارتباط با سرور. دوباره تلاش کنید.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir="rtl" className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          مدیریت صفحه تماس با ما
        </h1>

        <p className="mt-2 text-sm leading-7 text-slate-500">
          اطلاعات تماس و تنظیمات شبکه‌های اجتماعی شرکت را مدیریت کنید.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <section className="space-y-5">
          <h2 className="border-b border-slate-100 pb-4 text-lg font-bold text-slate-800">
            اطلاعات اصلی
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="شماره تماس"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="013xxxxxxxx"
              type="tel"
            />

            <Field
              label="ایمیل"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="info@example.com"
              type="email"
            />

            <Field
              label="آدرس"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="آدرس دفتر مرکزی شرکت"
            />

            <Field
              label="ساعات کاری"
              name="workingHours"
              value={form.workingHours}
              onChange={handleChange}
              placeholder="شنبه تا چهارشنبه، ۸ تا ۱۶"
            />
          </div>
        </section>

        <section className="space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-800">
              مدیریت شبکه‌های اجتماعی
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              لینک، تصویر، وضعیت نمایش و ترتیب هر آیکون را مشخص کنید.
            </p>
          </div>

          <div className="space-y-5">
            {SOCIAL_FIELDS.map((item) => {
              const social = form.socials[item.key];

              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-slate-200 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-bold text-slate-800">
                      {item.label}
                    </h3>

                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={social.isActive}
                        onChange={(event) =>
                          handleSocialChange(
                            item.key,
                            "isActive",
                            event.target.checked,
                          )
                        }
                        className="h-4 w-4 accent-[#a88b59]"
                      />
                      نمایش آیکون
                    </label>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">
                    <div className="space-y-4">
                      <Field
                        label="لینک شبکه اجتماعی"
                        value={social.url}
                        onChange={(event) =>
                          handleSocialChange(
                            item.key,
                            "url",
                            event.target.value,
                          )
                        }
                        placeholder={item.placeholder}
                        type="url"
                      />

                      <Field
                        label="ترتیب نمایش"
                        value={String(social.sortOrder)}
                        onChange={(event) =>
                          handleSocialChange(
                            item.key,
                            "sortOrder",
                            event.target.value === ""
                              ? ""
                              : Number(event.target.value),
                          )
                        }
                        type="number"
                        min="1"
                      />
                    </div>

                    <div className="flex flex-col items-center gap-3">
                      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50">
                        {social.icon ? (
                          <Image
                            src={social.icon}
                            alt={`آیکون ${item.label}`}
                            width={64}
                            height={64}
                            unoptimized
                            className="h-16 w-16 object-contain"
                          />
                        ) : (
                          <span className="text-xs text-slate-400">
                            آیکون پیش‌فرض
                          </span>
                        )}
                      </div>

                      <label className="cursor-pointer rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-200">
                        {uploading[item.key]
                          ? "در حال آپلود..."
                          : "انتخاب تصویر"}

                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          disabled={uploading[item.key]}
                          onChange={(event) => {
                            const file = event.target.files?.[0];

                            handleIconUpload(item.key, file);

                            event.target.value = "";
                          }}
                          className="hidden"
                        />
                      </label>

                      {social.icon && (
                        <button
                          type="button"
                          onClick={() => removeIcon(item.key)}
                          className="text-xs text-red-600 transition hover:text-red-700"
                        >
                          حذف تصویر
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-400">
                    حداکثر حجم تصویر ۲ مگابایت است. فرمت‌های PNG، JPG و WebP مجاز هستند.
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {message && (
          <div
            role="status"
            className={`rounded-xl px-4 py-3 text-sm ${
              message.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="flex justify-start border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={loading || Object.values(uploading).some(Boolean)}
            className="rounded-xl bg-[#a88b59] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#927649] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-700">
        {label}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        className={INPUT_CLASS}
      />
    </label>
  );
}
