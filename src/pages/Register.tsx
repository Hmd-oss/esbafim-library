import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, ArrowLeft, Loader2, Hash } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    matricule: "", // Remplacement du téléphone
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost/api-esbafim/public/index.php/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // Envoie direct de l'objet avec matricule
      });
      const data = await response.json();
      if (data.success) {
        navigate("/");
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Erreur de connexion au serveur PHP.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = "w-full bg-white/5 border border-white/10 rounded-2xl p-3.5 text-white text-sm outline-none focus:border-brand-blue focus:bg-white/10 transition-all placeholder:text-slate-600 shadow-inner";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 font-sans relative overflow-hidden">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-50" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-200 rounded-full blur-[120px] opacity-30" />

      <div className="relative z-10 bg-slate-900 p-8 md:p-10 rounded-[3rem] shadow-2xl max-w-xl w-full border border-white/5 animate-fade-in">
        <button onClick={() => navigate("/")} className="text-slate-500 hover:text-white mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-colors">
          <ArrowLeft size={14} /> Retour à la connexion
        </button>
        
        <div className="flex items-center gap-4 mb-8">
           <div className="bg-brand-blue p-3 rounded-2xl shadow-lg shadow-brand-blue/20">
              <GraduationCap size={28} className="text-white" />
           </div>
           <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter leading-none">Nouveau <br/> Gestionnaire</h2>
        </div>
        
        <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Nom</label>
            <input type="text" required placeholder="Votre nom" className={inputStyle}
              onChange={(e) => setFormData({...formData, nom: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Prénom</label>
            <input type="text" required placeholder="Votre prénom" className={inputStyle}
              onChange={(e) => setFormData({...formData, prenom: e.target.value})} />
          </div>
          
          <div className="space-y-1 md:col-span-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Email</label>
            <input type="email" required placeholder="votre@email.com" className={inputStyle}
              onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>

          {/* CHAMP MATRICULE */}
          <div className="space-y-1 md:col-span-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Matricule</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"><Hash size={14}/></span>
              <input type="text" required placeholder="Ex: ESB-2024-001" className={`${inputStyle} pl-10`}
                onChange={(e) => setFormData({...formData, matricule: e.target.value})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Mot de passe</label>
            <input type="password" required placeholder="••••••••" className={inputStyle}
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Confirmation</label>
            <input type="password" required placeholder="••••••••" className={inputStyle}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
          </div>

          {error && <p className="md:col-span-2 text-rose-500 text-[10px] font-bold text-center uppercase tracking-widest">{error}</p>}
          
          <button disabled={loading} className="md:col-span-2 w-full bg-white text-slate-900 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-brand-blue hover:text-white transition-all active:scale-95 mt-2">
            {loading ? <Loader2 className="animate-spin mx-auto" /> : "Finaliser l'inscription"}
          </button>
        </form>
      </div>

      <style>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus {
          -webkit-text-fill-color: white !important;
          -webkit-box-shadow: 0 0 0px 1000px #0f172a inset !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>
    </div>
  );
}
