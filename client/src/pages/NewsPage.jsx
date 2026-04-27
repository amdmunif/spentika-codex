import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import http, { assetUrl } from "../api/http";

export default function NewsPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      try {
        const res = await http.get("/public/news", { params: { page, limit: 6, search } });
        setItems(res.data.data || []);
        setTotalPages(res.data.pagination?.totalPages || 1);
      } catch (_error) {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    loadNews();
  }, [page, search]);

  return (
    <div className="section-padding">
      <div className="container-main">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Berita & Kegiatan</h1>
            <p className="mt-2 text-sm text-slate-600">Informasi kegiatan sekolah dan pencapaian terbaru.</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Cari berita..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary-600"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-slate-500">Memuat berita...</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.slug}`}
                className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft"
              >
                <img
                  src={
                    item.image_url
                      ? assetUrl(item.image_url)
                      : "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop"
                  }
                  alt={item.title}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((v) => Math.max(v - 1, 1))}
            disabled={page === 1}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm disabled:opacity-50"
          >
            Sebelumnya
          </button>
          <span className="text-sm text-slate-600">
            Halaman {page} dari {Math.max(totalPages, 1)}
          </span>
          <button
            onClick={() => setPage((v) => Math.min(v + 1, totalPages))}
            disabled={page >= totalPages}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm disabled:opacity-50"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}
