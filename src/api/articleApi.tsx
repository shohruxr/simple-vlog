const API_URL = "https://realworld.habsida.net/api";

export async function getArticles(limit, offset) {
  const token = localStorage.getItem("token");
  const response = await fetch(
    `${API_URL}/articles?limit=${limit}&offset=${offset}`,
    {
      headers: token ? { Authorization: `Token ${token}` } : {},
    },
  );

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export async function getArticle(slug) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/articles/${slug}`, {
    headers: token ? { Authorization: `Token ${token}` } : {},
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}
