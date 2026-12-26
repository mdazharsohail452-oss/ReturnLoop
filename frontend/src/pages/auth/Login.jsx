
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import api from "../../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

 const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    // Store user details for frontend display
    sessionStorage.setItem(
      "user",
      JSON.stringify(response.data)
    );

    navigate("/");
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Login failed. Check your credentials."
    );
  } finally {
    setLoading(false);
  }
}; 
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border rounded-2xl shadow-sm p-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Return<span className="text-green-600">Loop</span>
        </h2>

        <h1 className="text-3xl font-bold mt-8">Welcome back</h1>
        <p className="text-slate-500 mt-2">
          Sign in to manage your orders and returns.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="text-sm font-medium">Email address</label>
            <div className="flex items-center border rounded-lg mt-2 px-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 outline-none text-sm"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="flex items-center border rounded-lg mt-2 px-3">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 outline-none text-sm"
                placeholder="Enter your password"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-lg py-3 flex items-center justify-center gap-2"
          >
            {loading ? "Signing in..." : "Sign in"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="text-sm text-center text-slate-500 mt-7">
          Don't have an account?{" "}
          <Link to="/register" className="text-green-700 font-semibold">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
