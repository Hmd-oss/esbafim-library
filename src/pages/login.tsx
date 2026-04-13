import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: identifier, // PHP recevra l'email ou le matricule ici
          password: password 
        }),
      });
      
      const data = await res.json();

      if (data.success) {
        // On stocke les infos de l'utilisateur (dont le rôle)
        localStorage.setItem("user", JSON.stringify(data.user));

        // REDIRECTION SELON LE RÔLE EN BASE DE DONNÉES
        if (data.user.role === "Admin") {
          navigate("/admin"); // Ton dashboard admin
        } else {
          navigate("/userdashboard"); // Le dashboard pour les simples utilisateurs
        }
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="max-w-md w-full bg-white rounded-[2rem] p-10 shadow-xl border border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-brand-blue uppercase italic tracking-tighter">ESBAFIM</h2>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Accès Bibliothèque</p>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Identifiant (Email ou Matricule)</label>
            <Input 
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="rounded-xl h-12 bg-slate-50 border-slate-100 focus-visible:ring-brand-blue" 
              placeholder="admin@esbafim.cd" 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Mot de passe</label>
            <Input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-xl h-12 bg-slate-50 border-slate-100 focus-visible:ring-brand-blue" 
              placeholder="••••••••" 
            />
          </div>

          <Button 
            onClick={handleLogin} 
            disabled={loading}
            className="w-full h-12 bg-slate-900 hover:bg-brand-blue text-white font-bold rounded-xl mt-4 uppercase tracking-widest text-xs transition-all"
          >
            {loading ? <Loader2 className="animate-spin mx-auto" /> : "Entrer dans le système"}
          </Button>

          <p className="text-center text-[10px] text-slate-400 mt-4 uppercase font-bold">
            Mot de passe oublié ? Contactez l'administrateur
          </p>
        </div>
      </div>
    </div>
  );
}
