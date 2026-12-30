import { useState } from "react";

function ArticleForm({
  initialData = {
    title: "",
    description: "",
    body: "",
    tagList: [] as string[],
  },
  onSubmit,
  buttonText,
  showTags = false,
}) {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData.description || "",
    body: initialData?.body || "",
    tagList: initialData?.tagList || [],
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
      if (tag && !formData.tagList.includes(tag)) {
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

  function handleSubmit(e) {
    e.preventDefault();

    if (showTags) {
      onSubmit(formData);
    } else {
      const { tagList, ...articleData } = formData;
      onSubmit(articleData);
      console.log(tagList);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Article title"
        required
      />

      <input
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="What's this article about?"
        required
      />

      <textarea
        name="body"
        value={formData.body}
        onChange={handleChange}
        placeholder="Write your article"
        required
      />

      {showTags && (
        <>
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            placeholder="Add tag and press Enter"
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
        </>
      )}
      <button type="submit">{buttonText}</button>
    </form>
  );
}
export default ArticleForm;
