import { createArticle } from "../api/articles";
import { useNavigate } from "react-router-dom";
import "./NewArticle.css";
import ArticleForm from "../components/ArticleForm";

function NewArticle() {
  const navigate = useNavigate();

  async function handleCreate(formData) {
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
      <ArticleForm
        initialData={{
          title: "",
          description: "",
          body: "",
          tagList: [],
        }}
        onSubmit={handleCreate}
        buttonText="Publish Article"
        showTags={true}
      />
      {/* <form onSubmit={handleSubmit}>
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
      </form> */}
    </div>
  );
}
export default NewArticle;
