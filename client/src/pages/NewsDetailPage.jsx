import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import http, { assetUrl } from "../api/http";

export default function NewsDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadItem = async () => {
      setLoading(true);
      try {
        const res = await http.get(`/public/news/${slug}`);
        setItem(res.data);
      } catch (_error) {
        setItem(null);
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [slug]);

  if (loading) {
    return <div className="container-main py-20 text-sm text-slate-500">Memuat detail berita...</div>;
  }

  if (!item) {
    return (
      <div className="container-main py-20">
        <p className="text-sm text-slate-500">Berita tidak ditemukan.</p>
        <Link to="/berita" className="mt-4 inline-block text-sm font-semibold text-primary-700">
          Kembali ke daftar berita
        </Link>
      </div>
    );
  }

  return (
    <article className="section-padding">
      <div className="container-main max-w-4xl">
        <p className="text-sm text-primary-700">Berita Sekolah</p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight text-slate-900">{item.title}</h1>
        <p className="mt-2 text-sm text-slate-500">
          {item.author || "Admin"} •{" "}
          {new Date(item.published_at || item.created_at).toLocaleDateString("id-ID")}
        </p>
        <img
          src={
            item.image_url
              ? assetUrl(item.image_url)
              : "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1440&auto=format&fit=crop"
          }
          alt={item.title}
          className="mt-6 h-72 w-full rounded-2xl object-cover"
        />
        <p className="mt-8 whitespace-pre-line text-base leading-relaxed text-slate-700">{item.content}</p>
      </div>
    </article>
  );
}
