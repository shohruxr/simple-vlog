import { useNavigate, useOutletContext } from "react-router-dom";
import type { User } from "../types/user";
import "./Settings.css";
import { updateUser } from "../api/user";
import { useForm } from "react-hook-form";
import { ApiError } from "../api/apiError";

type OutletContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

function Settings() {
  const { user, setUser } = useOutletContext<OutletContextType>();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: user?.username,
      email: user?.email,
      bio: user?.bio,
      image: user?.image,
      password: "",
    },
  });

  async function onSubmit(data) {
    try {
      const updatedData = { ...data };

      if (!updatedData.password) {
        delete updatedData.password;
      }

      const updatedUser = await updateUser(data);
      setUser(updatedUser);

      reset({
        username: updatedUser.username,
        email: updatedUser.email,
        bio: updatedUser.bio || "",
        image: updatedUser.image || "",
        password: "",
      });
      alert("Settings successfully updated!");
    } catch (error) {
      alert(error);
      console.log(error);
      if (error instanceof ApiError) {
        console.error(error.errors);
      }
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

      <form className="settings-form" onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Username"
          {...register("username", {
            required: "Username kiriting",
          })}
        />
        <input
          type="email"
          {...register("email", {
            required: "Email kiriting",
          })}
        />

        <textarea placeholder="Input your bio" {...register("bio")} />

        <input
          placeholder="Avatar image (URL)"
          {...register("image", {
            validate: (value) =>
              !value ||
              /^https?:\/\/.+/i.test(value) ||
              "To'g'ri image URL kiriting",
          })}
        />
        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            validate: (value) =>
              !value ||
              (value.length >= 6 && value.length <= 40) ||
              "Password 6–40 ta belgi bo'lishi kerak",
          })}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}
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
