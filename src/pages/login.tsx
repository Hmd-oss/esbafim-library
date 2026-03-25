import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="max-w-md w-full bg-white rounded-[2rem] p-10 shadow-xl border border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-brand-blue">CONNEXION</h2>
          <p className="text-slate-400 text-sm">Accès réservé à l'administration</p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Identifiant</label>
            <Input className="rounded-xl h-12 bg-slate-50 border-slate-100 focus-visible:ring-brand-blue" placeholder="admin@esbafim.cd" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Mot de passe</label>
            <Input type="password" className="rounded-xl h-12 bg-slate-50 border-slate-100 focus-visible:ring-brand-blue" placeholder="••••••••" />
          </div>
          <Button onClick={() => navigate("/dashboard")} className="w-full h-12 bg-brand-blue hover:bg-brand-blue/90 text-white font-bold rounded-xl mt-4">
            Entrer dans le système
          </Button>
        </div>
      </div>
    </div>
  );
}
