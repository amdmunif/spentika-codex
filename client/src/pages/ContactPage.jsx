import { useState } from "react";
import http from "../api/http";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setInfo("");
    try {
      const res = await http.post("/public/contacts", form);
      setInfo(res.data.message || "Pesan berhasil dikirim.");
      setForm(initialForm);
    } catch (error) {
      setInfo(error.response?.data?.message || "Terjadi kendala saat mengirim pesan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-padding">
      <div className="container-main grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <section className="rounded-2xl border border-slate-100 bg-white p-8">
          <h1 className="text-3xl font-semibold text-slate-900">Kontak Sekolah</h1>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p>Alamat: Desa Kembaran, Kec. Kalikajar, Kab. Wonosobo</p>
            <p>Email: info@smpn3kaliakajar.sch.id</p>
            <p>Telepon: (0286) 123456</p>
          </div>
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-100">
            <iframe
              title="Lokasi SMP Negeri 3 Kaliakajar"
              src="https://maps.google.com/maps?q=Kalikajar%20Wonosobo&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </section>

        <form onSubmit={submit} className="rounded-2xl bg-white p-8 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Form Pesan</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input label="Nama" name="name" value={form.name} onChange={handleChange} required />
            <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
            <Input label="Telepon" name="phone" value={form.phone} onChange={handleChange} />
            <Input label="Subjek" name="subject" value={form.subject} onChange={handleChange} required />
          </div>
          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium text-slate-700">Pesan</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={6}
              required
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          {info && <p className="mt-4 text-sm font-medium text-primary-700">{info}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 rounded-lg bg-primary-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:opacity-50"
          >
            {loading ? "Mengirim..." : "Kirim Pesan"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <input
        {...props}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary-600"
      />
    </div>
  );
}
