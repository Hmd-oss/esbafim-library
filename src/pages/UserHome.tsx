export default function UserHome({ onGoToBooks }: any) {
  return (
    <div className="space-y-10 animate-fade-in">
      <div className="relative h-64 bg-slate-900 rounded-[3rem] p-10 flex items-center overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-4">
                Explorez le savoir <br/> <span className="text-blue-500">sans limites.</span>
            </h2>
            <Button onClick={onGoToBooks} className="bg-blue-600 hover:bg-white hover:text-slate-900 rounded-2xl px-8 h-12 font-black uppercase text-[10px] tracking-widest">
                Ouvrir le catalogue
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Mes Emprunts" value="2" icon={Clock} color="text-blue-600" bg="bg-blue-50" />
        <StatCard title="Mes Réservations" value="1" icon={CalendarCheck} color="text-emerald-600" bg="bg-emerald-50" />
        <StatCard title="Mes Amendes" value="0 F" icon={AlertCircle} color="text-rose-600" bg="bg-rose-50" />
      </div>
    </div>
  );
}

const StatCard = ({ title, value, icon: Icon, color, bg }: any) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between">
    <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
        <p className="text-3xl font-black text-slate-900">{value}</p>
    </div>
    <div className={`h-12 w-12 rounded-2xl ${bg} ${color} flex items-center justify-center`}><Icon size={24} /></div>
  </div>
);
