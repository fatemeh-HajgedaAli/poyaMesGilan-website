import { notFound } from "next/navigation";

import NewsForm from "@/components/admin/news/NewsForm";
import { getMockNewsById } from "@/features/news/news.mock";

export default async function EditNewsPage({ params }) {
  const { id } = await params;

  const news = getMockNewsById(id);

  if (!news) {
    notFound();
  }

  return <NewsForm mode="edit" initialData={news} />;
}
