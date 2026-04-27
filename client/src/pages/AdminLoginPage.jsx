import { useState } from "react";
import { useNavigate } from "react-router-dom";
import http from "../api/http";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setLoading(true);
    setInfo("");
    try {
      const res = await http.post("/auth/login", { email, password });
      localStorage.setItem("smpn3_token", res.data.token);
      navigate("/admin/dashboard");
    } catch (error) {
      setInfo(error.response?.data?.message || "Login gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <form onSubmit={login} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-soft">
        <h1 className="text-2xl font-semibold text-slate-900">Login Admin</h1>
        <p className="mt-2 text-sm text-slate-600">Panel manajemen SMP Negeri 3 Kaliakajar</p>
        <div className="mt-6 space-y-4">
          <Field label="Email" type="email" value={email} onChange={setEmail} />
          <Field label="Password" type="password" value={password} onChange={setPassword} />
        </div>
        {info && <p className="mt-4 text-sm font-medium text-red-600">{info}</p>}
        <button
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-primary-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:opacity-50"
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-600"
      />
    </div>
  );
}
