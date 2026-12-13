import { notFound, redirect } from "next/navigation";
import { featuredArticles } from "@/data/platform";

type Props = { params: Promise<{ slug: string }> };

export default async function ArticleRedirectPage({ params }: Props) {
  const { slug } = await params;
  const article = featuredArticles.find((item) => {
    try {
      const pathParts = new URL(item.href).pathname.split("/").filter(Boolean);
      return pathParts[pathParts.length - 1] === slug;
    } catch {
      return false;
    }
  });

  if (!article) notFound();
  redirect(article.href);
}
