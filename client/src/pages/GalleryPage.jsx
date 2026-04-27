import { useEffect, useState } from "react";
import http, { assetUrl } from "../api/http";

export default function GalleryPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const loadGallery = async () => {
      try {
        const res = await http.get("/public/gallery");
        setItems(res.data || []);
      } catch (_error) {
        setItems([]);
      }
    };
    loadGallery();
  }, []);

  return (
    <div className="section-padding">
      <div className="container-main">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900">Galeri Sekolah</h1>
          <p className="mt-2 text-sm text-slate-600">Dokumentasi fasilitas dan kegiatan pembelajaran.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure key={item.id} className="overflow-hidden rounded-xl border border-slate-100 bg-white">
              <img
                src={
                  item.image_url
                    ? assetUrl(item.image_url)
                    : "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=1200&auto=format&fit=crop"
                }
                alt={item.title}
                className="h-52 w-full object-cover"
              />
              <figcaption className="p-4">
                <h2 className="text-sm font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-1 text-xs text-slate-500">{item.category || "Kegiatan"}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
