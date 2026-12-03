
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Logo from "../components/Logo";
import Button from "../components/Button";
import { registerSchema } from "../schemas/authSchema";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  function handleRegister(data) {
    const existingUser = JSON.parse(
      localStorage.getItem("pulseworkUser") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === data.email.toLowerCase()
    ) {
      alert("An account with this email already exists. Please login.");
      return;
    }

    const user = {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password
    };

    localStorage.setItem("pulseworkUser", JSON.stringify(user));

    // Registration does not automatically log the user in.
    localStorage.removeItem("pulseworkSession");

    navigate("/login", {
      state: { registered: true }
    });
  }

  const fieldStyle =
    "mt-2 w-full rounded-md border border-[#D9D9CF] bg-white px-4 py-3 text-sm text-[#28301C] outline-none transition focus:border-[#9A7E3B] focus:ring-2 focus:ring-[#9A7E3B]/10 placeholder:text-gray-400";

  const errorStyle = "mt-2 text-xs text-red-600";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F2EC] px-5 py-10">

      <div className="w-full max-w-[440px]">

        {/* Brand */}
        <div className="mb-8 flex justify-center">
          <Link to="/">
            <Logo />
          </Link>
        </div>

        {/* Registration Card */}
        <div className="rounded-xl border border-[#E5E4DA] bg-white px-7 py-9 shadow-[0_8px_35px_rgba(40,48,28,0.06)] sm:px-10">

          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7E3B]">
              Create an account
            </p>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#28301C]">
              Get started with Pulsework
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Create your account to manage your tasks and workflow.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(handleRegister)}
            className="space-y-5"
          >

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-[#323D25]"
              >
                Full name
              </label>

              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                {...register("name")}
                className={fieldStyle}
              />

              {errors.name && (
                <p className={errorStyle}>
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-[#323D25]"
              >
                Work email
              </label>

              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register("email")}
                className={fieldStyle}
              />

              {errors.email && (
                <p className={errorStyle}>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-[#323D25]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  {...register("password")}
                  className={`${fieldStyle} pr-16`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-xs font-medium text-[#9A7E3B]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className={errorStyle}>
                  {errors.password.message}
                </p>
              )}

              <p className="mt-2 text-xs leading-5 text-gray-400">
                Use at least 8 characters, including uppercase,
                lowercase and a number.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-[#323D25]"
              >
                Confirm password
              </label>

              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                {...register("confirmPassword")}
                className={fieldStyle}
              />

              {errors.confirmPassword && (
                <p className={errorStyle}>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <Button
                type="submit"
                className="w-full rounded-md py-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </Button>
            </div>

          </form>

          {/* Login Link */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#8B7137] hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Pulsework AI. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Register;
