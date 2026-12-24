const API_URL = "https://realworld.habsida.net/api";

export async function createArticle(article) {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("You must be logged in to create an article");
  }
  const response = await fetch(`${API_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({ article: article }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to create article");
  }
  return data.article
}
