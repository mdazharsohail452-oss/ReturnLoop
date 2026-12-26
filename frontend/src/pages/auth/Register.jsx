import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import api from "../../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/auth/register", form);

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

        <h2 className="text-2xl font-bold text-slate-900">
          Return<span className="text-green-600">Loop</span>
        </h2>

        <h1 className="text-3xl font-bold mt-8 text-slate-900">
          Create account
        </h1>

        <p className="text-slate-500 mt-2">
          Join ReturnLoop to manage your orders and returns.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label className="text-sm font-medium">Full name</label>
            <div className="flex items-center border rounded-lg mt-2 px-3">
              <User size={18} className="text-slate-400" />
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Your name"
                className="w-full p-3 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Email address</label>
            <div className="flex items-center border rounded-lg mt-2 px-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full p-3 outline-none text-sm"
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
                minLength={8}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Minimum 8 characters"
                className="w-full p-3 outline-none text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {success && (
            <p className="text-sm text-green-600">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-lg py-3 flex items-center justify-center gap-2"
          >
            {loading ? "Creating account..." : "Create account"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="text-sm text-center text-slate-500 mt-7">
          Already have an account?{" "}
          <Link to="/login" className="text-green-700 font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}