import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowRightLeft,
  BarChart3,
  Settings,
  Menu,
  X,
  GraduationCap,
  Bell,
  Search,
  UserPen,
  FolderTree,
  CalendarCheck,
  LogOut,
} from "lucide-react";

const navSections = [
  {
    label: "Principal",
    items: [
      { to: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    ],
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
    items: [
      { to: "/utilisateurs", label: "Utilisateurs", icon: Users },
      { to: "/rapports", label: "Rapports", icon: BarChart3 },
      { to: "/parametres", label: "Paramètres", icon: Settings },
    ],
  },
];

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo ESBAFIM */}
        <div className="flex h-[72px] items-center gap-3 px-6 border-b border-slate-50">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg shadow-brand-blue/20">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-black text-slate-800 tracking-tight">ESBAFIM</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bibliothèque</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto space-y-6 px-4 py-6">
          {navSections.map((section) => (
            <div key={section.label}>
              <p className="mb-3 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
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
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-brand-blue text-white shadow-xl shadow-brand-blue/20"
                          : "text-slate-500 hover:bg-brand-light hover:text-brand-blue"
                      }`}
                    >
                      <item.icon className={`h-4 w-4 ${isActive ? "text-white" : "text-slate-400 group-hover:text-brand-blue"}`} />
                      {item.label}
                      {isActive && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white animate-pulse" />}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Profil & Déconnexion */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 p-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue text-xs font-bold text-white uppercase">AD</div>
            <div className="flex flex-col flex-1">
              <span className="text-xs font-bold text-slate-800">Admin</span>
              <span className="text-[10px] text-slate-400">ESBAFIM 2025</span>
            </div>
            <button 
              onClick={() => navigate("/")}
              className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
              title="Déconnexion"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header / Top bar */}
        <header className="flex h-[72px] items-center gap-4 border-b border-slate-200 bg-white/80 backdrop-blur-md px-4 lg:px-8">
          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="relative hidden md:block flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un livre, auteur..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-100 border-none text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
            />
          </div>

          <div className="flex-1 md:flex-none" />

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-400 hover:text-brand-blue transition-all">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2 rounded-xl bg-brand-light px-4 py-2 text-[10px] font-black text-brand-blue uppercase tracking-widest">
              Session Active
            </div>
          </div>
        </header>

        {/* Zone de contenu dynamique */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="animate-fade-in max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
