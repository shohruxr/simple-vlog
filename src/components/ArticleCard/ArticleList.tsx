import type { Article } from "../../types/article";
import ArticleCard from "./ArticleCard";
import './ArticleList.css'

type ArticleListProps = {
  articles: Article[];
};

function ArticleList({ articles }: ArticleListProps) {
  return (
    <div className="article-list">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
export default ArticleList;
