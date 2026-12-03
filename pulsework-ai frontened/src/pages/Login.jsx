
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Logo from "../components/Logo";
import Button from "../components/Button";
import { loginSchema } from "../schemas/authSchema";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: ""
    }
  });

  function handleLogin(data) {
    setLoginError("");

    const savedUser = JSON.parse(
      localStorage.getItem("pulseworkUser") || "null"
    );

    if (!savedUser) {
      setLoginError("No account found. Please register first.");
      return;
    }

    const enteredEmail = data.email.trim().toLowerCase();
    const savedEmail = savedUser.email.toLowerCase();

    if (
      enteredEmail !== savedEmail ||
      data.password !== savedUser.password
    ) {
      setLoginError("Invalid email or password. Please try again.");
      return;
    }

    // Create a login session only after credential verification.
    localStorage.setItem(
      "pulseworkSession",
      JSON.stringify({
        email: savedUser.email,
        name: savedUser.name
      })
    );

    navigate("/dashboard", { replace: true });
  }

  const fieldStyle =
    "mt-2 w-full rounded-md border border-[#D9D9CF] bg-[#F8F7F2] px-4 py-3 text-sm text-[#28301C] outline-none transition focus:border-[#9A7E3B] focus:ring-2 focus:ring-[#9A7E3B]/10 placeholder:text-gray-400";

  const errorStyle = "mt-2 text-xs text-red-600";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F2EC] px-5 py-12">

      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 flex justify-center">
          <Link to="/">
            <Logo />
          </Link>
        </div>

        {/* Login Card */}
        <div className="rounded-xl border border-[#E5E4DA] bg-white px-7 py-10 shadow-[0_8px_35px_rgba(40,48,28,0.06)] sm:px-10">

          {/* Heading */}
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7E3B]">
              Welcome back
            </p>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#28301C]">
              Sign in to Pulsework
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Enter your account details to continue to your workspace.
            </p>
          </div>

          {/* Registration Success Message */}
          {location.state?.registered && (
            <div className="mb-6 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Account created successfully! Please login to continue.
            </div>
          )}

          {/* Login Form */}
          <form
            onSubmit={handleSubmit(handleLogin)}
            className="space-y-6"
          >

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
                  placeholder="Enter your password"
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
            </div>

            {/* Login Error */}
            {loginError && (
              <p className="rounded-md border border-red-100 bg-red-50 px-3 py-3 text-sm text-red-600">
                {loginError}
              </p>
            )}

            {/* Submit */}
            <div className="pt-2">
              <Button
                type="submit"
                className="w-full rounded-md py-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Login"}
              </Button>
            </div>

          </form>

          {/* Register Link */}
          <div className="mt-8 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#8B7137] hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>

        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Pulsework AI. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;
