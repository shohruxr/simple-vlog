import { useEffect, useState } from "react";
import { getArticle } from "../api/articleApi";
import type { Article } from "../types/article";

export function useArticle(slug) {
  const [article, setArticle] = useState<Article | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticle() {
      try {
        setLoading(true);
        setArticle(null);
        setError(null);

        const data = await getArticle(slug);
        setArticle(data.article);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  return { article, error, loading };
}
