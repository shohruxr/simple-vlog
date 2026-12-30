import { useState } from "react";
import "./SignIn.css";
import { useNavigate, useOutletContext } from "react-router-dom";
import { apiSignIn } from "../api/auth";
import type { User } from "../types/user";
// import {useForm} from 'react-hook-form'

type OutletContextType = {
  setUser: (user: User | null) => void;
};

function SignIn() {
  const { setUser } = useOutletContext<OutletContextType>();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await apiSignIn({
        email: formData.email.trim(),
        password: formData.password,
      });
      localStorage.setItem("token", data.user.token);
      setUser(data.user);
      navigate("/");
    } catch (error) {
      alert(error);
    }
  }
  return (
    <>
      <div className="signin">
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit}>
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
          <button type="submit">Sign In</button>
        </form>
      </div>
    </>
  );
}
export default SignIn;
