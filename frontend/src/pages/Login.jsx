import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FlowButton } from "../components/ui/FlowButton";
import { HeartPulse } from "lucide-react";
import api from "../api/axios";

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#eaede9] justify-center">
      <div className="flex flex-col items-center p-5 gap-2">
        <div className="flex gap-2 items-center">
          <h1 className="text-green-800 text-3xl">Sweety</h1>
          <div className="w-9 h-9 rounded-lg bg-green-700 flex items-center justify-center shrink-0">
            <HeartPulse className="text-white w-5 h-5" />
          </div>
        </div>
        <p className="text-xs">YOUR HEALTH, IN YOUR HANDS</p>
      </div>

      <form
        onSubmit={handleLogin}
        className="flex flex-col items-center justify-center border p-5 gap-5 rounded-xl bg-[#fbfdf9] border-white w-[90%] max-w-sm"
      >
        <div className="flex flex-col gap-2 w-full">
          <h1 className="text-3xl">Welcome Back</h1>
          <p className="text-xs text-gray-500">
            Sign in to continue tracking your health.
          </p>
        </div>

        <div className="flex flex-col w-full">
          <label className="px-1 pb-1 text-sm font-medium">Email address</label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="border w-full rounded-lg px-3 py-2 text-gray-800"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="pb-1 px-1 text-sm font-medium">Password</label>
          <input
            name="password"
            type="password"
            required
            placeholder="Enter your password"
            className="border w-full rounded-lg px-3 py-2 text-gray-800"
          />
        </div>

        {error && <p className="text-sm text-red-600 w-full">{error}</p>}

        <FlowButton
          text={loading ? "Logging in..." : "Log in"}
          type="submit"
          disabled={loading}
        />

        <div className="text-xs">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="text-green-800 font-bold">
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
