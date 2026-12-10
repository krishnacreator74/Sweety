import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FlowButton } from "../components/ui/FlowButton";
import api from "../api/axios";
import { HeartPulse } from "lucide-react";

function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/signup", {
        name,
        email,
        password,
      });

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#eaede9] justify-center">
      <div className="flex flex-col items-center p-5 gap-2">
        <div className="flex gap-2">
          <h1 className="text-green-800 text-3xl">Sweety</h1>
          <div className="w-9 h-9 rounded-lg bg-green-700 flex items-center justify-center shrink-0">
            <HeartPulse className="text-white w-5 h-5" />
          </div>
        </div>
        <p className="text-xs">YOUR HEALTH, IN YOUR HANDS</p>
      </div>

      <form
        onSubmit={handleRegister}
        className="flex flex-col items-center justify-center border p-5 gap-4 rounded-xl bg-[#fbfdf9] border-white w-[90%] max-w-sm"
      >
        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-3xl">Welcome</h1>
          <p className="text-xs text-gray-500">
            Sign up to start tracking your health.
          </p>
        </div>

        <div className="flex flex-col w-full">
          <label className="px-1 pb-1 text-sm font-medium">Name</label>
          <input
            name="name"
            type="text"
            required
            placeholder="Enter your name"
            className="border w-full rounded-lg px-3 py-2 text-gray-800"
          />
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
          <label className="px-1 pb-1 text-sm font-medium">Password</label>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            placeholder="Enter your password"
            className="border w-full rounded-lg px-3 py-2 text-gray-800"
          />
        </div>

        <div className="flex flex-col w-full">
          <label className="px-1 pb-1 text-sm font-medium">
            Confirm password
          </label>
          <input
            name="confirmPassword"
            type="password"
            required
            minLength={8}
            placeholder="Confirm your password"
            className="border w-full rounded-lg px-3 py-2 text-gray-800"
          />
        </div>

        {error && <p className="text-sm text-red-600 w-full">{error}</p>}

        <FlowButton
          text={loading ? "Creating account..." : "Sign up"}
          type="submit"
          disabled={loading}
        />

        <p className="text-xs">
          Already have an account?{" "}
          <Link to="/login" className="text-green-800 font-bold">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
