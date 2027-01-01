import "./SignIn.css";
import { useNavigate, useOutletContext } from "react-router-dom";
import { apiSignIn } from "../api/auth";
import type { User } from "../types/user";
import { useForm } from "react-hook-form";
import { showServerErrors } from "../api/apiError";
// import {useForm} from 'react-hook-form'

type OutletContextType = {
  setUser: (user: User | null) => void;
};

function SignIn() {
  const { setUser } = useOutletContext<OutletContextType>();

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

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
      showServerErrors(error, setError, ["email", "password"]);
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
          {errors.email && (
            <p className="error">{String(errors.email.message)}</p>
          )}
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Parol kiriting",
            })}
          />
          {errors.password && (
            <p className="error">{String(errors.password.message)}</p>
          )}
          {errors.root && <p className="error">{errors.root.message}</p>}
          <button type="submit">Sign In</button>
        </form>
      </div>
    </>
  );
}
export default SignIn;
