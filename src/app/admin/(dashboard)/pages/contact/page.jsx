import ContactPageForm from "@/components/admin/pages/ContactPageForm";
import { getContactPage } from "@/features/contact-page/contact-page.service.js";

export const dynamic = "force-dynamic";

export default function AdminContactPage() {
  const contactPage = getContactPage();

  return (
    <div className="space-y-6">
      <ContactPageForm initialData={contactPage} />
    </div>
  );
}
