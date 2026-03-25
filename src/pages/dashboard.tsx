import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, ArrowRightLeft, AlertCircle, TrendingUp } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Tableau de Bord</h2>
        <p className="text-slate-500">Statistiques globales de la bibliothèque ESBAFIM.</p>
      </div>
      
      {/* CARTES DE STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Livres" value="1,240" icon={BookOpen} color="text-blue-600" bg="bg-blue-50" />
        <StatCard title="Emprunts en cours" value="84" icon={ArrowRightLeft} color="text-emerald-600" bg="bg-emerald-50" />
        <StatCard title="Étudiants inscrits" value="312" icon={Users} color="text-brand-blue" bg="bg-brand-light" />
        <StatCard title="Retards" value="07" icon={AlertCircle} color="text-rose-600" bg="bg-rose-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GRAPHIQUE FICTIF */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[300px] flex flex-col items-center justify-center text-slate-400">
          <TrendingUp size={40} className="mb-2 opacity-20" />
          <p className="italic">Graphique des fréquentations mensuelles</p>
        </div>

        {/* ACTIVITÉ RÉCENTE */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Activités Récentes</h3>
          <div className="space-y-4">
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex gap-3 text-sm border-b border-slate-50 pb-2">
                 <div className="h-2 w-2 rounded-full bg-brand-blue mt-1.5" />
                 <p className="text-slate-600"><span className="font-bold text-slate-800">Livre rendu :</span> "Audit Bancaire" par Jean D.</p>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const StatCard = ({ title, value, icon: Icon, color, bg }: any) => (
  <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</CardTitle>
      <div className={`p-2 rounded-lg ${bg} ${color}`}><Icon size={16} /></div>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-black text-slate-900">{value}</div>
    </CardContent>
  </Card>
);
