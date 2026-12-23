"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveAboutPageAction } from "@/app/admin/actions.js";

const LOCALES = ["fa", "en"];

const createEmptyStat = (sortOrder = 1) => ({
  id: `stat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  value: "",
  label: {
    fa: "",
    en: "",
  },
  sortOrder,
});

function createInitialFormData(initialData) {
  if (!initialData) {
    return {
      company: {
        name: { fa: "", en: "" },
        tagline: { fa: "", en: "" },
      },
      content: {
        title: { fa: "", en: "" },
        description: { fa: "", en: "" },
        companyDescription: { fa: "", en: "" },
        image: "",
        imageAlt: { fa: "", en: "" },
        imageCaption: { fa: "", en: "" },
      },
      stats: {
        title: { fa: "", en: "" },
        items: [],
      },
    };
  }

  return {
    company: {
      name: { fa: "", en: "", ...initialData.company?.name },
      tagline: { fa: "", en: "", ...initialData.company?.tagline },
    },
    content: {
      title: { fa: "", en: "", ...initialData.content?.title },
      description: {
        fa: "",
        en: "",
        ...initialData.content?.description,
      },
      companyDescription: {
        fa: "",
        en: "",
        ...initialData.content?.companyDescription,
      },
      image: initialData.content?.image || "",
      imageAlt: {
        fa: "",
        en: "",
        ...initialData.content?.imageAlt,
      },
      imageCaption: {
        fa: "",
        en: "",
        ...initialData.content?.imageCaption,
      },
    },
    stats: {
      title: {
        fa: "",
        en: "",
        ...initialData.stats?.title,
      },
      items: (initialData.stats?.items || []).map((item) => ({
        ...item,
        label: {
          fa: "",
          en: "",
          ...item.label,
        },
      })),
    },
  };
}

export default function AboutPageForm({ initialData = null }) {
  const router = useRouter();

  const [formData, setFormData] = useState(() =>
    createInitialFormData(initialData),
  );

  const [activeLocale, setActiveLocale] = useState("fa");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    initialData?.content?.image || "",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  function updateNestedField(section, field, value) {
    setFormData((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: {
          ...current[section][field],
          [activeLocale]: value,
        },
      },
    }));
  }

  function updateImageField(field, value) {
    setFormData((current) => ({
      ...current,
      content: {
        ...current.content,
        [field]: {
          ...current.content[field],
          [activeLocale]: value,
        },
      },
    }));
  }

  function updateImageUrl(value) {
    setFormData((current) => ({
      ...current,
      content: {
        ...current.content,
        image: value,
      },
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("فرمت تصویر معتبر نیست. فقط JPG، PNG و WebP مجاز هستند.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
      event.target.value = "";
      return;
    }

    const preview = URL.createObjectURL(file);

    setImageFile(file);
    setImagePreview(preview);
    setMessage("");
  }

  function updateStatsTitle(value) {
    updateNestedField("stats", "title", value);
  }

  function addStat() {
    setFormData((current) => ({
      ...current,
      stats: {
        ...current.stats,
        items: [
          ...current.stats.items,
          createEmptyStat(current.stats.items.length + 1),
        ],
      },
    }));
  }

  function updateStat(statId, field, value) {
    setFormData((current) => ({
      ...current,
      stats: {
        ...current.stats,
        items: current.stats.items.map((item) =>
          item.id === statId ? { ...item, [field]: value } : item,
        ),
      },
    }));
  }

  function updateStatLabel(statId, locale, value) {
    setFormData((current) => ({
      ...current,
      stats: {
        ...current.stats,
        items: current.stats.items.map((item) =>
          item.id === statId
            ? {
                ...item,
                label: {
                  ...item.label,
                  [locale]: value,
                },
              }
            : item,
        ),
      },
    }));
  }

  function removeStat(statId) {
    setFormData((current) => ({
      ...current,
      stats: {
        ...current.stats,
        items: current.stats.items
          .filter((item) => item.id !== statId)
          .map((item, index) => ({
            ...item,
            sortOrder: index + 1,
          })),
      },
    }));
  }

  function validateForm() {
    const nextErrors = {};

    for (const locale of LOCALES) {
      const languageName = locale === "fa" ? "فارسی" : "انگلیسی";

      const requiredFields = [
        ["company-name", formData.company.name[locale]],
        ["company-tagline", formData.company.tagline[locale]],
        ["content-title", formData.content.title[locale]],
        ["content-description", formData.content.description[locale]],
        [
          "content-company-description",
          formData.content.companyDescription[locale],
        ],
        ["image-alt", formData.content.imageAlt[locale]],
        ["image-caption", formData.content.imageCaption[locale]],
        ["stats-title", formData.stats.title[locale]],
      ];

      requiredFields.forEach(([field, value]) => {
        if (!value?.trim()) {
          nextErrors[`${locale}-${field}`] =
            `این فیلد در زبان ${languageName} الزامی است.`;
        }
      });
    }

    if (!formData.content.image && !imageFile) {
      nextErrors.image = "انتخاب تصویر صفحه درباره ما الزامی است.";
    }

    formData.stats.items.forEach((item, index) => {
      if (!item.value?.trim()) {
        nextErrors[`stat-${index}-value`] =
          `مقدار آمار شماره ${index + 1} الزامی است.`;
      }

      for (const locale of LOCALES) {
        if (!item.label?.[locale]?.trim()) {
          nextErrors[`stat-${index}-${locale}`] =
            `برچسب فارسی و انگلیسی آمار شماره ${index + 1} الزامی است.`;
        }
      }

      if (
        !Number.isInteger(Number(item.sortOrder)) ||
        Number(item.sortOrder) < 1
      ) {
        nextErrors[`stat-${index}-order`] =
          "ترتیب نمایش باید عدد صحیح بزرگ‌تر از صفر باشد.";
      }
    });

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  async function uploadImage() {
    if (!imageFile) {
      return formData.content.image;
    }

    const body = new FormData();
    body.append("file", imageFile);

    const response = await fetch("/api/admin/about/upload", {
      method: "POST",
      body,
    });

    const result = await response.json();

    if (!response.ok || !result.success || !result.url) {
      throw new Error(result.message || "آپلود تصویر انجام نشد.");
    }

    return result.url;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!validateForm()) {
      setMessage("لطفاً فیلدهای ضروری را در هر دو زبان تکمیل کنید.");
      return;
    }

    setIsSubmitting(true);

    try {
      const imageUrl = await uploadImage();

      const finalData = {
        ...formData,
        content: {
          ...formData.content,
          image: imageUrl,
        },
        stats: {
          ...formData.stats,
          items: formData.stats.items.map((item, index) => ({
            ...item,
            sortOrder: index + 1,
          })),
        },
      };

      const result = await saveAboutPageAction(finalData);

      if (!result?.success) {
        throw new Error(result?.message || "ذخیره اطلاعات صفحه انجام نشد.");
      }

      setFormData(finalData);
      setImageFile(null);
      setImagePreview(imageUrl);
      setMessage(result.message || "اطلاعات صفحه با موفقیت ذخیره شد.");

      router.refresh();
    } catch (error) {
      setMessage(error.message || "در ذخیره اطلاعات خطایی رخ داده است.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const localeLabel = activeLocale === "fa" ? "فارسی" : "English";

  return (
    <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">
            مدیریت صفحه درباره ما
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            محتوای صفحه درباره ما را در دو زبان فارسی و انگلیسی مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/pages"
          className="rounded-lg border border-dark/15 px-4 py-2.5 text-sm text-dark transition hover:bg-sand-light"
        >
          بازگشت به صفحات
        </Link>
      </div>

      {/* Language Tabs */}
      <div className="flex gap-2 rounded-xl border border-dark/10 bg-white p-3">
        {[
          { value: "fa", label: "فارسی" },
          { value: "en", label: "English" },
        ].map((locale) => (
          <button
            key={locale.value}
            type="button"
            onClick={() => setActiveLocale(locale.value)}
            className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
              activeLocale === locale.value
                ? "bg-dark text-white"
                : "bg-sand-light text-dark hover:bg-sand"
            }`}
          >
            {locale.label}
          </button>
        ))}
      </div>

      {/* Company Information */}
      <section className="space-y-5 rounded-xl border border-dark/10 bg-white p-5">
        <SectionHeading
          title="اطلاعات شرکت"
          description="نام و شعار شرکت را برای هر دو زبان وارد کنید."
        />

        <FormField label="نام شرکت" required>
          <input
            value={formData.company.name[activeLocale]}
            onChange={(event) =>
              updateNestedField("company", "name", event.target.value)
            }
            placeholder="نام شرکت"
            className="form-input"
          />
          <ErrorMessage message={errors[`${activeLocale}-company-name`]} />
        </FormField>

        <FormField label="شعار شرکت" required>
          <textarea
            rows={2}
            value={formData.company.tagline[activeLocale]}
            onChange={(event) =>
              updateNestedField("company", "tagline", event.target.value)
            }
            placeholder="شعار یا معرفی کوتاه شرکت"
            className="form-input resize-y"
          />
          <ErrorMessage message={errors[`${activeLocale}-company-tagline`]} />
        </FormField>
      </section>

      {/* Page Content */}
      <section className="space-y-5 rounded-xl border border-dark/10 bg-white p-5">
        <SectionHeading
          title="محتوای صفحه"
          description={`محتوای متنی صفحه درباره ما - زبان ${localeLabel}`}
        />

        <FormField label="عنوان اصلی صفحه" required>
          <input
            value={formData.content.title[activeLocale]}
            onChange={(event) =>
              updateNestedField("content", "title", event.target.value)
            }
            placeholder="عنوان صفحه درباره ما"
            className="form-input"
          />
          <ErrorMessage message={errors[`${activeLocale}-content-title`]} />
        </FormField>

        <FormField label="توضیحات اصلی" required>
          <textarea
            rows={5}
            value={formData.content.description[activeLocale]}
            onChange={(event) =>
              updateNestedField("content", "description", event.target.value)
            }
            placeholder="توضیحات اصلی صفحه درباره ما"
            className="form-input resize-y"
          />
          <ErrorMessage
            message={errors[`${activeLocale}-content-description`]}
          />
        </FormField>

        <FormField label="توضیحات تکمیلی شرکت" required>
          <textarea
            rows={4}
            value={formData.content.companyDescription[activeLocale]}
            onChange={(event) =>
              updateNestedField(
                "content",
                "companyDescription",
                event.target.value,
              )
            }
            placeholder="توضیحات تکمیلی درباره شرکت"
            className="form-input resize-y"
          />
          <ErrorMessage
            message={errors[`${activeLocale}-content-company-description`]}
          />
        </FormField>
      </section>

      {/* Page Image */}
      <section className="space-y-5 rounded-xl border border-dark/10 bg-white p-5">
        <SectionHeading
          title="تصویر صفحه درباره ما"
          description="تصویر اصلی و اطلاعات نمایشی آن را مدیریت کنید."
        />

        <FileField
          label="تصویر اصلی"
          preview={imagePreview}
          onChange={handleImageChange}
          accept="image/png,image/jpeg,image/webp"
        />

        <ErrorMessage message={errors.image} />

        <FormField label="آدرس تصویر">
          <input
            dir="ltr"
            value={formData.content.image}
            onChange={(event) => updateImageUrl(event.target.value)}
            placeholder="/poyaMesGilan-website/images/about.webp"
            className="form-input text-left"
          />
          <p className="text-xs text-gray-400">
            در صورت بارگذاری تصویر جدید، آدرس تصویر به‌صورت خودکار ثبت می‌شود.
          </p>
        </FormField>

        <FormField label="متن جایگزین تصویر (Alt)" required>
          <input
            value={formData.content.imageAlt[activeLocale]}
            onChange={(event) =>
              updateImageField("imageAlt", event.target.value)
            }
            placeholder="توضیح تصویر برای موتورهای جستجو"
            className="form-input"
          />
          <ErrorMessage message={errors[`${activeLocale}-image-alt`]} />
        </FormField>

        <FormField label="کپشن تصویر" required>
          <input
            value={formData.content.imageCaption[activeLocale]}
            onChange={(event) =>
              updateImageField("imageCaption", event.target.value)
            }
            placeholder="متن زیر تصویر"
            className="form-input"
          />
          <ErrorMessage message={errors[`${activeLocale}-image-caption`]} />
        </FormField>
      </section>

      {/* Statistics */}
      <section className="space-y-5 rounded-xl border border-dark/10 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading
            title="آمار و توانمندی‌ها"
            description="عنوان بخش و آیتم‌های آماری صفحه را مدیریت کنید."
          />

          <button
            type="button"
            onClick={addStat}
            className="rounded-lg bg-dark px-4 py-2.5 text-sm font-medium text-white transition hover:bg-dark-2"
          >
            + افزودن آمار
          </button>
        </div>

        <FormField label="عنوان بخش آمار" required>
          <input
            value={formData.stats.title[activeLocale]}
            onChange={(event) => updateStatsTitle(event.target.value)}
            placeholder="عنوان بخش آمار"
            className="form-input"
          />
          <ErrorMessage message={errors[`${activeLocale}-stats-title`]} />
        </FormField>

        <div className="border-t border-dark/10 pt-5">
          <h3 className="mb-4 text-sm font-semibold text-dark">
            آیتم‌های آماری
          </h3>

          {formData.stats.items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-dark/20 bg-sand-light/30 py-10 text-center">
              <p className="text-sm text-gray-500">
                هنوز آیتم آماری اضافه نشده است.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {formData.stats.items.map((item, index) => (
                <div
                  key={item.id}
                  className="space-y-4 rounded-xl border border-dark/10 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-semibold text-dark">
                      آمار شماره {index + 1}
                    </h4>

                    <button
                      type="button"
                      onClick={() => removeStat(item.id)}
                      className="text-xs font-medium text-red-600 transition hover:text-red-800"
                    >
                      حذف آمار
                    </button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField label="مقدار آمار" required>
                      <input
                        dir="auto"
                        value={item.value}
                        onChange={(event) =>
                          updateStat(item.id, "value", event.target.value)
                        }
                        placeholder="+10"
                        className="form-input"
                      />
                      <ErrorMessage message={errors[`stat-${index}-value`]} />
                    </FormField>

                    <FormField label="ترتیب نمایش">
                      <input
                        type="number"
                        min="1"
                        value={index + 1}
                        readOnly
                        className="form-input bg-gray-50"
                      />
                    </FormField>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {LOCALES.map((locale) => (
                      <div
                        key={locale}
                        className="space-y-3 rounded-lg bg-sand-light/40 p-4"
                      >
                        <h5 className="text-sm font-semibold text-dark">
                          {locale === "fa" ? "برچسب فارسی" : "English Label"}
                        </h5>

                        <input
                          value={item.label[locale]}
                          onChange={(event) =>
                            updateStatLabel(item.id, locale, event.target.value)
                          }
                          placeholder={
                            locale === "fa"
                              ? "مثلاً تعداد پروژه‌ها"
                              : "e.g. Projects"
                          }
                          className="form-input"
                        />

                        <ErrorMessage
                          message={errors[`stat-${index}-${locale}`]}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Message */}
      {message && (
        <div
          role="status"
          className={`rounded-lg px-4 py-3 text-sm ${
            Object.keys(errors).length > 0
              ? "bg-red-50 text-red-700"
              : "bg-sand-light text-dark"
          }`}
        >
          {message}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link
          href="/admin/pages"
          className="rounded-lg border border-dark/15 px-5 py-3 text-sm text-dark transition hover:bg-sand-light"
        >
          انصراف
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-dark px-6 py-3 text-sm font-medium text-white transition hover:bg-dark-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "در حال ذخیره..." : "ذخیره اطلاعات صفحه"}
        </button>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          border: 1px solid #d6d3cd;
          border-radius: 8px;
          padding: 11px 13px;
          font-size: 13px;
          outline: none;
          background: white;
          color: #17221f;
          transition: border-color 150ms ease;
        }

        .form-input:focus {
          border-color: #d9c9a6;
        }

        .form-input::placeholder {
          color: #9ca3af;
        }

        .form-input:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }
      `}</style>
    </form>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div>
      <h2 className="font-semibold text-dark">{title}</h2>
      {description && (
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      )}
    </div>
  );
}

function FormField({ label, required = false, children }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-dark">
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
      <p className="text-sm font-medium text-dark">{label}</p>

      <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-dark/20 bg-sand-light/30 p-4 transition hover:border-sand hover:bg-sand-light/60">
        {preview ? (
          <img
            src={preview}
            alt={label}
            className="mb-3 max-h-36 max-w-full rounded-lg object-contain"
          />
        ) : (
          <span className="mb-3 text-3xl text-gray-400">+</span>
        )}

        <span className="text-xs text-gray-500">
          برای انتخاب تصویر کلیک کنید
        </span>

        <input
          type="file"
          accept={accept}
          onChange={onChange}
          className="hidden"
        />
      </label>

      <p className="text-xs text-gray-400">
        فرمت‌های مجاز: JPG، PNG و WebP · حداکثر ۵ مگابایت
      </p>
    </div>
  );
}
