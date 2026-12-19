import { useEffect, useState } from "react";
import { getArticle } from "../api/articleApi";
import type { Article } from "../types/article";

export function useArticle(slug) {
  const [article, setArticle] = useState<Article|null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchArticle() {
      try {

        setError(null);

        const data = await getArticle(slug);
        setArticle(data.article);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong");
        }
      } 
    }

    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  return { article, error };
}
