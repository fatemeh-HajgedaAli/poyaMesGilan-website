
import AboutPageForm from "@/components/admin/pages/AboutPageForm";
import { getAboutPage } from "@/features/about-page/about-page.service.js";

export const dynamic = "force-dynamic";

export default function AdminAboutPage() {
  const aboutPage = getAboutPage();

  return (
    <div className="space-y-6">
      <AboutPageForm initialData={aboutPage} />
    </div>
  );
}
