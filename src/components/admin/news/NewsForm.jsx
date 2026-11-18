"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Languages,
  Save,
  Search,
  FileText,
  CalendarDays,
  ImagePlus,
} from "lucide-react";

import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";

import persian from "react-date-object/calendars/persian";
import gregorian from "react-date-object/calendars/gregorian";

import persian_fa from "react-date-object/locales/persian_fa";
import gregorian_en from "react-date-object/locales/gregorian_en";

import { mockNews } from "@/features/news/news.mock";
import CoverImageUpload from "@/components/admin/news/CoverImageUpload";

const initialTranslation = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  seoTitle: "",
  seoDescription: "",
  status: "DRAFT",
  publishedAt: "",
};

const localeLabels = {
  FA: "فارسی",
  EN: "English",
};

const statusLabels = {
  DRAFT: "پیش‌نویس",
  PUBLISHED: "منتشر شده",
  ARCHIVED: "بایگانی شده",
};

function normalizePublishedAt(value) {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

function getInitialTranslation(initialData, locale) {
  const translation = initialData?.translations?.find(
    (item) => item.locale === locale,
  );

  return {
    ...initialTranslation,
    ...(translation || {}),
    publishedAt: normalizePublishedAt(translation?.publishedAt),
  };
}

export default function NewsForm({ initialData = null, mode = "create" }) {
  const [activeLocale, setActiveLocale] = useState("FA");

  const [translations, setTranslations] = useState(() => ({
    FA: getInitialTranslation(initialData, "FA"),
    EN: getInitialTranslation(initialData, "EN"),
  }));

  const [coverImage, setCoverImage] = useState(initialData?.coverImage || "");

  const [coverImageFile, setCoverImageFile] = useState(null);

  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({
    FA: {},
    EN: {},
  });

  const isEditMode = mode === "edit";
  const currentTranslation = translations[activeLocale];
  const isPersian = activeLocale === "FA";

  const activeCalendar = isPersian ? persian : gregorian;
  const activeCalendarLocale = isPersian ? persian_fa : gregorian_en;

  const datePickerValue = currentTranslation.publishedAt
    ? new DateObject({
        date: new Date(currentTranslation.publishedAt),
        calendar: activeCalendar,
        locale: activeCalendarLocale,
      })
    : "";

  function updateField(field, value) {
    setTranslations((previous) => ({
      ...previous,
      [activeLocale]: {
        ...previous[activeLocale],
        [field]: value,
      },
    }));

    setErrors((previous) => ({
      ...previous,
      [activeLocale]: {
        ...previous[activeLocale],
        [field]: "",
      },
    }));

    setMessage("");
  }

  function validateForm() {
    const nextErrors = {
      FA: {},
      EN: {},
    };

    for (const locale of ["FA", "EN"]) {
      const translation = translations[locale];

      if (!translation.title.trim()) {
        nextErrors[locale].title = "عنوان خبر الزامی است.";
      }

      if (!translation.slug.trim()) {
        nextErrors[locale].slug = "نامک خبر الزامی است.";
      } else {
        const normalizedSlug = translation.slug.trim().toLowerCase();

        const duplicateSlug = mockNews.some((news) => {
          if (news.id === initialData?.id) return false;

          return news.translations.some(
            (item) =>
              item.locale === locale &&
              item.slug.trim().toLowerCase() === normalizedSlug,
          );
        });

        if (duplicateSlug) {
          nextErrors[locale].slug =
            "این نامک قبلاً برای این زبان استفاده شده است.";
        }
      }

      if (!translation.content.trim()) {
        nextErrors[locale].content = "متن کامل خبر الزامی است.";
      }

      if (translation.status === "PUBLISHED" && !translation.publishedAt) {
        nextErrors[locale].publishedAt =
          "برای انتشار خبر، تاریخ و ساعت الزامی است.";
      }
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const nextErrors = validateForm();

    setErrors(nextErrors);

    const firstInvalidLocale = ["FA", "EN"].find(
      (locale) => Object.keys(nextErrors[locale]).length > 0,
    );

    if (firstInvalidLocale) {
      setActiveLocale(firstInvalidLocale);
      setMessage("لطفاً خطاهای مشخص‌شده را برطرف کنید.");
      return;
    }

    try {
      let uploadedImageUrl = coverImage;

      // Upload selected image
      if (coverImageFile) {
        setMessage("در حال آپلود تصویر...");

        const formData = new FormData();
        formData.append("file", coverImageFile);

        const response = await fetch("/api/admin/news/upload", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "آپلود تصویر با خطا مواجه شد.");
        }

        uploadedImageUrl = result.url;

        setCoverImage(uploadedImageUrl);
        setCoverImageFile(null);
      }

      setMessage(
        uploadedImageUrl
          ? "تصویر با موفقیت روی سرور ذخیره شد. اعتبارسنجی اطلاعات خبر نیز انجام شد. ذخیره اطلاعات خبر در دیتابیس هنوز پیاده‌سازی نشده است."
          : "اعتبارسنجی اطلاعات خبر انجام شد. ذخیره واقعی پس از اتصال دیتابیس پیاده‌سازی می‌شود.",
      );
    } catch (error) {
      console.error("News form submission failed:", error);

      setMessage(error.message || "در آپلود تصویر خطایی رخ داد.");
    }
  }

  function renderFieldError(field) {
    const error = errors[activeLocale][field];

    if (!error) return null;

    return (
      <p className="mt-2 text-xs leading-6 text-red-600" role="alert">
        {error}
      </p>
    );
  }

  return (
    <div className="space-y-8" dir="rtl">
      {/* Page heading */}
      <div className="space-y-4">
        <nav
          aria-label="مسیر صفحه"
          className="flex flex-wrap items-center gap-2 text-xs text-[#999]"
        >
          <Link href="/admin" className="transition hover:text-[#8f7650]">
            مدیریت محتوا
          </Link>

          <span>/</span>

          <Link href="/admin/news" className="transition hover:text-[#8f7650]">
            اخبار
          </Link>

          <span>/</span>

          <span className="font-medium text-[#3b3f43]">
            {isEditMode ? "ویرایش خبر" : "ایجاد خبر جدید"}
          </span>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/news"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e7e5df] bg-white text-[#555] transition hover:bg-[#f5f4f1]"
              aria-label="بازگشت به اخبار"
            >
              <ArrowRight size={19} />
            </Link>

            <div>
              <h1 className="text-xl font-bold text-[#30343a] sm:text-2xl">
                {isEditMode ? "ویرایش خبر" : "ایجاد خبر جدید"}
              </h1>

              <p className="mt-1 text-sm text-[#929292]">
                {isEditMode
                  ? "اطلاعات و محتوای خبر را ویرایش کنید."
                  : "اطلاعات و محتوای خبر جدید را وارد کنید."}
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-[#f2eee5] px-3 py-2 text-xs font-medium text-[#9b8153]">
            حالت آزمایشی
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Languages */}
        <section className="rounded-2xl border border-[#eae8e2] bg-white p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Languages size={19} className="text-[#a58b60]" />
              <h2 className="font-bold text-[#34383d]">زبان‌های خبر</h2>
            </div>

            <span className="rounded-lg bg-[#f2eee5] px-3 py-2 text-xs font-medium text-[#8c754d]">
              هر دو زبان الزامی هستند
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {Object.entries(localeLabels).map(([locale, label]) => (
              <button
                key={locale}
                type="button"
                onClick={() => {
                  setActiveLocale(locale);
                  setMessage("");
                }}
                className={`rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  activeLocale === locale
                    ? "border-[#b59a6b] bg-[#f8f5ef] text-[#8c754d]"
                    : "border-[#e8e8e8] bg-white text-[#777] hover:border-[#cbb995]"
                }`}
              >
                {label}

                {Object.keys(errors[locale]).length > 0 && (
                  <span className="mr-2 text-red-600">!</span>
                )}

                {Object.keys(errors[locale]).length === 0 &&
                  activeLocale === locale && <span className="mr-2">✓</span>}
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs leading-6 text-[#999]">
            اطلاعات فارسی و انگلیسی را جداگانه وارد کنید. برای تکمیل خبر، عنوان،
            نامک و متن هر دو زبان الزامی است.
          </p>
        </section>

        {/* News content */}
        <section className="rounded-2xl border border-[#eae8e2] bg-white p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-2">
            <FileText size={19} className="text-[#a58b60]" />

            <h2 className="font-bold text-[#34383d]">محتوای خبر</h2>

            <span className="text-xs text-[#999]">
              ({localeLabels[activeLocale]})
            </span>
          </div>

          <div className="space-y-5">
            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                عنوان خبر *
              </label>

              <input
                maxLength={200}
                value={currentTranslation.title}
                onChange={(event) => updateField("title", event.target.value)}
                placeholder={
                  isPersian ? "عنوان خبر را وارد کنید" : "Enter news title"
                }
                aria-invalid={Boolean(errors[activeLocale].title)}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[#ad956d] ${
                  errors[activeLocale].title
                    ? "border-red-400"
                    : "border-[#e7e5df]"
                }`}
              />

              {renderFieldError("title")}
            </div>

            {/* Slug */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                نامک (Slug) *
              </label>

              <input
                maxLength={191}
                dir="ltr"
                value={currentTranslation.slug}
                onChange={(event) => updateField("slug", event.target.value)}
                placeholder="news-title"
                aria-invalid={Boolean(errors[activeLocale].slug)}
                className={`w-full rounded-xl border px-4 py-3 text-left text-sm outline-none transition focus:border-[#ad956d] ${
                  errors[activeLocale].slug
                    ? "border-red-400"
                    : "border-[#e7e5df]"
                }`}
              />

              {renderFieldError("slug")}

              <p className="mt-2 text-xs text-[#aaa]">
                نامک باید برای هر زبان یکتا باشد.
              </p>
            </div>

            {/* Excerpt */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                خلاصه خبر
              </label>

              <textarea
                rows={3}
                maxLength={65535}
                value={currentTranslation.excerpt}
                onChange={(event) => updateField("excerpt", event.target.value)}
                placeholder={
                  isPersian
                    ? "خلاصه کوتاهی از خبر..."
                    : "A short summary of the news..."
                }
                className="w-full resize-y rounded-xl border border-[#e7e5df] px-4 py-3 text-sm outline-none transition focus:border-[#ad956d]"
              />
            </div>

            {/* Content */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                متن کامل خبر *
              </label>

              <textarea
                rows={12}
                value={currentTranslation.content}
                onChange={(event) => updateField("content", event.target.value)}
                placeholder={
                  isPersian
                    ? "متن کامل خبر را وارد کنید..."
                    : "Enter the full news content..."
                }
                aria-invalid={Boolean(errors[activeLocale].content)}
                className={`w-full resize-y rounded-xl border px-4 py-3 text-sm leading-8 outline-none transition focus:border-[#ad956d] ${
                  errors[activeLocale].content
                    ? "border-red-400"
                    : "border-[#e7e5df]"
                }`}
              />

              {renderFieldError("content")}
            </div>
          </div>
        </section>

        {/* Cover image */}
        <section className="rounded-2xl border border-[#eae8e2] bg-white p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-2">
            <ImagePlus size={19} className="text-[#a58b60]" />
            <h2 className="font-bold text-[#34383d]">تصویر شاخص خبر</h2>
          </div>

          <CoverImageUpload
            initialImage={coverImage}
            onChange={(file) => {
              setCoverImageFile(file);

              if (file === null) {
                setCoverImage("");
              }
            }}
          />

          <p className="mt-3 text-xs leading-6 text-[#999]">
            فرمت‌های مجاز: JPG، PNG و WebP. حداکثر حجم فایل ۵ مگابایت است.
          </p>
        </section>

        {/* Publication settings */}
        <section className="rounded-2xl border border-[#eae8e2] bg-white p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-2">
            <CalendarDays size={19} className="text-[#a58b60]" />
            <h2 className="font-bold text-[#34383d]">تنظیمات انتشار</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Publication status */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                وضعیت انتشار ({localeLabels[activeLocale]})
              </label>

              <select
                value={currentTranslation.status}
                onChange={(event) => updateField("status", event.target.value)}
                className="w-full rounded-xl border border-[#e7e5df] bg-white px-4 py-3 text-sm outline-none focus:border-[#ad956d]"
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Publication date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                تاریخ و ساعت انتشار ({localeLabels[activeLocale]})
              </label>

              <DatePicker
                value={datePickerValue}
                onChange={(date) =>
                  updateField(
                    "publishedAt",
                    date ? date.toDate().toISOString() : "",
                  )
                }
                calendar={activeCalendar}
                locale={activeCalendarLocale}
                format="YYYY/MM/DD HH:mm"
                timePicker
                disabled={currentTranslation.status !== "PUBLISHED"}
                inputClass={`w-full rounded-xl border border-[#e7e5df] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#ad956d] ${
                  currentTranslation.status !== "PUBLISHED"
                    ? "cursor-not-allowed bg-[#f5f5f5] text-[#aaa]"
                    : ""
                }`}
                placeholder={
                  isPersian
                    ? "انتخاب تاریخ و ساعت شمسی"
                    : "Select Gregorian date and time"
                }
              />

              {renderFieldError("publishedAt")}

              <p className="mt-2 text-xs leading-6 text-[#aaa]">
                {isPersian
                  ? "تاریخ با تقویم شمسی و ساعت به‌صورت دستی انتخاب می‌شود."
                  : "Select the Gregorian date and time manually."}
              </p>
            </div>
          </div>
        </section>

        {/* SEO */}
        <section className="rounded-2xl border border-[#eae8e2] bg-white p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-2">
            <Search size={19} className="text-[#a58b60]" />
            <h2 className="font-bold text-[#34383d]">تنظیمات SEO</h2>
          </div>

          <div className="space-y-5">
            {/* SEO title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                عنوان سئو
              </label>

              <input
                maxLength={160}
                value={currentTranslation.seoTitle}
                onChange={(event) =>
                  updateField("seoTitle", event.target.value)
                }
                placeholder={
                  isPersian ? "عنوان مناسب برای موتورهای جستجو" : "SEO title"
                }
                className="w-full rounded-xl border border-[#e7e5df] px-4 py-3 text-sm outline-none focus:border-[#ad956d]"
              />

              <p className="mt-1 text-left text-xs text-[#aaa]" dir="ltr">
                {currentTranslation.seoTitle.length}/160
              </p>
            </div>

            {/* SEO description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#555]">
                توضیحات سئو
              </label>

              <textarea
                rows={3}
                maxLength={320}
                value={currentTranslation.seoDescription}
                onChange={(event) =>
                  updateField("seoDescription", event.target.value)
                }
                placeholder={
                  isPersian
                    ? "توضیح مختصر درباره محتوای خبر..."
                    : "A short description of the news..."
                }
                className="w-full resize-y rounded-xl border border-[#e7e5df] px-4 py-3 text-sm outline-none focus:border-[#ad956d]"
              />

              <p className="mt-1 text-left text-xs text-[#aaa]" dir="ltr">
                {currentTranslation.seoDescription.length}/320
              </p>
            </div>
          </div>
        </section>

        {/* Validation message */}
        {message && (
          <div
            role="status"
            className="rounded-xl border border-[#e8dfcc] bg-[#faf7f0] p-4 text-sm leading-7 text-[#806b46]"
          >
            {message}
          </div>
        )}

        {/* Form actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/news"
            className="rounded-xl border border-[#e7e5df] bg-white px-5 py-3 text-sm text-[#666] transition hover:bg-[#f7f6f3]"
          >
            انصراف
          </Link>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#3d4246] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#272c30]"
          >
            <Save size={17} />
            {isEditMode ? "بررسی تغییرات" : "بررسی و آماده‌سازی"}
          </button>
        </div>
      </form>
    </div>
  );
}
