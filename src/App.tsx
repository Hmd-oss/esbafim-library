import { Routes, Route, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowRight } from "lucide-react";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";

// --- COMPOSANT ÉCRAN D'ACCUEIL (Ta carte bleue) ---
const WelcomeScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="bg-brand-blue p-10 rounded-[2.5rem] shadow-2xl shadow-brand-blue/30 flex flex-col items-center gap-8 max-w-sm w-full border border-white/10 animate-fade-in transition-all text-white">
        <div className="bg-white/10 p-5 rounded-full border border-white/20 backdrop-blur-sm shadow-inner text-white">
          <GraduationCap size={48} />
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-black tracking-tighter leading-none uppercase">
            ESBAFIM <span className="block text-[10px] font-bold text-blue-200 mt-2 tracking-[0.3em]">Library System</span>
          </h1>
          <div className="h-1 w-12 bg-white/20 mx-auto rounded-full" />
        </div>
        <p className="text-blue-100 text-sm text-center font-medium leading-relaxed italic px-2 opacity-90">
          "L'excellence au service de la gestion bancaire et financière."
        </p>
        <button 
          onClick={() => navigate("/dashboard")} 
          className="group w-full bg-white text-brand-blue py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-light transition-all shadow-xl active:scale-95 cursor-pointer"
        >
          Se connecter
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-blue-300 animate-pulse" />
          <p className="text-[10px] text-blue-300 uppercase font-black tracking-[0.2em]">Portail Sécurisé</p>
        </div>
      </div>
    </div>
  );
};

// --- CONFIGURATION DES ROUTES ---
export default function App() {
  return (
    <Routes>
      {/* 1. L'écran d'accueil bleu */}
      <Route path="/" element={<WelcomeScreen />} />

      {/* 2. Les pages de l'application (enveloppées dans le Layout) */}
      <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
      <Route path="/livres" element={<AppLayout><Books /></AppLayout>} />
      
      {/* Ajoute les autres routes au fur et à mesure ici */}
    </Routes>
  );
}
