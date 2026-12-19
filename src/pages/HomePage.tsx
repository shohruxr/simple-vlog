import { useArticles } from "../hooks/useArticles";
import Loader from "../Navigation/Loader";

function HomePage() {
  const { articles, error } = useArticles(1);
  if (error) {
    return <p>Error: {error}</p>;
  }
  if (!articles) {
    <p>
      <Loader />
    </p>;
  }

  return (
    <div>
      {articles.map((article) => (
        <div key={article.slug}>
          <h2>{article.title}</h2>
          <p>{article.description}</p>
          <p>Author: {article.author.username}</p>
        </div>
      ))}
    </div>
  );
}

export default HomePage;
