import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, ArrowRightLeft, AlertCircle, TrendingUp, ArrowUpRight, Loader2 } from "lucide-react";

interface DashboardData {
  recent: { user_name: string; title: string; status: string }[];
  summary: { books: number; loans: number; users: number; delays: number };
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/api-esbafim/public/index.php/reports")
      .then(res => res.json())
      .then(res => {
        if (res.success) setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-96 items-center justify-center text-blue-600"><Loader2 className="animate-spin" size={48} /></div>;

  return (
    <div className="space-y-10 animate-fade-in">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Tableau de Bord</h2>
          <p className="text-slate-500 font-medium tracking-tight">Système de gestion documentaire <span className="text-blue-600 font-bold">ESBAFIM</span></p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Données en temps réel</span>
        </div>
      </div>
      
      {/* STATS DYNAMIQUES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Livres" value={data?.summary.books} icon={BookOpen} color="text-blue-600" bg="bg-blue-50" trend="Catalogue complet" />
        <StatCard title="Prêts Actifs" value={data?.summary.loans} icon={ArrowRightLeft} color="text-emerald-600" bg="bg-emerald-50" trend="En circulation" />
        <StatCard title="Membres" value={data?.summary.users} icon={Users} color="text-indigo-600" bg="bg-indigo-50" trend="Inscrits" />
        <StatCard title="Retards" value={data?.summary.delays} icon={AlertCircle} color="text-rose-600" bg="bg-rose-50" trend="Actions requises" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* GRAPHIQUE PLACEHOLDER */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-xl shadow-slate-200/40 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
             <TrendingUp size={120} className="text-blue-600" />
          </div>
          <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-600" /> Flux d'activité
          </h3>
          <div className="h-[240px] w-full flex items-center justify-center border-2 border-dashed border-slate-100 rounded-3xl text-slate-400 font-bold italic text-sm text-center px-10">
            Analyse des tendances basée sur les {data?.summary.loans} transactions enregistrées.
          </div>
        </div>

        {/* DERNIERS MOUVEMENTS RÉELS */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl text-white">
          <h3 className="text-lg font-black mb-6 border-b border-white/10 pb-4 italic tracking-tighter">Derniers Mouvements</h3>
          <div className="space-y-6">
             {data?.recent.map((item, i) => (
               <div key={i} className="flex items-start gap-4 group cursor-default">
                 <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowUpRight size={18} />
                 </div>
                 <div className="flex-1 border-b border-white/5 pb-4">
                   <p className="text-sm font-bold leading-none mb-1 text-slate-100 uppercase truncate w-40">{item.title}</p>
                   <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                    {item.status === 'Rendu' ? 'Retourné par' : 'Emprunté par'} <span className="text-slate-300">{item.user_name}</span>
                   </p>
                 </div>
               </div>
             ))}
             {data?.recent.length === 0 && <p className="text-slate-500 text-xs italic">Aucune activité récente.</p>}
          </div>
          <button className="w-full mt-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
            Accéder aux rapports complets
          </button>
        </div>
      </div>
    </div>
  );
}

const StatCard = ({ title, value, icon: Icon, color, bg, trend }: any) => (
  <Card className="border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 rounded-[2rem] overflow-hidden group bg-white">
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</CardTitle>
      <div className={`p-3 rounded-2xl ${bg} ${color} group-hover:scale-110 transition-transform`}><Icon size={20} /></div>
    </CardHeader>
    <CardContent>
      <div className="text-4xl font-black text-slate-900 tracking-tighter">{value || 0}</div>
      <p className="text-[9px] font-black text-slate-400 mt-2 uppercase tracking-wide">
        {trend}
      </p>
    </CardContent>
  </Card>
);
