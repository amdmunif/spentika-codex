const missions = [
  "Menyelenggarakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan.",
  "Menanamkan nilai kedisiplinan, integritas, dan kepedulian sosial.",
  "Mendorong literasi digital, budaya riset, dan inovasi peserta didik.",
  "Membangun kemitraan strategis dengan orang tua dan masyarakat."
];

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-main space-y-10">
        <section className="rounded-2xl bg-white p-7 shadow-soft md:p-10">
          <h1 className="text-3xl font-semibold text-slate-900">Tentang Kami</h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            SMP Negeri 3 Kaliakajar merupakan satuan pendidikan tingkat SMP yang berlokasi di Desa
            Kembaran, Kecamatan Kalikajar, Kabupaten Wonosobo. Sekolah berkomitmen untuk menghadirkan
            pendidikan yang bermutu, inklusif, dan relevan dengan kebutuhan zaman.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-100 bg-white p-7">
            <h2 className="text-xl font-semibold text-slate-900">Visi</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Menjadi sekolah menengah pertama yang unggul dalam prestasi, berkarakter luhur, serta
              adaptif terhadap perkembangan ilmu pengetahuan dan teknologi.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-100 bg-white p-7">
            <h2 className="text-xl font-semibold text-slate-900">Misi</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
              {missions.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-100 bg-white p-7">
            <h2 className="text-xl font-semibold text-slate-900">Sejarah Singkat</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Sejak didirikan, SMP Negeri 3 Kaliakajar konsisten meningkatkan kualitas layanan
              pendidikan melalui penguatan manajemen sekolah, inovasi pembelajaran, dan pengembangan
              sarana prasarana.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-100 bg-white p-7">
            <h2 className="text-xl font-semibold text-slate-900">Sambutan Kepala Sekolah</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Selamat datang di website resmi SMP Negeri 3 Kaliakajar. Kami percaya bahwa kolaborasi
              yang kuat antara sekolah, keluarga, dan masyarakat menjadi fondasi utama bagi lahirnya
              generasi unggul yang berkarakter.
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}
