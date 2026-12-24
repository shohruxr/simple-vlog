const API_URL = "https://realworld.habsida.net/api";

export async function getCurrentUser() {
  const token = localStorage.getItem("token");
  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${API_URL}/user`, {
      method: "GET",
      headers: { Authorization: `Token ${token}` },
    });
    if (!response.ok) {
      localStorage.removeItem("token");
      throw new Error("Failed to get current user");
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

  const data = await response.json()
  if (!response.ok) {
    throw new Error('Failed to update user')
  }
  return data.user
}
