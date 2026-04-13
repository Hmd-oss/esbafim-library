import { useState, useEffect } from "react";
import { Search, Book, Clock, LogOut, Bookmark, LayoutDashboard, CalendarCheck, BookOpen, Filter, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import libraryImg from "../assets/library.jpg";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("accueil");
  const [books, setBooks] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [myLoans, setMyLoans] = useState<any[]>([]);
  const [myReservations, setMyReservations] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem("user") || '{"name": "Étudiant", "matricule": "MAT-001"}');

  const fetchData = async () => {
    try {
      const resB = await fetch("http://localhost/api-esbafim/public/index.php/books");
      const dataB = await resB.json();
      if (dataB.success) setBooks(dataB.data);

      const resC = await fetch("http://localhost/api-esbafim/public/index.php/categories");
      const dataC = await resC.json();
      if (dataC.success) setCategories(dataC.data);

      const resL = await fetch(`http://localhost/api-esbafim/public/index.php/loans?matricule=${user.matricule}`);
      const dataL = await resL.json();
      if (dataL.success) setMyLoans(dataL.data);

      const resR = await fetch(`http://localhost/api-esbafim/public/index.php/reservations?matricule=${user.matricule}`);
      const dataR = await resR.json();
      if (dataR.success) setMyReservations(dataR.data);
    } catch (err) { console.error("Erreur de chargement"); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleAction = (type: "emprunt" | "reservation", book: any) => {
    alert(`Demande de ${type} envoyée pour : ${book.title}. Veuillez passer à l'administration.`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex">
      <aside className="w-72 bg-slate-900 h-screen sticky top-0 flex flex-col p-6 text-white z-50">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-xl">E</div>
          <div className="flex flex-col text-white font-black uppercase tracking-tighter">
            <span>ESBAFIM</span>
            <span className="text-[8px] text-blue-400 tracking-[0.3em]">Digital Library</span>
          </div>
        </div>
        <nav className="flex-1 space-y-2">
          <NavItem icon={LayoutDashboard} label="Accueil" active={activeTab === "accueil"} onClick={() => setActiveTab("accueil")} />
          <NavItem icon={BookOpen} label="Livres" active={activeTab === "livres"} onClick={() => setActiveTab("livres")} />
          <NavItem icon={Filter} label="Catégories" active={activeTab === "categories"} onClick={() => setActiveTab("categories")} />
          <div className="h-px bg-white/5 my-4" />
          <NavItem icon={Clock} label="Mes Emprunts" active={activeTab === "emprunts"} onClick={() => setActiveTab("emprunts")} />
          <NavItem icon={CalendarCheck} label="Réservations" active={activeTab === "reservations"} onClick={() => setActiveTab("reservations")} />
        </nav>
        <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-4">
            <div className="px-4 py-3 bg-white/5 rounded-2xl flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-xs">{user.name.charAt(0)}</div>
                <div className="flex flex-col overflow-hidden text-xs font-black">
                    <span className="truncate">{user.name}</span>
                    <span className="text-[9px] text-slate-500 font-mono">{user.matricule}</span>
                </div>
            </div>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all text-xs font-black uppercase"><LogOut size={16} /> Quitter</button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-y-auto">
        {activeTab === "accueil" && (
          <>
            <header className="relative h-[400px] flex items-center px-12 overflow-hidden bg-slate-900">
              <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: `url(${libraryImg})` }}>
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/40"></div>
              </div>
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">Explorez le savoir <br/> <span className="text-blue-500">sans limites.</span></h1>
                <div className="relative mt-8 group">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                  <input type="text" placeholder="Titre, auteur, mot-clé..." className="w-full h-16 bg-white rounded-2xl pl-16 pr-6 text-slate-900 font-bold shadow-2xl outline-none" onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
              </div>
            </header>
            <main className="px-12 -mt-10 pb-20 relative z-20">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {books.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase())).map((book: any) => (
                  <BookCard key={book.id} book={book} onLoan={() => handleAction("emprunt", book)} onReserve={() => handleAction("reservation", book)} />
                ))}
              </div>
            </main>
          </>
        )}

        {activeTab === "livres" && (
          <div className="p-12 space-y-8 text-left">
            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Catalogue Complet</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {books.map((book: any) => <BookCard key={book.id} book={book} onLoan={() => handleAction("emprunt", book)} onReserve={() => handleAction("reservation", book)} />)}
            </div>
          </div>
        )}

        {activeTab === "emprunts" && (
          <div className="p-12 space-y-8 text-left">
            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Mes Emprunts</h2>
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden text-xs text-slate-600">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100 uppercase text-[10px] font-black text-slate-400">
                  <tr><th className="px-8 py-5">Livre ID</th><th className="px-8 py-5">Date Sortie</th><th className="px-8 py-5">Statut</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50 font-bold">
                  {myLoans.map((loan) => (
                    <tr key={loan.id} className="hover:bg-slate-50/50">
                      <td className="px-8 py-6 font-black text-slate-900 tracking-tight">#{loan.book_id}</td>
                      <td className="px-8 py-6">{loan.loan_date}</td>
                      <td className="px-8 py-6">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${loan.status === 'En cours' ? 'bg-blue-100 text-blue-600' : 'bg-rose-100 text-rose-600'}`}>{loan.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "reservations" && (
          <div className="p-12 space-y-8 text-left">
            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Mes Réservations</h2>
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden text-xs text-slate-600">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100 uppercase text-[10px] font-black text-slate-400">
                  <tr><th className="px-8 py-5">Livre ID</th><th className="px-8 py-5">Date Réservation</th><th className="px-8 py-5">Priorité</th><th className="px-8 py-5">Statut</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50 font-bold">
                  {myReservations.map((res) => (
                    <tr key={res.id} className="hover:bg-slate-50/50">
                      <td className="px-8 py-6 font-black text-slate-900 tracking-tight">#{res.book_id}</td>
                      <td className="px-8 py-6">{res.reservation_date}</td>
                      <td className="px-8 py-6 italic text-blue-600 uppercase font-black">{res.priority}</td>
                      <td className="px-8 py-6">
                        <span className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-amber-100 text-amber-600">{res.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "categories" && (
          <div className="p-12 space-y-8 text-left">
            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Catégories</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categories.map((cat: any) => (
                <button key={cat.id} onClick={() => { setSearchTerm(cat.name); setActiveTab("livres"); }} className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:bg-blue-600 transition-all text-left">
                  <Bookmark className="text-blue-600 mb-4 group-hover:text-white" size={32} />
                  <p className="text-xl font-black text-slate-900 uppercase italic group-hover:text-white">{cat.name}</p>
                  <ArrowRight className="mt-4 text-slate-300 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const NavItem = ({ icon: Icon, label, active, onClick }: any) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all font-black uppercase text-[10px] tracking-widest ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
    <Icon size={18} /> {label}
  </button>
);

const BookCard = ({ book, onLoan, onReserve }: any) => {
  const imageUrl = `http://localhost/api-esbafim/public/images/${encodeURIComponent(book.image_url)}`;
  return (
    <div className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col h-full">
      <div className="aspect-[3/4] bg-slate-100 rounded-3xl mb-6 overflow-hidden relative border border-slate-50">
        <img src={imageUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { (e.target as HTMLImageElement).src = libraryImg; }} />
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${book.status === 'disponible' ? 'bg-emerald-500 text-white' : 'bg-slate-400 text-white'}`}>{book.status}</div>
      </div>
      <h3 className="font-black text-slate-900 uppercase italic leading-tight mb-1 truncate text-sm text-left">{book.title}</h3>
      <p className="text-slate-400 text-[10px] font-bold mb-6 tracking-wide uppercase text-left">ISBN: {book.isbn || 'ESBAFIM-LIB'}</p>
      <div className="flex gap-2 mt-auto">
        <Button onClick={onReserve} className="flex-1 bg-slate-900 hover:bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase h-11 transition-all active:scale-95"><Bookmark size={14} className="mr-2" /> Réserver</Button>
        <Button onClick={onLoan} disabled={book.status !== 'disponible'} className="flex-1 bg-slate-900 hover:bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase h-11 transition-all active:scale-95 disabled:bg-slate-300"><Book size={14} className="mr-2" /> Emprunter</Button>
      </div>
    </div>
  );
};
