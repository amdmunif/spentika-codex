import { useState } from "react";
import http from "../api/http";

const initialForm = {
  full_name: "",
  nisn: "",
  gender: "Laki-laki",
  birth_place: "",
  birth_date: "",
  parent_name: "",
  parent_phone: "",
  address: "",
  previous_school: "",
  message: ""
};

export default function PPDBPage() {
  const [form, setForm] = useState(initialForm);
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setInfo("");
    try {
      const res = await http.post("/public/applications", form);
      setInfo(res.data.message || "Pendaftaran berhasil dikirim.");
      setForm(initialForm);
    } catch (error) {
      setInfo(error.response?.data?.message || "Terjadi kendala saat mengirim pendaftaran.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-padding">
      <div className="container-main grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <section className="rounded-2xl bg-primary-900 p-8 text-white">
          <h1 className="text-3xl font-semibold">PPDB Online</h1>
          <p className="mt-4 text-sm leading-relaxed text-blue-100">
            Sistem pendaftaran peserta didik baru SMP Negeri 3 Kaliakajar dirancang praktis, cepat,
            dan transparan.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-blue-100">
            <li>• Isi data dengan lengkap dan benar.</li>
            <li>• Pastikan nomor telepon aktif untuk verifikasi.</li>
            <li>• Tim PPDB akan menghubungi calon peserta didik.</li>
          </ul>
        </section>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Form Pendaftaran</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input label="Nama Lengkap" name="full_name" value={form.full_name} onChange={handleChange} required />
            <Input label="NISN" name="nisn" value={form.nisn} onChange={handleChange} required />
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Jenis Kelamin</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
            <Input label="Tempat Lahir" name="birth_place" value={form.birth_place} onChange={handleChange} required />
            <Input
              label="Tanggal Lahir"
              type="date"
              name="birth_date"
              value={form.birth_date}
              onChange={handleChange}
              required
            />
            <Input
              label="Nama Orang Tua/Wali"
              name="parent_name"
              value={form.parent_name}
              onChange={handleChange}
              required
            />
            <Input
              label="Nomor Telepon Orang Tua"
              name="parent_phone"
              value={form.parent_phone}
              onChange={handleChange}
              required
            />
            <Input
              label="Asal Sekolah"
              name="previous_school"
              value={form.previous_school}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium text-slate-700">Alamat</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              rows="3"
              required
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium text-slate-700">Catatan Tambahan</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          {info && <p className="mt-4 text-sm font-medium text-primary-700">{info}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 rounded-lg bg-primary-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:opacity-50"
          >
            {loading ? "Mengirim..." : "Kirim Pendaftaran"}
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
