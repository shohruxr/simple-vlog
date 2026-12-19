const API_URL = "https://realworld.habsida.net/api";

export async function getArticles(limit , offset) {
  const response = await fetch(
    `${API_URL}/articles?limit=${limit}&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();

  console.log("API RESPONSE:", data);

  return data;
}

export async function getArticle(slug) {
  const response = await fetch(
    `${API_URL}/articles/${slug}`,
  );

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();

  console.log("API RESPONSE:", data);

  return data;
}
