"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  CheckCircle2,
  Power,
} from "lucide-react";

const statusLabels = {
  PUBLISHED: "منتشر شده",
  DRAFT: "پیش‌نویس",
  ARCHIVED: "بایگانی شده",
};

function getTranslation(project, locale) {
  return project.translations.find((item) => item.locale === locale) ?? null;
}

function StatusBadge({ status }) {
  const styles = {
    PUBLISHED: "bg-sand text-dark",
    DRAFT: "bg-sand-light text-[#665b43]",
    ARCHIVED: "bg-[#f1f1ed] text-[#747b75]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] ?? styles.DRAFT
      }`}
    >
      {statusLabels[status] ?? "نامشخص"}
    </span>
  );
}

function StatCard({ title, value, description }) {
  return (
    <div className="rounded-2xl border border-sand bg-white p-5 shadow-[0_3px_14px_rgba(23,34,31,0.04)] transition hover:border-sand">
      <p className="text-sm text-[#747b75]">{title}</p>

      <p className="mt-3 text-3xl font-black tabular-nums text-dark">{value}</p>

      <p className="mt-2 text-xs text-[#9a9a91]">{description}</p>
    </div>
  );
}

export default function ProjectsTable({ initialProjects = [] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [toast, setToast] = useState("");

  const sortedProjects = useMemo(
    () => [...projects].sort((a, b) => a.sortOrder - b.sortOrder),
    [projects],
  );

  const activeProjects = projects.filter((item) => item.isActive).length;

  const publishedProjects = projects.filter((item) =>
    item.translations.some((translation) => translation.status === "PUBLISHED"),
  ).length;

  function showToast(message) {
    setToast(message);

    window.setTimeout(() => {
      setToast("");
    }, 3500);
  }

  function handleDelete() {
    if (!selectedProject) return;

    const projectTitle =
      getTranslation(selectedProject, "FA")?.title ?? "پروژه";

    setProjects((current) =>
      current.filter((project) => project.id !== selectedProject.id),
    );

    setSelectedProject(null);
    setOpenMenuId(null);

    showToast(`پروژه «${projectTitle}» از فهرست حذف شد.`);
  }

  function handleToggleActive(projectId) {
    const project = projects.find((item) => item.id === projectId);

    if (!project) return;

    setProjects((current) =>
      current.map((item) =>
        item.id === projectId ? { ...item, isActive: !item.isActive } : item,
      ),
    );

    showToast(
      project.isActive
        ? "پروژه با موفقیت غیرفعال شد."
        : "پروژه با موفقیت فعال شد.",
    );
  }

  function handleSortOrderChange(projectId, value) {
    const nextOrder = Number(value);

    if (!Number.isInteger(nextOrder) || nextOrder < 1) return;

    setProjects((current) =>
      current.map((project) =>
        project.id === projectId
          ? { ...project, sortOrder: nextOrder }
          : project,
      ),
    );
  }

  return (
    <div dir="rtl" className="space-y-8">
      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="کل پروژه‌ها"
          value={projects.length}
          description="تعداد کل پروژه‌های ثبت‌شده"
        />

        <StatCard
          title="پروژه‌های فعال"
          value={activeProjects}
          description="پروژه‌های فعال در سایت"
        />

        <StatCard
          title="دارای ترجمه منتشرشده"
          value={publishedProjects}
          description="پروژه‌های دارای حداقل یک ترجمه منتشرشده"
        />
      </div>

      {/* Projects Table */}
      <div className="overflow-hidden rounded-2xl border border-sand bg-white shadow-[0_3px_14px_rgba(23,34,31,0.04)]">
        <div className="border-b border-sand px-5 py-4">
          <h2 className="font-bold text-dark">فهرست پروژه‌ها</h2>
        </div>

        {sortedProjects.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-sand-light text-2xl text-dark">
              +
            </div>

            <p className="font-semibold text-dark">
              هنوز پروژه‌ای ثبت نشده است.
            </p>

            <p className="mt-2 text-sm text-[#858b84]">
              برای شروع، اولین پروژه را اضافه کنید.
            </p>

            <Link
              href="/admin/projects/create"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-dark px-5 py-3 text-sm font-medium text-white transition hover:bg-dark-2"
            >
              افزودن پروژه
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-right text-sm">
              <thead className="bg-sand-light text-xs text-dark">
                <tr>
                  <th className="px-5 py-4 font-semibold">تصویر</th>
                  <th className="px-5 py-4 font-semibold">عنوان فارسی</th>
                  <th className="px-5 py-4 font-semibold">عنوان انگلیسی</th>
                  <th className="px-5 py-4 font-semibold">وضعیت فارسی</th>
                  <th className="px-5 py-4 font-semibold">وضعیت انگلیسی</th>
                  <th className="px-5 py-4 font-semibold">فعالیت</th>
                  <th className="px-5 py-4 font-semibold">ترتیب</th>
                  <th className="px-5 py-4 font-semibold">عملیات</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-sand-light">
                {sortedProjects.map((project) => {
                  const fa = getTranslation(project, "FA");
                  const en = getTranslation(project, "EN");

                  return (
                    <tr
                      key={project.id}
                      className="transition hover:bg-sand-light/40"
                    >
                      <td className="px-5 py-4">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={fa?.title ?? "Project"}
                            className="h-14 w-20 rounded-lg border border-sand object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-20 items-center justify-center rounded-lg border border-sand bg-sand-light text-xs text-[#9a9a91]">
                            بدون تصویر
                          </div>
                        )}
                      </td>

                      <td className="px-5 py-4 font-semibold text-dark">
                        {fa?.title ?? "—"}
                      </td>

                      <td
                        dir="ltr"
                        className="px-5 py-4 text-left text-[#626b64]"
                      >
                        {en?.title ?? "—"}
                      </td>

                      <td className="px-5 py-4">
                        {fa ? <StatusBadge status={fa.status} /> : "—"}
                      </td>

                      <td className="px-5 py-4">
                        {en ? <StatusBadge status={en.status} /> : "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            project.isActive
                              ? "bg-sand text-dark"
                              : "bg-[#f1f1ed] text-[#747b75]"
                          }`}
                        >
                          {project.isActive ? "فعال" : "غیرفعال"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <input
                          type="number"
                          min="1"
                          value={project.sortOrder}
                          onChange={(event) =>
                            handleSortOrderChange(
                              project.id,
                              event.target.value,
                            )
                          }
                          className="w-20 rounded-lg border border-sand bg-white px-3 py-2 text-center text-sm tabular-nums text-dark outline-none transition focus:border-dark focus:ring-2 focus:ring-sand/40"
                          aria-label={`ترتیب نمایش ${fa?.title ?? "پروژه"}`}
                        />
                      </td>

                      <td className="relative px-5 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId((current) =>
                              current === project.id ? null : project.id,
                            )
                          }
                          aria-label="عملیات پروژه"
                          aria-expanded={openMenuId === project.id}
                          className="flex size-9 items-center justify-center rounded-lg text-[#747b75] transition hover:bg-sand-light hover:text-dark"
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {openMenuId === project.id && (
                          <div className="absolute left-5 top-14 z-20 w-44 rounded-xl border border-sand bg-white p-1.5 shadow-xl">
                            <Link
                              href={`/admin/projects/${project.id}/edit`}
                              onClick={() => setOpenMenuId(null)}
                              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#626b64] transition hover:bg-sand-light hover:text-dark"
                            >
                              <Pencil size={15} />
                              ویرایش پروژه
                            </Link>

                            <button
                              type="button"
                              onClick={() => {
                                handleToggleActive(project.id);
                                setOpenMenuId(null);
                              }}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#626b64] transition hover:bg-sand-light hover:text-dark"
                            >
                              <Power size={15} />
                              {project.isActive ? "غیرفعال کردن" : "فعال کردن"}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setSelectedProject(project);
                                setOpenMenuId(null);
                              }}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-red-600 transition hover:bg-red-50"
                            >
                              <Trash2 size={15} />
                              حذف پروژه
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-dark/50 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-project-title"
            className="w-full max-w-sm rounded-2xl border border-sand bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="بستن"
                className="flex size-9 items-center justify-center rounded-lg text-[#858b84] transition hover:bg-sand-light hover:text-dark"
              >
                <X size={19} />
              </button>
            </div>

            <h3
              id="delete-project-title"
              className="mt-5 text-base font-bold text-dark"
            >
              حذف پروژه
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#747b75]">
              آیا از حذف پروژه «
              {getTranslation(selectedProject, "FA")?.title ?? "بدون عنوان"}»
              اطمینان دارید؟ این عملیات در نسخه فعلی فقط روی فهرست موقت پنل
              اعمال می‌شود.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="h-11 flex-1 rounded-xl border border-sand text-sm font-medium text-dark transition hover:bg-sand-light"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="h-11 flex-1 rounded-xl bg-red-600 text-sm font-medium text-white transition hover:bg-red-700"
              >
                بله، حذف شود
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-6 z-[300] flex items-center gap-3 rounded-xl bg-dark px-5 py-4 text-sm text-white shadow-xl"
        >
          <CheckCircle2 size={19} className="text-sand" />
          {toast}
        </div>
      )}
    </div>
  );
}
