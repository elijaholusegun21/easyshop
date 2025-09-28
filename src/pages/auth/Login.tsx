import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, clearAuthState } from "../../features/auth/authSlice";
import type { AppDispatch, RootState } from "../../app/store";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, success } = useSelector(
    (state: RootState) => state.auth
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // 🔹 Clear old messages when mounting
  useEffect(() => {
    dispatch(clearAuthState());
  }, [dispatch]);

  // 🔹 Handle success + auto-redirect
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        dispatch(clearAuthState());
        navigate("/"); // redirect to home
      }, 2000); // show message for 2s
      return () => clearTimeout(timer);
    }
  }, [success, dispatch, navigate]);

  // 🔹 Auto-clear error
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearAuthState());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ username, password }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 sm:mt-10">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full transform hover:scale-105 transition duration-300 ease-in-out">
        <h2 className="text-3xl font-bold font-sans text-center mb-6 text-gray-700">
          Login
        </h2>

        {error && (
          <div className="bg-red-500 text-white p-2 mb-4 text-center rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500 text-white p-2 mb-4 text-center rounded">
            {success} 🎉
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="username"
              className="block font-mono text-gray-600 mb-2"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              className="border border-blue-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block font-mono text-gray-600 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="border border-blue-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 focus:outline-none"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white font-semibold rounded-lg py-2 px-4 w-full hover:bg-blue-600 transition duration-500 cursor-pointer disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-center font-serif">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
