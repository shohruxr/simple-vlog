import { lazy, useState } from "react";
import ArticleList from "../components/ArticleCard/ArticleList";
import { useArticles } from "../hooks/useArticles";
import Loader from "../Navigation/Loader";
import "./HomePage.css";

const Pagination = lazy(() => import("../components/Pagination/Pagination"));
const BlogBanner = lazy(() => import("../components/Header/BlogBanner"));

function HomePage() {
  const [page, setPage] = useState(1);
  const { articles, error, loading } = useArticles(page);
  if (loading) {
    return <Loader />;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }
  if (!articles) {
    <Loader />;
  }

  return (
    <>
      <BlogBanner />
      <main className="home-page">
        <ArticleList articles={articles} />

        <Pagination page={page} setPage={setPage} />
      </main>
    </>
  );
}

export default HomePage;
