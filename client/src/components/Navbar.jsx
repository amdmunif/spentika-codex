import { Menu, X, School } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Beranda" },
  { to: "/tentang", label: "Tentang Kami" },
  { to: "/akademik", label: "Akademik" },
  { to: "/berita", label: "Berita" },
  { to: "/galeri", label: "Galeri" },
  { to: "/ppdb", label: "PPDB" },
  { to: "/kontak", label: "Kontak" }
];

const activeClass = "text-primary-700";
const normalClass = "text-slate-700 hover:text-primary-700";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <div className="container-main flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-lg bg-primary-100 p-2 text-primary-700">
            <School size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">SMP Negeri 3 Kaliakajar</p>
            <p className="text-xs text-slate-500">Sekolah Menengah Pertama</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? activeClass : normalClass}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/admin"
            className="rounded-lg bg-primary-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600"
          >
            Admin
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="container-main space-y-3 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block text-sm font-medium ${isActive ? activeClass : normalClass}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="inline-block rounded-lg bg-primary-700 px-4 py-2 text-sm font-semibold text-white"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
