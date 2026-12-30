import "./SignIn.css";
import { useNavigate, useOutletContext } from "react-router-dom";
import { apiSignIn } from "../api/auth";
import type { User } from "../types/user";
import { useForm } from "react-hook-form";
// import {useForm} from 'react-hook-form'

type OutletContextType = {
  setUser: (user: User | null) => void;
};

function SignIn() {
  const { setUser } = useOutletContext<OutletContextType>();

  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  // async function handleSubmit(e) {
  //   e.preventDefault();
  //   try {
  //     const data = await apiSignIn({
  //       email: formData.email.trim(),
  //       password: formData.password,
  //     });
  //     localStorage.setItem("token", data.user.token);
  //     setUser(data.user);
  //     navigate("/");
  //   } catch (error) {
  //     alert(error);
  //   }
  // }

  async function onSubmit(data) {
    try {
      const result = await apiSignIn({
        email: data.email.trim(),
        password: data.password,
      });
      localStorage.setItem("token", result.user.token);
      setUser(result.user);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <div className="signin">
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email kiriting",
            })}
          />
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Parol kiriting",
            })}
          />
          <button type="submit">Sign In</button>
        </form>
      </div>
    </>
  );
}
export default SignIn;
