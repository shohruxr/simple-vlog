const API_URL = "https://realworld.habsida.net/api";
// import type { Profile } from "../types/profileType";
export async function getProfile(username) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/profiles/${username}`, {
    headers: token ? { Authorization: `Token ${token}` } : {},
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to get profile");
  }

  return data.profile;
}
