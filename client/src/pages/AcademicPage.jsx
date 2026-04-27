const programs = [
  {
    title: "Kurikulum Merdeka Berbasis Proyek",
    description:
      "Implementasi kurikulum yang mendorong kemandirian belajar, kolaborasi, dan pemecahan masalah nyata."
  },
  {
    title: "Program Literasi dan Numerasi",
    description:
      "Pendampingan intensif untuk peningkatan kompetensi dasar dengan asesmen formatif berkala."
  },
  {
    title: "Kelas Penguatan Sains dan Teknologi",
    description:
      "Fokus pada eksperimen, riset sederhana, serta pemanfaatan perangkat digital untuk pembelajaran."
  }
];

const ekskul = [
  "Pramuka",
  "PMR",
  "Paskibra",
  "Futsal",
  "Seni Tari",
  "Seni Musik",
  "Karya Ilmiah Remaja",
  "Tahfiz dan Keagamaan"
];

export default function AcademicPage() {
  return (
    <div className="section-padding">
      <div className="container-main space-y-8">
        <section className="rounded-2xl bg-white p-8 shadow-soft">
          <h1 className="text-3xl font-semibold text-slate-900">Akademik</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
            SMP Negeri 3 Kaliakajar menyelenggarakan layanan akademik yang terstruktur, berorientasi
            capaian kompetensi, dan mendukung perkembangan karakter peserta didik secara menyeluruh.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {programs.map((item) => (
            <article key={item.title} className="rounded-xl border border-slate-100 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-8">
          <h2 className="text-xl font-semibold text-slate-900">Ekstrakurikuler</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {ekskul.map((item) => (
              <div key={item} className="rounded-lg bg-primary-50 px-4 py-3 text-sm font-medium text-primary-900">
                {item}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
