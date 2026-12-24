import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import type { User } from "../types/user";
import "./Settings.css";
import { updateUser } from "../api/user";

type OutletContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

function Settings() {
  const { user, setUser } = useOutletContext<OutletContextType>();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    bio: user?.bio || "",
    image: user?.image || "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const userData = { ...formData };

    try {
      const updatedUser = await updateUser(userData);

      setUser(updatedUser);

      setFormData({
        username: formData.username,
        email: formData.email,
        bio: formData.bio,
        image: "",
        password: "",
      });
      alert("Success! Your settings have been updated.");
    } catch (error) {
      alert(error);
    }
  }

  function handleLogout() {
    if (confirm("Hisobdan chiqmoqchimisiz")) {
      localStorage.removeItem("token");
      setUser(null);
      navigate("/");
    }
  }

  return (
    <div className="settings-page">
      <h1> Your Settings</h1>

      <form className="settings-form" onSubmit={handleSubmit}>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
        />

        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Input your bio"
        />
        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Avatar image (URL)"
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
        <div className="settings-submit">
          <button type="submit">Update Settings</button>
        </div>
      </form>
      <div className="logout-section">
        <button type="button" onClick={handleLogout}>
          Or click here to logout
        </button>
      </div>
    </div>
  );
}
export default Settings;
