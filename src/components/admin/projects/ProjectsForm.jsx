"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const emptyTranslation = {
  title: "",
  slug: "",
  description: "",
  detailSubtitle: "",
  detailDescription: "",
  status: "DRAFT",
};

const emptyFeature = () => ({
  id: `feature-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  sortOrder: 1,
  translations: [
    { locale: "FA", title: "", description: "" },
    { locale: "EN", title: "", description: "" },
  ],
});

function createInitialFormData(initialData) {
  if (!initialData) {
    return {
      icon: "",
      image: "",
      sortOrder: 1,
      isActive: true,
      translations: [
        { locale: "FA", ...emptyTranslation },
        { locale: "EN", ...emptyTranslation },
      ],
      features: [],
    };
  }

  return {
    ...initialData,
    translations: ["FA", "EN"].map((locale) => ({
      locale,
      ...emptyTranslation,
      ...initialData.translations.find((item) => item.locale === locale),
    })),
    features: (initialData.features || []).map((feature) => ({
      ...feature,
      translations: ["FA", "EN"].map((locale) => ({
        locale,
        title: "",
        description: "",
        ...feature.translations.find((item) => item.locale === locale),
      })),
    })),
  };
}

const inputClass =
  "w-full rounded-lg border border-[#e5ddcc] bg-white px-4 py-3 text-sm text-[#17221f] outline-none transition placeholder:text-[#9a9a91] focus:border-[#17221f] focus:ring-2 focus:ring-[#d9c9a6]/40";

const sectionClass =
  "rounded-xl border border-[#e5ddcc] bg-white p-5 shadow-[0_3px_14px_rgba(23,34,31,0.04)]";

const primaryButtonClass =
  "inline-flex items-center justify-center rounded-lg bg-[#17221f] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1c2229] disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButtonClass =
  "inline-flex items-center justify-center rounded-lg border border-[#d9c9a6] bg-white px-5 py-3 text-sm font-medium text-[#17221f] transition hover:bg-[#efe6d3]";

export default function ServicesForm({ mode = "create", initialData = null }) {
  const [formData, setFormData] = useState(() =>
    createInitialFormData(initialData),
  );

  const [activeLocale, setActiveLocale] = useState("FA");
  const [imageFile, setImageFile] = useState(null);
  const [iconFile, setIconFile] = useState(null);

  const [imagePreview, setImagePreview] = useState(initialData?.image || "");

  const [iconPreview, setIconPreview] = useState(initialData?.icon || "");

  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }

      if (iconPreview.startsWith("blob:")) {
        URL.revokeObjectURL(iconPreview);
      }
    };
  }, [imagePreview, iconPreview]);

  const currentTranslation = formData.translations.find(
    (item) => item.locale === activeLocale,
  );

  function updateTranslation(field, value) {
    setFormData((current) => ({
      ...current,
      translations: current.translations.map((item) =>
        item.locale === activeLocale ? { ...item, [field]: value } : item,
      ),
    }));

    setErrors((current) => ({
      ...current,
      [`${activeLocale}-${field}`]: "",
    }));
  }

  function updateGeneralField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleFileChange(event, type) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes =
      type === "icon"
        ? ["image/jpeg", "image/png", "image/webp", "image/svg+xml"]
        : ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("فرمت فایل انتخاب‌شده معتبر نیست.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("حجم فایل نباید بیشتر از ۵ مگابایت باشد.");
      event.target.value = "";
      return;
    }

    const preview = URL.createObjectURL(file);

    if (type === "image") {
      setImageFile(file);
      setImagePreview(preview);
    } else {
      setIconFile(file);
      setIconPreview(preview);
    }

    setMessage("");
  }

  function updateFeature(featureId, locale, field, value) {
    setFormData((current) => ({
      ...current,
      features: current.features.map((feature) =>
        feature.id === featureId
          ? {
              ...feature,
              translations: feature.translations.map((translation) =>
                translation.locale === locale
                  ? { ...translation, [field]: value }
                  : translation,
              ),
            }
          : feature,
      ),
    }));
  }

  function addFeature() {
    setFormData((current) => ({
      ...current,
      features: [
        ...current.features,
        {
          ...emptyFeature(),
          sortOrder: current.features.length + 1,
        },
      ],
    }));
  }

  function removeFeature(featureId) {
    setFormData((current) => ({
      ...current,
      features: current.features
        .filter((feature) => feature.id !== featureId)
        .map((feature, index) => ({
          ...feature,
          sortOrder: index + 1,
        })),
    }));
  }

  function validateForm() {
    const nextErrors = {};

    for (const locale of ["FA", "EN"]) {
      const translation = formData.translations.find(
        (item) => item.locale === locale,
      );

      if (!translation?.title.trim()) {
        nextErrors[`${locale}-title`] = "عنوان الزامی است.";
      }

      if (!translation?.slug.trim()) {
        nextErrors[`${locale}-slug`] = "Slug الزامی است.";
      }

      if (!translation?.description.trim()) {
        nextErrors[`${locale}-description`] = "توضیحات کوتاه الزامی است.";
      }
    }

    formData.features.forEach((feature, index) => {
      for (const locale of ["FA", "EN"]) {
        const translation = feature.translations.find(
          (item) => item.locale === locale,
        );

        if (!translation?.title.trim() || !translation?.description.trim()) {
          nextErrors[`feature-${index}-${locale}`] =
            `عنوان و توضیحات ویژگی شماره ${index + 1} در زبان ${
              locale === "FA" ? "فارسی" : "انگلیسی"
            } الزامی است.`;
        }
      }
    });

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!validateForm()) {
      setMessage("لطفاً فیلدهای ضروری را در هر دو زبان تکمیل کنید.");
      return;
    }

    const parsedOrder = Number(formData.sortOrder);

    if (!Number.isInteger(parsedOrder) || parsedOrder < 1) {
      setMessage("ترتیب نمایش باید عدد صحیح بزرگ‌تر از صفر باشد.");
      return;
    }

    const finalData = {
      ...formData,
      sortOrder: parsedOrder,
      imageFile,
      iconFile,
    };

    console.log("Service form data:", finalData);

    setMessage(
      mode === "create"
        ? "اطلاعات خدمت اعتبارسنجی شد. ذخیره نهایی هنوز پیاده‌سازی نشده است."
        : "اطلاعات ویرایش‌شده اعتبارسنجی شد. ذخیره نهایی هنوز پیاده‌سازی نشده است.",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#17221f]">
            {mode === "create" ? "افزودن خدمت جدید" : "ویرایش خدمت"}
          </h1>

          <p className="mt-2 text-sm text-[#747b75]">
            اطلاعات خدمت را در دو زبان فارسی و انگلیسی مدیریت کنید.
          </p>
        </div>

        <Link href="/admin/services" className={secondaryButtonClass}>
          بازگشت به خدمات
        </Link>
      </div>

      {/* Language Tabs */}
      <section className={sectionClass}>
        <div className="mb-6 flex gap-2 border-b border-[#e5ddcc] pb-4">
          {[
            { value: "FA", label: "فارسی" },
            { value: "EN", label: "English" },
          ].map((locale) => (
            <button
              key={locale.value}
              type="button"
              onClick={() => setActiveLocale(locale.value)}
              className={`rounded-lg px-6 py-2.5 text-sm font-medium transition ${
                activeLocale === locale.value
                  ? "bg-[#d9c9a6] text-[#17221f] shadow-sm"
                  : "bg-[#efe6d3] text-[#17221f] hover:bg-[#d9c9a6]"
              }`}
            >
              {locale.label}
            </button>
          ))}
        </div>

        <div className="space-y-5">
          <FormField label="عنوان خدمت" required>
            <input
              value={currentTranslation.title}
              onChange={(event) =>
                updateTranslation("title", event.target.value)
              }
              placeholder="عنوان خدمت را وارد کنید"
              className={inputClass}
            />
            <ErrorMessage message={errors[`${activeLocale}-title`]} />
          </FormField>

          <FormField label="Slug" required>
            <input
              dir="ltr"
              value={currentTranslation.slug}
              onChange={(event) =>
                updateTranslation("slug", event.target.value)
              }
              placeholder="service-slug"
              className={`${inputClass} text-left`}
            />
            <ErrorMessage message={errors[`${activeLocale}-slug`]} />
          </FormField>

          <FormField label="توضیحات کوتاه" required>
            <textarea
              rows={3}
              value={currentTranslation.description}
              onChange={(event) =>
                updateTranslation("description", event.target.value)
              }
              placeholder="توضیحات کوتاه خدمت"
              className={`${inputClass} resize-y`}
            />
            <ErrorMessage message={errors[`${activeLocale}-description`]} />
          </FormField>

          <FormField label="زیرعنوان صفحه جزئیات">
            <input
              value={currentTranslation.detailSubtitle}
              onChange={(event) =>
                updateTranslation("detailSubtitle", event.target.value)
              }
              placeholder="زیرعنوان صفحه جزئیات خدمت"
              className={inputClass}
            />
          </FormField>

          <FormField label="توضیحات کامل صفحه جزئیات">
            <textarea
              rows={5}
              value={currentTranslation.detailDescription}
              onChange={(event) =>
                updateTranslation("detailDescription", event.target.value)
              }
              placeholder="توضیحات کامل خدمت"
              className={`${inputClass} resize-y`}
            />
          </FormField>

          <FormField label="وضعیت انتشار">
            <select
              value={currentTranslation.status}
              onChange={(event) =>
                updateTranslation("status", event.target.value)
              }
              className={inputClass}
            >
              <option value="DRAFT">پیش‌نویس</option>
              <option value="PUBLISHED">منتشر شده</option>
            </select>
          </FormField>
        </div>
      </section>

      {/* General Information */}
      <section className={sectionClass}>
        <div className="mb-6 border-b border-[#e5ddcc] pb-4">
          <h2 className="font-semibold text-[#17221f]">اطلاعات عمومی خدمت</h2>
          <p className="mt-1 text-xs text-[#858b84]">
            تنظیمات عمومی و وضعیت نمایش خدمت
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="ترتیب نمایش">
            <input
              type="number"
              min="1"
              value={formData.sortOrder}
              onChange={(event) =>
                updateGeneralField("sortOrder", event.target.value)
              }
              className={inputClass}
            />
          </FormField>

          <FormField label="وضعیت فعالیت">
            <select
              value={formData.isActive ? "true" : "false"}
              onChange={(event) =>
                updateGeneralField("isActive", event.target.value === "true")
              }
              className={inputClass}
            >
              <option value="true">فعال</option>
              <option value="false">غیرفعال</option>
            </select>
          </FormField>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <FileField
            label="تصویر اصلی خدمت"
            preview={imagePreview}
            onChange={(event) => handleFileChange(event, "image")}
            accept="image/png,image/jpeg,image/webp"
          />

          <FileField
            label="آیکون خدمت"
            preview={iconPreview}
            onChange={(event) => handleFileChange(event, "icon")}
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
          />
        </div>
      </section>

      {/* Features */}
      <section className={sectionClass}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#e5ddcc] pb-4">
          <div>
            <h2 className="font-semibold text-[#17221f]">ویژگی‌های خدمت</h2>
            <p className="mt-1 text-xs text-[#858b84]">
              برای هر ویژگی، عنوان و توضیحات فارسی و انگلیسی وارد کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={addFeature}
            className={primaryButtonClass}
          >
            + افزودن ویژگی
          </button>
        </div>

        {formData.features.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#d9c9a6] bg-[#faf8f3] py-12 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#efe6d3] text-2xl text-[#17221f]">
              +
            </div>

            <p className="text-sm font-medium text-[#17221f]">
              هنوز ویژگی‌ای اضافه نشده است.
            </p>

            <p className="mt-2 text-xs text-[#858b84]">
              برای اضافه کردن ویژگی جدید از دکمه بالا استفاده کنید.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {formData.features.map((feature, index) => (
              <div
                key={feature.id}
                className="rounded-xl border border-[#e5ddcc] bg-[#faf8f3] p-4"
              >
                <div className="mb-5 flex items-center justify-between border-b border-[#e5ddcc] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d9c9a6] text-sm font-bold text-[#17221f]">
                      {index + 1}
                    </span>

                    <h3 className="text-sm font-semibold text-[#17221f]">
                      ویژگی شماره {index + 1}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFeature(feature.id)}
                    className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                  >
                    حذف ویژگی
                  </button>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  {["FA", "EN"].map((locale) => {
                    const translation = feature.translations.find(
                      (item) => item.locale === locale,
                    );

                    return (
                      <div
                        key={locale}
                        className="space-y-4 rounded-lg border border-[#e5ddcc] bg-white p-4"
                      >
                        <h4 className="border-b border-[#e5ddcc] pb-3 text-sm font-semibold text-[#17221f]">
                          {locale === "FA"
                            ? "اطلاعات فارسی"
                            : "English Information"}
                        </h4>

                        <FormField label="عنوان ویژگی" required>
                          <input
                            value={translation.title}
                            onChange={(event) =>
                              updateFeature(
                                feature.id,
                                locale,
                                "title",
                                event.target.value,
                              )
                            }
                            placeholder={
                              locale === "FA" ? "عنوان ویژگی" : "Feature title"
                            }
                            className={inputClass}
                          />
                        </FormField>

                        <FormField label="توضیحات ویژگی" required>
                          <textarea
                            rows={3}
                            value={translation.description}
                            onChange={(event) =>
                              updateFeature(
                                feature.id,
                                locale,
                                "description",
                                event.target.value,
                              )
                            }
                            placeholder={
                              locale === "FA"
                                ? "توضیحات ویژگی"
                                : "Feature description"
                            }
                            className={`${inputClass} resize-y`}
                          />
                        </FormField>

                        <ErrorMessage
                          message={errors[`feature-${index}-${locale}`]}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Feedback */}
      {message && (
        <div
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            Object.keys(errors).length > 0
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-[#d9c9a6] bg-[#efe6d3] text-[#17221f]"
          }`}
        >
          {message}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 rounded-xl border border-[#e5ddcc] bg-white p-5">
        <Link href="/admin/services" className={secondaryButtonClass}>
          انصراف
        </Link>

        <button type="submit" className={primaryButtonClass}>
          {mode === "create" ? "بررسی و ثبت خدمت" : "بررسی و ذخیره تغییرات"}
        </button>
      </div>
    </form>
  );
}

function FormField({ label, required = false, children }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#17221f]">
        {label}
        {required && <span className="mr-1 text-red-500">*</span>}
      </label>

      {children}
    </div>
  );
}

function ErrorMessage({ message }) {
  if (!message) return null;

  return <p className="text-xs text-red-600">{message}</p>;
}

function FileField({ label, preview, onChange, accept }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-[#17221f]">{label}</p>

      <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#d9c9a6] bg-[#faf8f3] p-5 transition hover:border-[#17221f] hover:bg-[#efe6d3]">
        {preview ? (
          <img
            src={preview}
            alt={label}
            className="mb-4 max-h-28 max-w-full rounded-lg object-contain"
          />
        ) : (
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#efe6d3] text-2xl text-[#17221f]">
            +
          </span>
        )}

        <span className="text-xs font-medium text-[#17221f]">
          {preview ? "برای تغییر فایل کلیک کنید" : "برای انتخاب فایل کلیک کنید"}
        </span>

        <input
          type="file"
          accept={accept}
          onChange={onChange}
          className="hidden"
        />
      </label>

      <p className="text-xs text-[#858b84]">
        فرمت‌های مجاز: JPG، PNG، WebP و برای آیکون SVG
        <span className="mx-1">·</span>
        حداکثر ۵ مگابایت
      </p>
    </div>
  );
}
