const API_URL = "https://realworld.habsida.net/api";

// Create article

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

  return data.article;
}

// Edit Article

export async function editArticle(slug, article) {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("You must be logged in to create an article");
  }

  const response = await fetch(`${API_URL}/articles/${slug}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({ article }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to edit article");
  }

  return data.article;
}

// Delete article

export async function deleteArticle(slug) {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("You must be logged in to create an article");
  }

  const response = await fetch(`${API_URL}/articles/${slug}`, {
    method: "DELETE",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete article");
  }
  return true;
}

// Favotire article

export async function favoriteArticle(slug) {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("You must be logged in to create an article");
  }
  const response = await fetch(`${API_URL}/articles/${slug}/favorite`, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to create article");
  }

  return data.article;
}

// Unfavorite Article

export async function unfavoriteArticle(slug) {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("You must be logged in to create an article");
  }
  const response = await fetch(`${API_URL}/articles/${slug}/favorite`, {
    method: "DELETE",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to create article");
  }

  return data.article;
}

// My articles

export async function getMyArticles(username) {
  const token = localStorage.getItem("token");
  const headers: HeadersInit = token ? { Authorization: `Token ${token}` } : {};

  const response = await fetch(`${API_URL}/articles?author=${username}`, {
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch my articles");
  }

  return data.articles;
}

// My favorites

export async function getFavoriteArticles(username) {
  const token = localStorage.getItem("token");
  const headers: HeadersInit = token ? { Authorization: `Token ${token}` } : {};

  const response = await fetch(`${API_URL}/articles?favorited=${username}`, {
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch my articles");
  }

  return data.articles;
}
