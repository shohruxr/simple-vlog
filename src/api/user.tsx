import { parseResponse } from "./apiError";

const API_URL = "https://realworld.habsida.net/api";

export async function getCurrentUser() {
  const token = localStorage.getItem("token");
  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${API_URL}/user`, {
      headers: { Authorization: `Token ${token}` },
    });
    if (!response.ok) {
      localStorage.removeItem("token");
      return null;
    }
    const data = await response.json();
    return data.user;
  } catch (error) {
    console.error("Error occured: ", error);
    return null;
  }
}

export async function updateUser(userData) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/user`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({ user: userData }),
  });

  const data = await parseResponse(response);

  return data.user;
}
