import { useNavigate, useParams } from "react-router-dom";
import { useArticle } from "../hooks/useArticle";
import Loader from "../Navigation/Loader";
import { editArticle } from "../api/articles";
import "./EditArticle.css";
import ArticleForm from "../components/ArticleForm";

function EditArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { article, error, loading } = useArticle(slug);

  // const [formData, setFormData] = useState({
  //   title: "",
  //   description: "",
  //   body: "",
  // });

  // const [tagInput, setTagInput] = useState("");
  async function handleUpdate(formData) {
    if (!slug) return;

    try {
      const updatedArticle = await editArticle(slug, formData);

      alert("Article updated successfully!");
      navigate(`/articles/${updatedArticle.slug}`);
    } catch (error) {
      alert(error);
    }
  }

  if (loading) return <Loader />;
  if (error) return <p>Error: {error}</p>;
  if (!article) return <p>Article not found</p>;

  // function handleChange(e) {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));
  // }

  // function handleAddTag(e) {
  //   if (e.key === "Enter") {
  //     e.preventDefault();
  //     const tag = tagInput.trim();
  //     if (tag !== "" && !formData.tagList.includes(tag)) {
  //       setFormData((prev) => ({
  //         ...prev,
  //         tagList: [...prev.tagList, tag],
  //       }));
  //     }

  //     setTagInput("");
  //   }
  // }

  // function handleRemoveTag(tag) {
  //   setFormData((prev) => ({
  //     ...prev,
  //     tagList: [...prev.tagList.filter((item) => item !== tag)],
  //   }));
  // }

  // if (article && ) {
  //   setFormData({
  //     title: article.title,
  //     description: article.description,
  //     body: article.body,
  //   });
  // }
  // if (error) {
  //   return <p>Error {error}</p>;
  // }

  // if (!article) {
  //   return <Loader />;
  // }

  return (
    <div className="edit-article-page">
      <h1>Edit Article</h1>

      <ArticleForm
        initialData={article}
        onSubmit={handleUpdate}
        buttonText="Update Article"
        showTags={false}
      />

      {/* <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={formData?.title || ""}
          onChange={handleChange}
          placeholder="Article title"
          required
        />

        <input
          name="description"
          value={formData?.description || ""}
          onChange={handleChange}
          placeholder="What's this article about?"
          required
        />

        <textarea
          name="body"
          value={formData?.body || ""}
          onChange={handleChange}
          placeholder="Write your article"
          required
        />


        <button type="submit">Update Article</button>
      </form> */}
    </div>
  );
}
export default EditArticle;
