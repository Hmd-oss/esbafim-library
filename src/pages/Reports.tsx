import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart, Download, ArrowUpRight, FileSpreadsheet, Loader2 } from "lucide-react";

interface StatData {
  categories: { name: string; total: number }[];
  topBooks: { title: string; count: number }[];
  attendance: { month: string; count: number }[]; // Ajouté pour le graphique
  summary: { books: number; loans: number; users: number };
}

export default function Reports() {
  const [stats, setStats] = useState<StatData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/api-esbafim/public/index.php/reports")
      .then((res) => res.json())
      .then((res) => {
        if (res.success) setStats(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center text-blue-600">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in text-slate-900">
      {/* HEADER ACTIONS */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter">Analytique & Performance</h2>
          <p className="text-slate-500 font-medium">Génération automatique des indicateurs clés ESBAFIM.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">
            <FileSpreadsheet size={16} className="text-emerald-600" /> Excel
          </button>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg hover:bg-slate-800 transition-all">
            <Download size={16} /> Rapport PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* GRAPHIQUE FRÉQUENTATION (DYNAMIQUE) */}
        <ReportCard title="Fréquentation (Prêts mensuels)" icon={BarChart3}>
          <div className="flex items-end justify-between w-full px-6 h-40 gap-3">
            {stats?.attendance?.map((data, i) => {
              const maxVal = Math.max(...stats.attendance.map(a => a.count)) || 1;
              return (
                <div key={i} className="flex flex-col items-center flex-1 gap-2 group">
                  <div 
                    className="w-full bg-blue-600 rounded-t-lg transition-all duration-700 group-hover:bg-blue-400 relative" 
                    style={{ height: `${(data.count / maxVal) * 100}%`, minHeight: '4px' }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-black opacity-0 group-hover:opacity-100 transition-opacity">
                      {data.count}
                    </span>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase">{data.month}</span>
                </div>
              );
            })}
            {(!stats?.attendance || stats.attendance.length === 0) && (
              <p className="text-slate-300 text-[10px] uppercase font-bold italic">Aucune donnée sur les 6 derniers mois</p>
            )}
          </div>
        </ReportCard>

        {/* RÉPARTITION PAR CATÉGORIES (DYNAMIQUE) */}
        <ReportCard title="Répartition par Catégories" icon={PieChart}>
          <div className="w-full space-y-4 px-4 overflow-y-auto max-h-52">
            {stats?.categories.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-500 uppercase w-24 truncate">{cat.name}</span>
                <div className="flex-1 mx-4 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-slate-900 transition-all duration-1000" 
                    style={{ width: `${(cat.total / (stats.summary.books || 1)) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-bold w-8 text-right">{cat.total}</span>
              </div>
            ))}
          </div>
        </ReportCard>
      </div>

      {/* TOP 5 DYNAMIQUE */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="font-black text-slate-800 mb-6 uppercase text-sm tracking-widest flex items-center gap-2">
           <ArrowUpRight size={18} className="text-blue-600" />
           Top 5 des livres les plus empruntés
        </h3>
        <div className="space-y-4">
          {stats?.topBooks.length ? (
            stats.topBooks.map((book, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all">
                <div className="flex items-center gap-4">
                  <span className="h-8 w-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">
                    {i + 1}
                  </span>
                  <p className="font-bold text-slate-700 uppercase text-sm">{book.title}</p>
                </div>
                <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase">
                  {book.count} emprunts
                </span>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-400 py-4 italic text-sm">Aucune statistique disponible.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const ReportCard = ({ title, icon: Icon, children }: any) => (
  <Card className="border-none shadow-xl shadow-slate-200/40 rounded-[2.5rem] overflow-hidden bg-white group">
    <CardHeader className="border-b border-slate-50 pb-4">
      <div className="flex items-center justify-between">
        <CardTitle className="text-sm font-black text-slate-400 uppercase tracking-widest">{title}</CardTitle>
        <Icon size={20} className="text-blue-600" />
      </div>
    </CardHeader>
    <CardContent className="h-64 flex flex-col items-center justify-center relative p-6">
       {children}
    </CardContent>
  </Card>
);
