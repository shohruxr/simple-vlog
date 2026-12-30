import { Link, useOutletContext } from "react-router-dom";
import "./ArticleCard.css";
import { useState } from "react";
import { favoriteArticle, unfavoriteArticle } from "../../api/articles";
type OutletType = {
  user: { username: string } | null;
};
function ArticleCard({ article }) {
  const { user } = useOutletContext<OutletType>();
  const [favorited, setFavorited] = useState(article.favorited);
  async function handleFAvorite() {
    try {
      const data = favorited
        ? await unfavoriteArticle(article.slug)
        : await favoriteArticle(article.slug);

      setFavorited(data.favorited);
    } catch (error) {
      alert(error);
    }
  }
  console.log("Current user:", user);
  return (
    <div className="article-card">
      <button
        className={`card-favorite ${favorited ? "active" : ""} `}
        onClick={handleFAvorite}
        disabled={!user}
      >
        {favorited ? "♥" : "♡"}
      </button>
      <div className="author-article">
        <img src={article.author.image} alt={article.author.username} />
        <span>{article.author.username}</span>
      </div>
      <Link to={`/articles/${article.slug}`}>
        <h2>{article.title}</h2>
      </Link>
      <p>{article.description}</p>
      <div className="article-tags">
        {article.tagList.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
export default ArticleCard;
