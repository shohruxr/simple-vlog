import { Link, useOutletContext } from "react-router-dom";
import "./ArticleCard.css";
import { useFavorite } from "../../hooks/useFavorite";

type OutletType = {
  user: { username: string } | null;
};
function ArticleCard({ article }) {
  const { user } = useOutletContext<OutletType>();
  const { favorited, handleFavorite } = useFavorite(article);

  return (
    <div className="article-card">
      {user && (
        <button
          className={`card-favorite ${favorited ? "active" : ""} `}
          onClick={handleFavorite}
        >
          {favorited ? "♥" : "♡"}
        </button>
      )}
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
