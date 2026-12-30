import { useNavigate, useOutletContext } from "react-router-dom";

import { apiSignUp } from "../api/auth";
import type { User } from "../types/user";
import "./SignUp.css";
import { useForm } from "react-hook-form";
type UserOutletContext = {
  setUser: (user: User | null) => void;
};
function SignUp() {
  const { setUser } = useOutletContext<UserOutletContext>();
  const navigate = useNavigate();

  const { register, handleSubmit, getValues } = useForm();

  // async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  //   e.preventDefault();
  //   if (formData.password !== formData.repeatPass) {
  //     alert("Password do not match");
  //     return;
  //   }
  //   try {
  //     const data = await apiSignUp({
  //       username: formData.username,
  //       email: formData.email,
  //       password: formData.password,
  //     });
  //     localStorage.setItem("token", data.user.token);
  //     setUser(data.user);
  //     navigate("/");
  //   } catch (error) {
  //     alert(error);
  //   }
  // }

  // function handleChange(e: ChangeEvent<HTMLInputElement>) {
  //   const { name, value } = e.target;
  //   setFormData((prevData) => ({ ...prevData, [name]: value }));
  // }

  async function onSubmit(data) {
    try {
      const result = await apiSignUp({
        username: data.username,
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
      <div className="signup">
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Username"
            {...register("username", {
              required: "Username kiriting",
              minLength: {
                value: 3,
                message: "Kamida 3 ta belgi kiriting",
              },
              maxLength: {
                value: 20,
                message: "20 ta belgidan oshmasin",
              },
            })}
          />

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
              minLength: {
                value: 6,
                message: "Kamida 6 ta belgi kiriting",
              },
              maxLength: {
                value: 40,
                message: "40 ta belgidan oshmasin",
              },
            })}
          />
          <input
            type="password"
            placeholder="Repeat Password"
            {...register("repeatPass", {
              required: "Parolni qayta kiriting",
              validate: (value) =>
                value === getValues("password") || "Parollar bir xil emas",
            })}
          />
          <label>
            <input
              type="checkbox"
              {...register("agree", {
                required: "Rozilik berishingiz kerak",
              })}
            />{" "}
            I agree to the terms and conditions
          </label>

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </>
  );
}
export default SignUp;
