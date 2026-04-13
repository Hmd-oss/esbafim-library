import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, Users, ArrowRightLeft, BarChart3,
  Settings, Menu, X, GraduationCap, Bell, Search, UserPen,
  FolderTree, CalendarCheck, LogOut,
} from "lucide-react";

const navSections = [
  {
    label: "Principal",
    items: [{ to: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard }],
  },
  {
    label: "Gestion",
    items: [
      { to: "/livres", label: "Livres", icon: BookOpen },
      { to: "/auteurs", label: "Auteurs", icon: UserPen },
      { to: "/categories", label: "Catégories", icon: FolderTree },
    ],
  },
  {
    label: "Transactions",
    items: [
      { to: "/emprunts", label: "Emprunts", icon: ArrowRightLeft },
      { to: "/reservations", label: "Réservations", icon: CalendarCheck },
    ],
  },
  {
    label: "Administration",
    // Cette section sera filtrée plus bas pour les Bibliothécaires
    items: [
      { to: "/utilisateurs", label: "Utilisateurs", icon: Users },
      { to: "/rapports", label: "Rapports", icon: BarChart3 },
      { to: "/parametres", label: "Paramètres", icon: Settings },
    ],
  },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Récupération sécurisée des infos de l'utilisateur
  const user = JSON.parse(localStorage.getItem("user") || '{"name": "Inconnu", "first_name": "", "role": "Utilisateur"}');

  // --- LOGIQUE DE FILTRAGE DES MENUS ---
  const filteredNav = navSections.filter(section => {
    // Si c'est la section Administration et que l'utilisateur est Bibliothécaire, on la cache
    if (section.label === "Administration" && user.role === "Bibliothécaire") {
      return false;
    }
    return true;
  });

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] font-sans">
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-[#0F172A] text-slate-300 transition-all duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[90px] items-center gap-3 px-8 border-b border-white/5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-white tracking-tight leading-none">ESBAFIM</span>
            <span className="text-[9px] font-bold text-blue-400 uppercase tracking-[0.2em] mt-1">Bibliothèque</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-8 px-4 py-8 custom-scrollbar">
          {filteredNav.map((section) => (
            <div key={section.label}>
              <p className="mb-4 px-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500/80">
                {section.label}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-[1.02]"
                          : "hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <item.icon className={`h-5 w-5 transition-colors ${isActive ? "text-white" : "text-slate-500 group-hover:text-blue-400"}`} />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-auto p-4">
          <button 
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/");
            }}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-rose-500/10 py-4 text-xs font-black uppercase tracking-widest text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-300"
          >
            <LogOut className="h-4 w-4" /> Déconnexion
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-[90px] items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm z-10">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="lg:hidden p-2.5 bg-slate-100 rounded-xl text-slate-600 hover:bg-slate-200 transition-all"
            >
              <Menu size={22} />
            </button>
            <div className="hidden md:block">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {navSections.flatMap(s => s.items).find(i => i.to === location.pathname)?.label || "Accueil"}
              </h2>
              {/* Badge dynamique pour le rôle */}
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1">
                Accès {user.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="relative hidden xl:block">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Recherche système..."
                className="h-12 w-80 rounded-2xl bg-slate-100 border-none pl-12 pr-4 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-black text-slate-900 leading-none uppercase">{user.name} {user.first_name}</p>
                  <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-[0.2em] mt-1 italic">Mode {user.role}</p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shadow-lg border-2 border-white">
                  {user.name?.charAt(0)}{user.first_name?.charAt(0)}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4 md:p-8">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
