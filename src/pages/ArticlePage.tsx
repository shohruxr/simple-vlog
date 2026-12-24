import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useArticle } from "../hooks/useArticle";
import Loader from "../Navigation/Loader";
import "./ArticlePage.css";

function ArticlePage() {
  const { slug } = useParams();

  const { article, error } = useArticle(slug);
  if (!slug) {
    return <p>Article not found...</p>;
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
        <img src={article.author.image} alt={article?.author.username} />
        <span>{article.author.username}</span>
      </div>
      <div className="article-body">
        <ReactMarkdown>{article.body}</ReactMarkdown>
        <div className="article-tags">
          {article.tagList.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
export default ArticlePage;
