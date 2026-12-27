import { useState } from "react";
import { createArticle } from "../api/articles";
import { useNavigate } from "react-router-dom";
import "./NewArticle.css";

function NewArticle() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    body: "",
    tagList: [] as string[],
  });

  const [tagInput, setTagInput] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleAddTag(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const tag = tagInput.trim();
      if (!formData.tagList.includes(tag) && tag !== "") {
        setFormData((prev) => ({
          ...prev,
          tagList: [...prev.tagList, tag],
        }));
      }

      setTagInput("");
    }
  }

  function handleRemoveTag(tag) {
    setFormData((prev) => ({
      ...prev,
      tagList: prev.tagList.filter((item) => item !== tag),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const article = await createArticle(formData);

      alert("Success! Article published");

      navigate(`/articles/${article.slug}`);
    } catch (error) {
      alert(error);
    }
  }

  return (
    <div className="new-article-page">
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          required
        />
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Short description"
          required
        />
        <textarea
          name="body"
          value={formData.body}
          onChange={handleChange}
          placeholder="Input your text"
          required
        />
        <input
          name="tagInput"
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleAddTag}
          placeholder="Add tag"
        />
        <div className="tag-list">
          {formData.tagList.map((tag) => (
            <span key={tag} className="tag">
              {tag}
              <button type="button" onClick={() => handleRemoveTag(tag)}>
                ×
              </button>
            </span>
          ))}
        </div>
        <button type="submit">Publish Article</button>
      </form>
    </div>
  );
}
export default NewArticle;
