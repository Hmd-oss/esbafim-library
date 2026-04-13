import { useState, useEffect } from "react";
import { Clock, BookOpen, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function UserLoans() {
  const [loans, setLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Récupération de l'utilisateur connecté
  const user = JSON.parse(localStorage.getItem("user") || '{"name": "Étudiant", "matricule": "MAT-001"}');

  const fetchLoans = async () => {
    try {
      // On utilise le matricule pour filtrer via ton API PHP
      const res = await fetch(`http://localhost/api-esbafim/public/index.php/loans?matricule=${user.matricule}`);
      const data = await res.json();
      if (data.success) {
        setLoans(data.data);
      }
    } catch (err) {
      console.error("Erreur lors du chargement des emprunts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8 md:p-12 text-left">
      {/* Header avec bouton retour */}
      <div className="max-w-6xl mx-auto mb-12 flex items-center justify-between">
        <div>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-4 font-bold text-xs uppercase"
          >
            <ChevronLeft size={16} /> Retour au Dashboard
          </button>
          <h1 className="text-4xl font-black text-slate-900 uppercase italic tracking-tight flex items-center gap-4">
            <Clock size={36} className="text-blue-600" />
            Mes Emprunts <span className="text-blue-500 text-xl not-italic">({loans.length})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {loading ? (
          <div className="py-20 text-center font-black uppercase text-slate-400 animate-pulse">Chargement de vos emprunts...</div>
        ) : loans.length > 0 ? (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-100 uppercase text-[10px] font-black text-slate-400">
                <tr>
                  <th className="px-8 py-6">Livre</th>
                  <th className="px-8 py-6">Date de sortie</th>
                  <th className="px-8 py-6">Date de retour prévue</th>
                  <th className="px-8 py-6 text-center">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loans.map((loan) => (
                  <tr key={loan.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-9 bg-slate-100 rounded-md flex items-center justify-center text-slate-400">
                          <BookOpen size={16} />
                        </div>
                        <span className="font-black text-slate-900 uppercase tracking-tight text-sm">
                          {loan.book_title || `Livre #${loan.book_id}`}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-slate-600">
                      {new Date(loan.loan_date).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-slate-400 italic">
                      {loan.due_date ? new Date(loan.due_date).toLocaleDateString('fr-FR') : "Non définie"}
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        loan.status === 'En cours' 
                        ? 'bg-blue-100 text-blue-600 shadow-sm shadow-blue-100' 
                        : 'bg-emerald-100 text-emerald-600'
                      }`}>
                        {loan.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] p-20 text-center border border-dashed border-slate-200">
            <div className="h-20 w-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300">
                <Clock size={40} />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase italic">Aucun emprunt actif</h3>
            <p className="text-slate-400 font-bold text-sm mt-2">Parcourez le catalogue pour découvrir de nouveaux ouvrages.</p>
          </div>
        )}
      </div>
    </div>
  );
}
