import { useState } from "react"; 
import { Routes, Route, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowRight, Loader2 } from "lucide-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppLayout from "./components/AppLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Imports des pages
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import Categories from "./pages/Categories";
import Borrowings from "./pages/Borrowings";
import Reservations from "./pages/Reservations";
import Users from "./pages/Users"; 
import Reports from "./pages/Reports"; 
import Settings from "./pages/Settings"; 
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";

const queryClient = new QueryClient();

// --- COMPOSANT ÉCRAN D'ACCUEIL ---
const WelcomeScreen = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost/api-esbafim/public/index.php/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // REDIRECTION BASÉE SUR LE RÔLE (Casse exacte de ta BD)
        if (data.user.role === "Admin" || data.user.role === "Bibliothécaire") {
          navigate("/dashboard");
        } else {
          navigate("/catalogue");
        }
      } else {
        setError(data.message || "Identifiants invalides");
      }
    } catch (err) {
      setError("Le serveur PHP ne répond pas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 relative overflow-hidden font-sans">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-50" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-200 rounded-full blur-[120px] opacity-30" />

      <div className="relative z-10 bg-slate-900 p-10 md:p-12 rounded-[3rem] shadow-2xl max-w-md w-full border border-white/5 animate-fade-in">
        <div className="bg-blue-600 p-5 rounded-[2rem] shadow-xl shadow-blue-600/30 border border-white/10 w-fit mx-auto mb-8">
          <GraduationCap size={48} className="text-white" />
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">
            ESBAFIM 
            <span className="block text-[10px] font-black text-blue-400 mt-2 tracking-[0.4em] uppercase opacity-80">Library System</span>
          </h1>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2 tracking-widest">Email ou Matricule</label>
            <input 
              type="text" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-blue-600 transition-all" 
              placeholder="votre@email.com" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2 tracking-widest">Mot de passe</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-blue-600 transition-all" 
              placeholder="••••••••" 
            />
          </div>

          {error && <p className="text-rose-500 text-[10px] font-bold text-center uppercase bg-rose-500/10 p-3 rounded-xl border border-rose-500/20">{error}</p>}

          <button type="submit" disabled={loading} className="w-full bg-white text-slate-900 py-4 rounded-[1.5rem] font-black uppercase text-xs flex items-center justify-center gap-3 hover:bg-blue-600 hover:text-white transition-all shadow-xl">
            {loading ? <Loader2 className="animate-spin" size={18} /> : <>Entrer <ArrowRight size={18}/></>}
          </button>
        </form>

        <p className="text-[10px] text-slate-500 font-bold uppercase text-center mt-6">
          Nouveau ? <button onClick={() => navigate("/register")} className="text-blue-400 underline">Créer un compte</button>
        </p>
      </div>
    </div>
  );
};

// --- ROUTES ---
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/catalogue" element={
          <ProtectedRoute allowedRoles={["Admin", "Bibliothécaire", "Utilisateur"]}>
            <UserDashboard />
          </ProtectedRoute>
        } />

        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["Admin", "Bibliothécaire"]}><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
        <Route path="/livres" element={<ProtectedRoute allowedRoles={["Admin", "Bibliothécaire"]}><AppLayout><Books /></AppLayout></ProtectedRoute>} />
        <Route path="/auteurs" element={<ProtectedRoute allowedRoles={["Admin", "Bibliothécaire"]}><AppLayout><Authors /></AppLayout></ProtectedRoute>} />
        <Route path="/categories" element={<ProtectedRoute allowedRoles={["Admin", "Bibliothécaire"]}><AppLayout><Categories /></AppLayout></ProtectedRoute>} />
        <Route path="/emprunts" element={<ProtectedRoute allowedRoles={["Admin", "Bibliothécaire"]}><AppLayout><Borrowings /></AppLayout></ProtectedRoute>} />
        <Route path="/reservations" element={<ProtectedRoute allowedRoles={["Admin", "Bibliothécaire"]}><AppLayout><Reservations /></AppLayout></ProtectedRoute>} />

        <Route path="/utilisateurs" element={<ProtectedRoute allowedRoles={["Admin"]}><AppLayout><Users /></AppLayout></ProtectedRoute>} />
        <Route path="/rapports" element={<ProtectedRoute allowedRoles={["Admin"]}><AppLayout><Reports /></AppLayout></ProtectedRoute>} />
        <Route path="/parametres" element={<ProtectedRoute allowedRoles={["Admin"]}><AppLayout><Settings /></AppLayout></ProtectedRoute>} />
      </Routes>
    </QueryClientProvider>
  );
}
