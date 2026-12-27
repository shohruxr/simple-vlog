const API_URL = "https://realworld.habsida.net/api";

export async function apiSignUp(userData) {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user: userData }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data.errors));
  }
  return data;
}
export async function apiSignIn(userData) {
  const response = await fetch(`${API_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user: {
        email: userData.email,
        password: userData.password,
      },
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data.errors));
  }
  return data;
}
