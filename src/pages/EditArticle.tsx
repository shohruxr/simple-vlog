import { useNavigate, useParams } from "react-router-dom";
import { useArticle } from "../hooks/useArticle";
import { useState } from "react";
import Loader from "../Navigation/Loader";
import { editArticle } from "../api/articles";
import "./EditArticle.css";

function EditArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { article, error } = useArticle(slug);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    body: "",
    // tagList: [] as string[]
  });

    // const [tagInput, setTagInput] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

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

  async function handleSubmit(e) {
    e.preventDefault();

    if (!slug) return;

    try {
      const updatedArticle = await editArticle(slug, formData);

      alert("Article updated successfully!");
      navigate(`/articles/${updatedArticle.slug}`);
    } catch (error) {
      alert(error);
    }
  }

  if (error) {
    return <p>Error {error}</p>;
  }

  if (!article) {
    return <Loader />;
  }

  return (
    <div className="edit-article-page">
      <h1>Edit Article</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={formData.title || article.title}
          onChange={handleChange}
          placeholder="Article title"
          required
        />

        <input
          name="description"
          value={formData.description || article.description}
          onChange={handleChange}
          placeholder="What's this article about?"
          required
        />

        <textarea
          name="body"
          value={formData.body || article.body}
          onChange={handleChange}
          placeholder="Write your article"
          required
        />

        {/* { <input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleAddTag}
          placeholder="Add tag and press Enter"
        /> } */}

        {/* {<div className="tag-list">
          { formData.tagList.map((tag) => (
            <span key={tag} className="tag">
              {tag}
              <button type="button" onClick={() => handleRemoveTag(tag)}>
                ×
              </button>
            </span>
          ))}
        </div> } */}

        <button type="submit">Update Article</button>
      </form>
    </div>
  );
}
export default EditArticle;
