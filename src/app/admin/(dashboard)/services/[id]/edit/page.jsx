
import { notFound } from "next/navigation";

import ServicesForm from "@/components/admin/services/ServicesForm";
import { getMockServiceById } from "@/features/service/service.mock";

export default async function EditServicePage({ params }) {
  const { id } = await params;

  const service = getMockServiceById(id);

  if (!service) {
    notFound();
  }

  return <ServicesForm mode="edit" initialData={service} />;
}
