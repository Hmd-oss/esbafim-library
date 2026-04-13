import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CalendarCheck, User, BookOpen, Plus, Loader2, X, Save, Trash2, Edit3, CheckCircle, Fingerprint } from "lucide-react";

interface Reservation {
  id: number;
  book_id: number;
  book_title: string;
  user_name: string;
  user_matricule: string;
  reservation_date: string;
  priority: string;
}

export default function Reservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [availableBooks, setAvailableBooks] = useState<{id:number, title:string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRes, setEditingRes] = useState<Reservation | null>(null);

  const defaultForm = {
    book_id: "", user_name: "", user_matricule: "",
    reservation_date: new Date().toISOString().split('T')[0],
    priority: "Normale"
  };

  const [formData, setFormData] = useState(defaultForm);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/reservations");
      const data = await res.json();
      if (data.success) setReservations(data.data);

      const resB = await fetch("http://localhost/api-esbafim/public/index.php/books");
      const dataB = await resB.json();
      if (dataB.success) setAvailableBooks(dataB.data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingRes ? "PUT" : "POST";
    const body = editingRes ? { ...formData, id: editingRes.id } : formData;

    const res = await fetch("http://localhost/api-esbafim/public/index.php/reservations", {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if ((await res.json()).success) {
      setIsModalOpen(false);
      fetchData();
    }
  };

  const handleValidate = async (res: Reservation) => {
    if (confirm(`Attribuer immédiatement "${res.book_title}" à ${res.user_name} ?`)) {
      try {
        const loanRes = await fetch("http://localhost/api-esbafim/public/index.php/loans", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            book_id: res.book_id,
            user_name: res.user_name,
            user_matricule: res.user_matricule,
            loan_date: new Date().toISOString().split('T')[0],
            due_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          }),
        });
        
        if ((await loanRes.json()).success) {
          await fetch(`http://localhost/api-esbafim/public/index.php/reservations?id=${res.id}`, { method: "DELETE" });
          fetchData();
        }
      } catch (err) { alert("Erreur de validation"); }
    }
  };

  return (
    <div className="space-y-6 p-6 bg-slate-50/50 min-h-screen animate-fade-in">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 p-4 rounded-[1.5rem] text-white shadow-xl shadow-slate-200">
            <CalendarCheck size={28} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">File d'Attente</h2>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Réservations prioritaires</p>
          </div>
        </div>
        <Button onClick={() => { setEditingRes(null); setFormData(defaultForm); setIsModalOpen(true); }} 
          className="bg-slate-900 hover:bg-blue-600 text-white rounded-2xl h-14 px-8 font-black uppercase text-xs shadow-xl transition-all">
          <Plus size={20} className="mr-2" /> Nouvelle Réservation
        </Button>
      </div>

      {/* LIGNE DE TITRE / EN-TÊTE ACTION */}
      <div className="flex items-center justify-between px-8 mb-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
        <div className="flex gap-20">
          <span>Détails Étudiant & Livre</span>
        </div>
        <div className="flex gap-24 mr-12">
          <span>Date de Réservation</span>
          <span>Actions de Gestion</span>
        </div>
      </div>

      {/* LISTE DES RÉSERVATIONS */}
      <div className="grid grid-cols-1 gap-4">
        {loading ? <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-600" size={40} /></div> : 
          reservations.map((res) => (
          <div key={res.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all group">
            <div className="flex items-center gap-8">
              <div className={`px-4 py-2 rounded-2xl border font-black text-[9px] uppercase tracking-tighter ${res.priority === "Haute" ? "bg-rose-50 text-rose-600 border-rose-100 animate-pulse" : "bg-slate-50 text-slate-500 border-slate-100"}`}>
                {res.priority}
              </div>
              <div className="space-y-1">
                <div className="font-black text-slate-900 uppercase text-sm flex items-center gap-2">
                  <User size={14} className="text-blue-600" /> {res.user_name}
                  <span className="text-[10px] text-slate-300 font-mono flex items-center gap-1"><Fingerprint size={10}/> {res.user_matricule}</span>
                </div>
                <div className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1 italic">
                  <BookOpen size={12} className="text-slate-400" /> {res.book_title}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-12">
              <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 text-center">
                <p className="text-[10px] font-black text-slate-900 font-mono uppercase">{new Date(res.reservation_date).toLocaleDateString('fr-FR')}</p>
              </div>
              
              {/* BARRE D'ACTIONS */}
              <div className="flex gap-2">
                <Button onClick={() => handleValidate(res)} className="h-11 px-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-emerald-100 transition-all active:scale-95">
                  <CheckCircle size={14} className="mr-2"/> Attribuer
                </Button>
                <Button onClick={() => { setEditingRes(res); setFormData({book_id: String(res.book_id), user_name: res.user_name, user_matricule: res.user_matricule, reservation_date: res.reservation_date, priority: res.priority}); setIsModalOpen(true); }} variant="ghost" className="h-11 w-11 rounded-xl bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                  <Edit3 size={18} />
                </Button>
                <Button onClick={() => { if(confirm("Annuler?")) fetch(`http://localhost/api-esbafim/public/index.php/reservations?id=${res.id}`, {method:"DELETE"}).then(()=>fetchData()) }} variant="ghost" className="h-11 w-11 rounded-xl bg-slate-50 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors">
                  <Trash2 size={18} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL (Design harmonisé avec Books/Loans) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
              <h3 className="text-xl font-black uppercase italic tracking-tighter">{editingRes ? "Modifier" : "Nouvelle"} Réservation</h3>
              <button onClick={() => setIsModalOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-rose-500 transition-all"><X size={20}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Ouvrage</label>
                <select required className="w-full h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 text-sm font-bold focus:border-blue-600 outline-none appearance-none cursor-pointer" value={formData.book_id} onChange={(e)=>setFormData({...formData, book_id:e.target.value})}>
                  <option value="">Choisir l'ouvrage</option>
                  {availableBooks.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Nom étudiant" required value={formData.user_name} onChange={(e)=>setFormData({...formData, user_name:e.target.value})} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 font-bold" />
                <Input placeholder="Matricule" required value={formData.user_matricule} onChange={(e)=>setFormData({...formData, user_matricule:e.target.value.toUpperCase()})} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 font-bold font-mono" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input type="date" value={formData.reservation_date} onChange={(e)=>setFormData({...formData, reservation_date:e.target.value})} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 font-bold" />
                <select className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 text-sm font-bold focus:border-blue-600 outline-none" value={formData.priority} onChange={(e)=>setFormData({...formData, priority:e.target.value})}>
                  <option value="Normale">Priorité Normale</option>
                  <option value="Haute">Priorité Haute</option>
                </select>
              </div>
              <Button type="submit" className="w-full h-16 bg-slate-900 hover:bg-blue-600 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-widest shadow-xl transition-all">
                <Save size={20} className="mr-3"/> {editingRes ? "Mettre à jour" : "Confirmer la réservation"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
