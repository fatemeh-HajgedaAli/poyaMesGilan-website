import { notFound } from "next/navigation";
import ProjectsForm from "@/components/admin/projects/ProjectsForm";
import { getMockProjectById } from "@/features/project/project.mock";

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const project = getMockProjectById(id);

  if (!project) {
    notFound();
  }

  return <ProjectsForm mode="edit" initialData={project} />;
}
