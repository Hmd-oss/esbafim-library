import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Loader2, X, Trash2, Edit3, BookOpen, Check, BookmarkX, Save, Barcode } from "lucide-react";

// --- INTERFACES ---
interface Book {
  id: number;
  title: string;
  isbn: string; // Vérifié : Utilisation de isbn
  author_id: number;
  category_id: number;
  author_name: string;
  category_name: string;
  status: string;
}

interface ListItem {
  id: number;
  name: string;
}

export default function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<ListItem[]>([]);
  const [categories, setCategories] = useState<ListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    isbn: "", // Vérifié : isbn ici aussi
    author_id: "",
    category_id: "",
    status: "disponible"
  });

  const fetchBooks = () => {
    setLoading(true);
    fetch("http://localhost/api-esbafim/public/index.php/books")
      .then(res => res.json())
      .then(data => { if (data.success) setBooks(data.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  const fetchMetadata = () => {
    fetch("http://localhost/api-esbafim/public/index.php/authors").then(res => res.json()).then(res => { if (res.success) setAuthors(res.data); });
    fetch("http://localhost/api-esbafim/public/index.php/categories").then(res => res.json()).then(res => { if (res.success) setCategories(res.data); });
  };

  useEffect(() => { fetchBooks(); fetchMetadata(); }, []);

  const openAddModal = () => {
    setEditingBook(null);
    setFormData({ title: "", isbn: "", author_id: "", category_id: "", status: "disponible" });
    setIsModalOpen(true);
  };

  const openEditModal = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      isbn: book.isbn || "",
      author_id: String(book.author_id),
      category_id: String(book.category_id),
      status: book.status
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingBook ? "PUT" : "POST";
    const body = editingBook ? { ...formData, id: editingBook.id } : formData;
    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/books", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) { setIsModalOpen(false); fetchBooks(); }
      else alert(data.message);
    } catch { alert("Erreur serveur"); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Supprimer ce livre ?")) {
      await fetch(`http://localhost/api-esbafim/public/index.php/books?id=${id}`, { method: "DELETE" });
      fetchBooks();
    }
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (b.author_name?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = {
    total: books.length,
    dispo: books.filter(b => b.status === "disponible").length,
    emprunte: books.filter(b => b.status === "emprunté").length
  };

  return (
    <div className="relative min-h-screen p-6 bg-slate-50/50">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight italic">Livres</h2>
          <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">Catalogue ESBAFIM</p>
        </div>
        <Button onClick={openAddModal} className="bg-slate-900 hover:bg-blue-600 text-white rounded-2xl h-14 px-8 shadow-xl transition-all font-black uppercase text-xs">
          <Plus size={20} className="mr-2" /> Nouveau Livre
        </Button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-lg"><BookOpen size={20}/></div>
          <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</p><p className="text-2xl font-black">{stats.total}</p></div>
        </div>
        {/* ... autres stats ... */}
      </div>

      {/* TABLEAU */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>
        ) : (
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="h-16 border-slate-100">
                <TableHead className="font-black uppercase text-[10px] tracking-widest pl-8">Livre / ISBN</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Auteur & Catégorie</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest text-right pr-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBooks.map((b) => (
                <TableRow key={b.id} className="group border-slate-50 hover:bg-slate-50/30 transition-colors h-24">
                  <TableCell className="pl-8">
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 uppercase text-sm">{b.title}</span>
                      <span className="text-[10px] font-bold text-blue-600 font-mono tracking-tighter">{b.isbn || "SANS ISBN"}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col text-[10px] uppercase font-bold">
                      <span className="text-slate-900">{b.author_name}</span>
                      <span className="text-slate-400">{b.category_name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEditModal(b)} className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 hover:text-blue-600"><Edit3 size={18} /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(b.id)} className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 hover:text-rose-600"><Trash2 size={18} /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* MODAL FORMULAIRE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-lg font-black uppercase italic tracking-tighter">{editingBook ? "Modifier" : "Nouveau"} Livre</h3>
              <button onClick={() => setIsModalOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20"><X size={18}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase">Titre</label>
                <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Barcode size={12}/> ISBN</label>
                <Input placeholder="Ex: 9782100810369" value={formData.isbn} onChange={e => setFormData({...formData, isbn: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase">Auteur</label>
                  <select required className="w-full h-12 rounded-xl bg-slate-50 px-4 font-bold outline-none border-none" value={formData.author_id} onChange={e => setFormData({...formData, author_id: e.target.value})}>
                    <option value="">Choisir...</option>
                    {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase">Catégorie</label>
                  <select required className="w-full h-12 rounded-xl bg-slate-50 px-4 font-bold outline-none border-none" value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})}>
                    <option value="">Choisir...</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white font-black uppercase rounded-2xl shadow-xl flex gap-3 mt-4 transition-all">
                <Save size={20}/> {editingBook ? "Mettre à jour" : "Enregistrer"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
