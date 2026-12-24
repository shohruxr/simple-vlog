import { Link } from "react-router-dom";
import type { Article } from "../../types/article";
import './ArticleCard.css'

type ArticleProps = {
  article: Article;
};

function ArticleCard({ article }: ArticleProps) {
  return (
    <div className="article-card">
      <div className="author-article">
        <img src={article.author.image} alt={article.author.username} />
        <span>{article.author.username}</span>
      </div>
      <Link to={`/article/${article.slug}`}>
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