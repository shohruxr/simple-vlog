import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useArticle } from "../hooks/useArticle";
import Loader from "../Navigation/Loader";
import "./ArticlePage.css";
import {
  deleteArticle,
  favoriteArticle,
  unfavoriteArticle,
} from "../api/articles";
import { useState } from "react";

type OutletType = {
  user: { username: string } | null;
};

function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useOutletContext<OutletType>();
  const { article, error, loading } = useArticle(slug);
  const [updatedArticle, setUpdatedArticle] = useState(null);
  const currentArticle = updatedArticle || article;

  async function handleDelete() {
    if (!slug) return;

    if (confirm("Are you sure to delete this article ?!")) {
      try {
        await deleteArticle(slug);
        alert("Article deleted successfully!");
        navigate("/");
      } catch (error) {
        alert(error);
      }
    }
  }

  async function handleFavorite() {
    if (!slug || !currentArticle) return;

    try {
      const data = currentArticle.favorited
        ? await unfavoriteArticle(slug)
        : await favoriteArticle(slug);

      setUpdatedArticle(data);
    } catch (error) {
      alert(error);
    }
  }
  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!article) {
    return <Loader />;
  }

  return (
    <div className="article-page">
      <h1>{article.title}</h1>

      <div className="article-author">
        <img src={article.author.image} alt={article.author.username} />
        <span>{article.author.username}</span>
        {/* <small>{new Date(article.createdAt).toLocaleDateString()}</small> */}
      </div>

      <div className="article-body">
        <ReactMarkdown>{article.body}</ReactMarkdown>
        <div className="article-tags">
          {article.tagList.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="article-actions">
        <div className="action-author">
          <img src={article.author.image} alt={article.author.username} />

          <div className="action-author-info">
            <span>{article.author.username}</span>
            <small>{new Date(article.createdAt).toLocaleDateString()}</small>
          </div>
        </div>
        {user?.username === article.author.username ? (
          <>
            <button
              className="edit-btn"
              onClick={() => navigate(`/articles/${article.slug}/edit`)}
            >
              Edit
            </button>
            <button className="delete-btn" onClick={handleDelete}>
              Delete
            </button>
          </>
        ) : (
          <button
            className="favorite-btn"
            onClick={handleFavorite}
            disabled={!user}
          >
            {currentArticle?.favorited
              ? "Unfavorite Article"
              : "Favorite Article"}
            ({currentArticle?.favoritesCount})
          </button>
        )}
      </div>
    </div>
  );
}
export default ArticlePage;
