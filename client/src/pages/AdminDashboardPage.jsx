import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import http, { assetUrl } from "../api/http";

const tabs = ["Berita", "Galeri", "PPDB", "Kontak"];

const emptyNewsForm = {
  id: null,
  title: "",
  excerpt: "",
  content: "",
  author: "Admin",
  is_published: 1,
  image: null
};

const emptyGalleryForm = {
  id: null,
  title: "",
  description: "",
  category: "Kegiatan",
  image: null
};

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("Berita");
  const [news, setNews] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [applications, setApplications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [newsForm, setNewsForm] = useState(emptyNewsForm);
  const [galleryForm, setGalleryForm] = useState(emptyGalleryForm);
  const [info, setInfo] = useState("");
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const [newsRes, galleryRes, appRes, contactRes] = await Promise.all([
        http.get("/admin/news?limit=100&page=1"),
        http.get("/admin/gallery"),
        http.get("/admin/applications"),
        http.get("/admin/contacts")
      ]);
      setNews(newsRes.data.data || []);
      setGallery(galleryRes.data || []);
      setApplications(appRes.data || []);
      setContacts(contactRes.data || []);
    } catch (_error) {
      localStorage.removeItem("smpn3_token");
      navigate("/admin");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const summary = useMemo(
    () => [
      { label: "Total Berita", value: news.length },
      { label: "Total Galeri", value: gallery.length },
      { label: "Pendaftar PPDB", value: applications.length },
      { label: "Pesan Masuk", value: contacts.length }
    ],
    [news.length, gallery.length, applications.length, contacts.length]
  );

  const submitNews = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(newsForm).forEach(([key, value]) => {
      if (value !== null && value !== undefined) fd.append(key, value);
    });
    try {
      if (newsForm.id) await http.put(`/admin/news/${newsForm.id}`, fd);
      else await http.post("/admin/news", fd);
      setInfo("Data berita berhasil disimpan.");
      setNewsForm(emptyNewsForm);
      loadData();
    } catch (error) {
      setInfo(error.response?.data?.message || "Gagal menyimpan berita.");
    }
  };

  const submitGallery = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(galleryForm).forEach(([key, value]) => {
      if (value !== null && value !== undefined) fd.append(key, value);
    });
    try {
      if (galleryForm.id) await http.put(`/admin/gallery/${galleryForm.id}`, fd);
      else await http.post("/admin/gallery", fd);
      setInfo("Data galeri berhasil disimpan.");
      setGalleryForm(emptyGalleryForm);
      loadData();
    } catch (error) {
      setInfo(error.response?.data?.message || "Gagal menyimpan galeri.");
    }
  };

  const logout = () => {
    localStorage.removeItem("smpn3_token");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-main flex h-16 items-center justify-between">
          <h1 className="text-lg font-semibold text-slate-900">Dashboard Admin SMPN 3 Kaliakajar</h1>
          <button onClick={logout} className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
            Keluar
          </button>
        </div>
      </header>

      <div className="container-main py-8">
        {info && <p className="mb-4 rounded-lg bg-primary-50 px-4 py-3 text-sm text-primary-800">{info}</p>}
        <section className="grid gap-4 md:grid-cols-4">
          {summary.map((item) => (
            <article key={item.label} className="rounded-xl bg-white p-4 shadow-sm">
              <p className="text-xs uppercase text-slate-500">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-primary-700">{item.value}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-xl bg-white p-4 shadow-sm">
          <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  activeTab === tab ? "bg-primary-700 text-white" : "bg-slate-100 text-slate-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "Berita" && (
            <div className="mt-6 grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
              <form onSubmit={submitNews} className="space-y-3 rounded-xl border border-slate-100 p-4">
                <h2 className="font-semibold text-slate-900">{newsForm.id ? "Edit Berita" : "Tambah Berita"}</h2>
                <Input
                  label="Judul"
                  value={newsForm.title}
                  onChange={(v) => setNewsForm((p) => ({ ...p, title: v }))}
                />
                <Input
                  label="Ringkasan"
                  value={newsForm.excerpt}
                  onChange={(v) => setNewsForm((p) => ({ ...p, excerpt: v }))}
                />
                <TextArea
                  label="Konten"
                  value={newsForm.content}
                  onChange={(v) => setNewsForm((p) => ({ ...p, content: v }))}
                />
                <Input
                  label="Penulis"
                  value={newsForm.author}
                  onChange={(v) => setNewsForm((p) => ({ ...p, author: v }))}
                />
                <label className="block text-sm font-medium text-slate-700">
                  Gambar
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewsForm((p) => ({ ...p, image: e.target.files?.[0] || null }))}
                    className="mt-1 block w-full text-sm"
                  />
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(newsForm.is_published)}
                    onChange={(e) =>
                      setNewsForm((p) => ({
                        ...p,
                        is_published: e.target.checked ? 1 : 0
                      }))
                    }
                  />
                  Publikasikan
                </label>
                <button className="rounded-lg bg-primary-700 px-4 py-2 text-sm font-semibold text-white">
                  Simpan Berita
                </button>
              </form>

              <div className="space-y-4">
                {news.map((item) => (
                  <article key={item.id} className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-xs text-slate-500">{item.excerpt}</p>
                      </div>
                      {item.image_url && (
                        <img src={assetUrl(item.image_url)} alt={item.title} className="h-14 w-20 rounded object-cover" />
                      )}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => setNewsForm({ ...item, content: "", image: null })}
                        className="rounded-md bg-slate-900 px-3 py-1.5 text-xs text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={async () => {
                          await http.delete(`/admin/news/${item.id}`);
                          loadData();
                        }}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-xs text-white"
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Galeri" && (
            <div className="mt-6 grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
              <form onSubmit={submitGallery} className="space-y-3 rounded-xl border border-slate-100 p-4">
                <h2 className="font-semibold text-slate-900">
                  {galleryForm.id ? "Edit Galeri" : "Tambah Galeri"}
                </h2>
                <Input
                  label="Judul"
                  value={galleryForm.title}
                  onChange={(v) => setGalleryForm((p) => ({ ...p, title: v }))}
                />
                <Input
                  label="Kategori"
                  value={galleryForm.category}
                  onChange={(v) => setGalleryForm((p) => ({ ...p, category: v }))}
                />
                <TextArea
                  label="Deskripsi"
                  value={galleryForm.description}
                  onChange={(v) => setGalleryForm((p) => ({ ...p, description: v }))}
                />
                <label className="block text-sm font-medium text-slate-700">
                  Gambar
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setGalleryForm((p) => ({ ...p, image: e.target.files?.[0] || null }))}
                    className="mt-1 block w-full text-sm"
                  />
                </label>
                <button className="rounded-lg bg-primary-700 px-4 py-2 text-sm font-semibold text-white">
                  Simpan Galeri
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2">
                {gallery.map((item) => (
                  <article key={item.id} className="rounded-xl border border-slate-100 p-4">
                    <img src={assetUrl(item.image_url)} alt={item.title} className="h-32 w-full rounded object-cover" />
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">{item.title}</h3>
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => setGalleryForm({ ...item, image: null })}
                        className="rounded-md bg-slate-900 px-3 py-1.5 text-xs text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={async () => {
                          await http.delete(`/admin/gallery/${item.id}`);
                          loadData();
                        }}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-xs text-white"
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === "PPDB" && (
            <div className="mt-6 space-y-3">
              {applications.map((item) => (
                <article key={item.id} className="rounded-lg border border-slate-100 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{item.full_name}</p>
                      <p className="text-xs text-slate-500">
                        NISN: {item.nisn} • Asal: {item.previous_school}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={item.status}
                        onChange={async (e) => {
                          await http.patch(`/admin/applications/${item.id}/status`, { status: e.target.value });
                          loadData();
                        }}
                        className="rounded border border-slate-200 px-2 py-1 text-xs"
                      >
                        <option>Menunggu Verifikasi</option>
                        <option>Lolos Tahap Administrasi</option>
                        <option>Ditolak</option>
                      </select>
                      <button
                        onClick={async () => {
                          await http.delete(`/admin/applications/${item.id}`);
                          loadData();
                        }}
                        className="rounded bg-red-600 px-3 py-1 text-xs text-white"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === "Kontak" && (
            <div className="mt-6 space-y-3">
              {contacts.map((item) => (
                <article key={item.id} className="rounded-lg border border-slate-100 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.name} - {item.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{item.email}</p>
                      <p className="mt-2 text-sm text-slate-600">{item.message}</p>
                    </div>
                    <div className="flex gap-2">
                      {!item.is_read && (
                        <button
                          onClick={async () => {
                            await http.patch(`/admin/contacts/${item.id}/read`);
                            loadData();
                          }}
                          className="rounded bg-primary-700 px-3 py-1 text-xs text-white"
                        >
                          Tandai Dibaca
                        </button>
                      )}
                      <button
                        onClick={async () => {
                          await http.delete(`/admin/contacts/${item.id}`);
                          loadData();
                        }}
                        className="rounded bg-red-600 px-3 py-1 text-xs text-white"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Input({ label, value, onChange }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        required
        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
      />
    </label>
  );
}

function TextArea({ label, value, onChange }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <textarea
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        required
        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
      />
    </label>
  );
}
