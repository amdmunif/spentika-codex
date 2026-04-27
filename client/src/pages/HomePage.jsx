import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { assetUrl } from "../api/http";
import http from "../api/http";

const features = [
  {
    title: "Pembinaan Karakter",
    description: "Pembelajaran terintegrasi untuk membentuk peserta didik berintegritas dan berempati."
  },
  {
    title: "Akademik Berkualitas",
    description: "Kurikulum adaptif dengan pendampingan guru profesional dan evaluasi berkelanjutan."
  },
  {
    title: "Ekosistem Prestasi",
    description: "Fasilitasi kompetisi akademik dan non-akademik untuk menumbuhkan daya saing positif."
  }
];

export default function HomePage() {
  const [stats, setStats] = useState({ students: 352, teachers: 34, achievements: 58 });
  const [news, setNews] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsRes, newsRes] = await Promise.all([
          http.get("/public/stats"),
          http.get("/public/news?page=1&limit=3")
        ]);
        setStats(statsRes.data);
        setNews(newsRes.data.data || []);
      } catch (_error) {
        setNews([]);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden bg-primary-900">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1880&auto=format&fit=crop"
          alt="Lingkungan sekolah"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container-main relative section-padding text-white">
          <div className="max-w-3xl fade-up">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              SMP Negeri 3 Kaliakajar
            </p>
            <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
              Mewujudkan Generasi Unggul, Berkarakter, dan Berprestasi
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-blue-100 md:text-base">
              Sekolah menengah pertama yang mengedepankan mutu akademik, penguatan karakter, dan
              pengembangan potensi peserta didik secara holistik.
            </p>
            <Link
              to="/ppdb"
              className="mt-8 inline-block rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-slate-900 transition hover:opacity-90"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="mb-10 max-w-xl">
            <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">Keunggulan Sekolah</h2>
            <p className="mt-3 text-sm text-slate-600 md:text-base">
              Pendekatan pendidikan modern dengan lingkungan belajar kondusif dan kolaboratif.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-soft transition hover:-translate-y-1"
              >
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-50 py-14">
        <div className="container-main grid gap-6 md:grid-cols-3">
          <StatCard label="Siswa Aktif" value={stats.students} />
          <StatCard label="Tenaga Pendidik" value={stats.teachers} />
          <StatCard label="Capaian Prestasi" value={stats.achievements} suffix="+" />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">Berita Terkini</h2>
              <p className="mt-2 text-sm text-slate-600">Informasi terbaru kegiatan sekolah.</p>
            </div>
            <Link to="/berita" className="text-sm font-semibold text-primary-700">
              Lihat Semua
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.slug}`}
                className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft"
              >
                <img
                  src={
                    item.image_url
                      ? assetUrl(item.image_url)
                      : "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"
                  }
                  alt={item.title}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="line-clamp-2 text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value, suffix = "" }) {
  return (
    <article className="rounded-xl bg-white p-6 text-center shadow-soft">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-primary-700">
        {value}
        {suffix}
      </p>
    </article>
  );
}
