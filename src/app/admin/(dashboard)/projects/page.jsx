
import Link from "next/link";
import { mockProjects } from "@/features/project/project.mock";
import ProjectsTable from "@/components/admin/projects/ProjectsTable";

export default function ProjectsPage() {
  return (
    <div dir="rtl" className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900">
            مدیریت پروژه‌ها
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            مدیریت پروژه‌ها و محتوای فارسی و انگلیسی آن‌ها
          </p>
        </div>

        <Link
          href="/admin/projects/create"
          className="inline-flex items-center
           justify-center rounded-xl bg-dark
            px-5 py-3 text-sm font-semibold
             !text-white transition hover:bg-sand hover:!text-dark"
        >
          افزودن پروژه جدید
        </Link>
      </div>

      <ProjectsTable initialProjects={mockProjects} />
    </div>
  );
}
