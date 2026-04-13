import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, AlertTriangle, Loader2, BookOpen, X, Save, Trash2, Edit3, CheckCircle2, Clock, Banknote } from "lucide-react";

interface Loan {
  id: number;
  book_id: number;
  book_title: string;
  user_name: string;
  user_matricule: string;
  loan_date: string;
  due_date: string;
  return_date: string | null;
  status: string;
}

interface AvailableBook {
  id: number;
  title: string;
  status: string;
}

export default function Borrowings() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [availableBooks, setAvailableBooks] = useState<AvailableBook[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLoan, setEditingLoan] = useState<Loan | null>(null);

  const defaultFormData = { 
    book_id: "", 
    user_name: "",
    user_matricule: "",
    loan_date: new Date().toISOString().split('T')[0],
    due_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "En cours"
  };

  const [formData, setFormData] = useState(defaultFormData);

  const fetchData = async () => {
    setLoading(true);
    try {
      const resLoans = await fetch("http://localhost/api-esbafim/public/index.php/loans");
      const dataLoans = await resLoans.json();
      if (dataLoans.success) setLoans(dataLoans.data);

      const resBooks = await fetch("http://localhost/api-esbafim/public/index.php/books");
      const dataBooks = await resBooks.json();
      if (dataBooks.success) setAvailableBooks(dataBooks.data);
    } catch (err) { console.error("Erreur réseau"); }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  // --- LOGIQUE DE PÉNALITÉ ---
  const calculatePenalty = (dueDate: string, status: string) => {
    if (status === "Rendu") return 0;
    const today = new Date();
    const due = new Date(dueDate);
    if (today > due) {
      const diffTime = Math.abs(today.getTime() - due.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const weeks = Math.ceil(diffDays / 7);
      return weeks * 500;
    }
    return 0;
  };

  const handleLoanDateChange = (date: string) => {
    const due = new Date(new Date(date).getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    setFormData({ ...formData, loan_date: date, due_date: due });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingLoan ? "PUT" : "POST";
    const body = editingLoan ? { ...formData, id: editingLoan.id } : formData;

    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/loans", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        fetchData();
      }
    } catch (err) { alert("Erreur serveur"); }
  };

  const openEditModal = (loan: Loan) => {
    setEditingLoan(loan);
    setFormData({
      book_id: String(loan.book_id),
      user_name: loan.user_name,
      user_matricule: loan.user_matricule,
      loan_date: loan.loan_date,
      due_date: loan.due_date,
      status: loan.status
    });
    setIsModalOpen(true);
  };

  const handleReturn = async (id: number) => {
    if (window.confirm("Confirmer le retour et le solde des pénalités ?")) {
      await fetch("http://localhost/api-esbafim/public/index.php/loans", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      fetchData();
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Supprimer cet enregistrement ?")) {
      await fetch(`http://localhost/api-esbafim/public/index.php/loans?id=${id}`, { method: "DELETE" });
      fetchData();
    }
  };

  const checkStatus = (loan: Loan) => {
    if (loan.status === "Rendu") return "Rendu";
    return new Date() > new Date(loan.due_date) ? "En retard" : "En cours";
  };

  const stats = {
    total: loans.length,
    retard: loans.filter(l => checkStatus(l) === "En retard").length,
    totalPenalties: loans.reduce((acc, l) => acc + calculatePenalty(l.due_date, l.status), 0)
  };

  return (
    <div className="relative min-h-screen p-6 bg-slate-50/50">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight italic">Emprunts</h2>
          <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">Gestion ESBAFIM</p>
        </div>
        <Button 
          onClick={() => { setEditingLoan(null); setFormData(defaultFormData); setIsModalOpen(true); }}
          className="bg-slate-900 hover:bg-blue-600 text-white rounded-2xl h-14 px-8 shadow-xl transition-all font-black uppercase text-xs"
        >
          <Plus size={20} className="mr-2" /> Nouvel Emprunt
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white"><BookOpen size={20}/></div>
          <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Emprunts</p><p className="text-2xl font-black">{stats.total}</p></div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-rose-500 flex items-center justify-center text-white"><AlertTriangle size={20}/></div>
          <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En retard</p><p className="text-2xl font-black text-rose-500">{stats.retard}</p></div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-blue-100 shadow-lg shadow-blue-100/20 flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white"><Banknote size={20}/></div>
          <div><p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Pénalités cumulées</p><p className="text-2xl font-black text-slate-900">{stats.totalPenalties} FCFA</p></div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>
        ) : (
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="h-16 border-slate-100">
                <TableHead className="font-black uppercase text-[10px] tracking-widest pl-8">Étudiant / Matricule</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Livre</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest text-center">État</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest text-center">Pénalité</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest text-right pr-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loans.map((loan) => {
                const status = checkStatus(loan);
                const penalty = calculatePenalty(loan.due_date, loan.status);
                return (
                  <TableRow key={loan.id} className="group border-slate-50 hover:bg-slate-50/30 transition-colors h-24">
                    <TableCell className="pl-8">
                      <div className="flex flex-col">
                        <span className="font-black text-slate-800 uppercase text-sm">{loan.user_name}</span>
                        <span className="text-[10px] font-bold text-slate-400 font-mono">{loan.user_matricule}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-[10px] font-bold text-blue-600 uppercase flex items-center gap-1">
                        <BookOpen size={12} /> {loan.book_title}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className={`rounded-full px-3 py-1 font-black text-[9px] uppercase border
                        ${status === "En cours" ? "bg-blue-50 text-blue-600 border-blue-100" : ""}
                        ${status === "En retard" ? "bg-rose-50 text-rose-600 border-rose-100 animate-pulse" : ""}
                        ${status === "Rendu" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : ""}
                      `}>
                        {status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {penalty > 0 ? (
                        <span className="font-black text-rose-600 text-xs bg-rose-50 px-3 py-1 rounded-lg border border-rose-100">{penalty} F</span>
                      ) : (
                        <span className="text-slate-300 text-[10px] font-bold uppercase">---</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex justify-end gap-2">
                        {loan.status !== "Rendu" && (
                          <Button variant="ghost" size="icon" onClick={() => handleReturn(loan.id)} title="Marquer comme rendu" className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all"><CheckCircle2 size={18} /></Button>
                        )}
                        <Button variant="ghost" size="icon" onClick={() => openEditModal(loan)} className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 hover:text-blue-600"><Edit3 size={18} /></Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(loan.id)} className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 hover:text-rose-600"><Trash2 size={18} /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-lg font-black uppercase italic tracking-tighter">{editingLoan ? "Modifier" : "Nouvel"} Emprunt</h3>
              <button onClick={() => setIsModalOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20"><X size={18}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Livre</label>
                <select required value={formData.book_id} onChange={(e) => setFormData({...formData, book_id: e.target.value})} className="w-full h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 text-sm font-bold focus:outline-none focus:border-blue-600 transition-all appearance-none cursor-pointer">
                  <option value="">Sélectionner un ouvrage...</option>
                  {availableBooks.map((book) => (
                    <option key={book.id} value={book.id} disabled={book.status === "Emprunté" && Number(formData.book_id) !== book.id}>
                      {book.title} {book.status === "Emprunté" ? "🔴" : "🟢"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Étudiant</label>
                  <Input required value={formData.user_name} onChange={(e) => setFormData({...formData, user_name: e.target.value})} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Matricule</label>
                  <Input required value={formData.user_matricule} onChange={(e) => setFormData({...formData, user_matricule: e.target.value.toUpperCase()})} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 font-bold font-mono text-blue-600" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Date Sortie</label>
                  <Input type="date" required value={formData.loan_date} onChange={(e) => handleLoanDateChange(e.target.value)} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Date Retour</label>
                  <Input type="date" required value={formData.due_date} onChange={(e) => setFormData({...formData, due_date: e.target.value})} className="h-14 bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 font-bold" />
                </div>
              </div>
              <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl shadow-xl transition-all font-black uppercase text-xs tracking-widest"><Save size={18} className="mr-2" /> Enregistrer</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
