import { useState } from "react";
import { favoriteArticle, unfavoriteArticle } from "../api/articles";

export function useFavorite(article) {
  const [favorited, setFavorited] = useState(article.favorited);

  async function handleFavorite() {
    try {
      const data = favorited
        ? await unfavoriteArticle(article.slug)
        : await favoriteArticle(article.slug);

      setFavorited(data.favorited);
    } catch (error) {
      alert(error);
    }
  }

  return { favorited, handleFavorite };
}
