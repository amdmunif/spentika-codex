export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 py-10 text-slate-200">
      <div className="container-main grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">SMP Negeri 3 Kaliakajar</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Desa Kembaran, Kecamatan Kalikajar, Kabupaten Wonosobo
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-100">Kontak</h4>
          <p className="mt-3 text-sm text-slate-300">Email: info@smpn3kaliakajar.sch.id</p>
          <p className="text-sm text-slate-300">Telepon: (0286) 123456</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-100">Komitmen</h4>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Mewujudkan layanan pendidikan bermutu, berkarakter, dan adaptif terhadap perkembangan
            zaman.
          </p>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} SMP Negeri 3 Kaliakajar. Hak cipta dilindungi.
      </p>
    </footer>
  );
}
