import { useEffect, useState } from "react";
import { getArticles } from "../api/articleApi";
import type { Article } from "../types/article";
const limit = 20;

export function useArticles(page) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        setError(null);

        const offset = (page - 1) * limit;
        const data = await getArticles(limit, offset);

        setArticles(data.articles);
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
    fetchArticles();
  }, [page]);

  return {
    articles,
    error,
    loading,
  };
}
