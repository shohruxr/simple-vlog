import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

import { apiSignUp } from "../api/auth";
import type { User } from "../types/user";
import "./SignUp.css";
type UserOutletContext = {
  setUser: (user: User | null) => void;
};
function SignUp() {
  const { setUser } = useOutletContext<UserOutletContext>();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    repeatPass: "",
  });
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (formData.password !== formData.repeatPass) {
      alert("Password do not match");
      return;
    }
    try {
      const data = await apiSignUp({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });
      localStorage.setItem("token", data.user.token);
      setUser(data.user);
      navigate("/");
    } catch (error) {
      alert(error);
    }
  }
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  }

  return (
    <>
      <div className="signup">
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="repeatPass"
            placeholder="Repeat Password"
            value={formData.repeatPass}
            onChange={handleChange}
            required
          />
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </>
  );
}
export default SignUp;
