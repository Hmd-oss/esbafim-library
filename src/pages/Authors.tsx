import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, UserPen, Loader2, X, Save, Trash2 } from "lucide-react";

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", specialty: "", email: "" });

  const fetchAuthors = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/authors");
      const data = await res.json();
      if (data.success) setAuthors(data.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchAuthors(); }, []);

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ name: "", specialty: "", email: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (author: any) => {
    setIsEditing(true);
    setCurrentId(author.id);
    setFormData({ name: author.name, specialty: author.specialty || "", email: author.email || "" });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = isEditing ? "PUT" : "POST";
    const payload = isEditing ? { ...formData, id: currentId } : formData;

    const res = await fetch("http://localhost/api-esbafim/public/index.php/authors", {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    if (result.success) {
      setIsModalOpen(false);
      fetchAuthors();
    } else {
      alert(result.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet auteur ?")) {
      const res = await fetch(`http://localhost/api-esbafim/public/index.php/authors?id=${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) fetchAuthors();
      else alert(result.message);
    }
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in relative min-h-screen bg-slate-50/50">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Auteurs</h2>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Base de données ESBAFIM</p>
        </div>
        <Button 
          onClick={openAddModal}
          className="bg-slate-900 hover:bg-blue-600 text-white rounded-2xl h-14 px-8 shadow-xl transition-all font-black uppercase text-xs tracking-widest"
        >
          <Plus className="mr-2 h-5 w-5" /> Ajouter un auteur
        </Button>
      </div>

      {/* TABLEAU */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>
        ) : (
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="font-black uppercase text-[10px] pl-8 py-6 tracking-widest">Contributeur</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Spécialité</TableHead>
                <TableHead className="text-right pr-8 font-black uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {authors.map((author: any) => (
                <TableRow key={author.id} className="group hover:bg-slate-50/30 transition-colors h-24">
                  <TableCell className="pl-8">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-black text-lg uppercase shadow-inner">
                        {author.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-lg uppercase leading-tight tracking-tight">{author.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 lowercase italic">{author.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-bold text-slate-500 italic uppercase text-xs">{author.specialty}</TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <Button onClick={() => openEditModal(author)} variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-400 transition-all shadow-sm">
                        <UserPen size={18} />
                      </Button>
                      <Button onClick={() => handleDelete(author.id)} variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-slate-100 hover:bg-red-600 hover:text-white text-slate-400 transition-all shadow-sm">
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* FORMULAIRE (MODAL STYLE ACCÈS SYSTÈME) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-4 pt-16">
          <div className="fixed inset-0" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-top-10 duration-300 mb-10">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-lg font-black uppercase italic tracking-tighter">
                {isEditing ? "Modifier Auteur" : "Nouvel Auteur"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <X size={18}/>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Identité complète</label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Expertise / Spécialité</label>
                <Input value={formData.specialty} onChange={e => setFormData({...formData, specialty: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Adresse Email</label>
                <Input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>

              <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white font-black uppercase rounded-2xl shadow-xl transition-all flex gap-3 mt-4">
                <Save size={18} />
                {isEditing ? "Mettre à jour" : "Enregistrer l'auteur"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
