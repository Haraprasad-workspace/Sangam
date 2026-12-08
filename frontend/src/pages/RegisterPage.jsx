import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import Swal from "sweetalert2";
const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const base_url = import.meta.env.VITE_API_BASE;
  const googleauth = `${base_url}/auth/google`;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${base_url}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      const result = await res.json();
      
            if (res.ok) {
              console.log(result);
              navigate('/home')
            }
            else {
              Swal.fire({
              title: "Login Failed",
              text: result.message || "Something went wrong. Please try again.",
              icon: "error",
              showCloseButton: true,
            });
            }
          } catch (error) {
            console.error(error);
      
            Swal.fire({
              title: "Error",
              text: "Unable to connect to the server. Please try again later.",
              icon: "error",
              showCloseButton: true,
            });
          }
  };

  return (
    <div className="w-full h-screen flex font-oswald flex-col">
      <div className="Register-box flex flex-col w-fit h-auto m-auto p-5 md:p-7 rounded-card border border-border/70 bg-surface/60 shadow-2xl backdrop-blur-xl">
        <p className="text-2xl md:text-3xl font-bold m-auto text-text">Register</p>
        <div className="register-form flex flex-col p-5 mt-5">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="md:text-xl text-xs"
          >
            {/* Email input */}
            <input
              type="email"
              placeholder="Enter your email Id"
              {...register("email", { required: "Email is required" })}
              className="sangam-input mb-3 font-semibold"
            />
            {errors.email && (
              <p className="text-error">{errors.email.message}</p>
            )}

            {/* name input  */}

            <input
              type="text"
              placeholder="Enter your name "
              {...register("name", { required: "name is required" })}
              className="sangam-input mb-3 font-semibold"
            />
            {errors.name && (
              <p className="text-error">{errors.name.message}</p>
            )}

            {/* Password input */}
            <div className="relative mb-3">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="sangam-input pr-12 font-semibold"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-error">{errors.password.message}</p>
            )}

            {/* Confirm Password */}
            <div className="relative mb-3">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                {...register("confirmPassword", {
                  required: "Confirm password is required",
                  validate: (val) =>
                    val === watch("password") || "Passwords do not match",
                })}
                className="sangam-input pr-12 font-semibold"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((visible) => !visible)}
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                title={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                {showConfirmPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-error">{errors.confirmPassword.message}</p>
            )}

            {/* Submit button */}
            <div className="submit-bttn flex flex-col">
              <input
                type="submit"
                value="Register"
                className="sangam-button sangam-button-primary mt-3 mx-auto w-fit cursor-pointer"
              />
              <p className="text-center font-bold mt-4 mb-2">OR</p>
            </div>

            {/* Google Sign up */}
            <div className="google_signin flex flex-col justify-center">
              <p className="text-center font-bold text-xs md:text-xl mb-2">
                Sign Up with Google
              </p>
              <a href={googleauth}>
                <img
                  src="/assets/google_icon.svg"
                  alt="Google signup"
                  className="rounded-full w-5 md:w-8 m-auto"
                />
              </a>
            </div>

            {/* Already have account */}
            <div className="flex flex-col justify-center mt-5 mb-2 px-5 py-4">
              <p className="m-auto text-xs md:text-xl">
                Already have an account?{" "}
                <span className="text-text underline decoration-primary underline-offset-4">
                  <a href="/login">Login here</a>
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
