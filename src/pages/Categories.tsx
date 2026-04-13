import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, FolderTree, BookText, ChevronRight, Loader2, X, Trash2, Edit3, Save } from "lucide-react";

interface Category {
  id: number;
  name: string;
  description: string;
  color: string;
  book_count: number;
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "bg-blue-600"
  });

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/categories");
      const data = await res.json();
      if (data.success) setCategories(data.data);
    } catch (err) {
      console.error("Erreur de chargement des catégories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ name: "", description: "", color: "bg-blue-600" });
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setIsEditing(true);
    setCurrentId(cat.id);
    setFormData({ 
        name: cat.name, 
        description: cat.description || "", 
        color: cat.color || "bg-blue-600" 
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = isEditing ? "PUT" : "POST";
    const payload = isEditing ? { ...formData, id: currentId } : formData;

    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/categories", {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        fetchCategories();
      } else {
        alert("Erreur : " + data.message);
      }
    } catch (err) {
      alert("Erreur de connexion au serveur");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Voulez-vous supprimer cette catégorie ?")) {
      try {
        const res = await fetch(`http://localhost/api-esbafim/public/index.php/categories?id=${id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (data.success) fetchCategories();
        else alert(data.message);
      } catch (err) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  return (
    <div className="relative min-h-screen p-6 bg-slate-50/50">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight italic">Catégories</h2>
          <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">Organisation ESBAFIM</p>
        </div>
        <Button onClick={openAddModal} className="bg-slate-900 hover:bg-blue-600 text-white rounded-2xl h-14 px-8 shadow-xl transition-all font-black uppercase text-xs">
          <Plus size={20} className="mr-2" /> Nouvelle Catégorie
        </Button>
      </div>

      {/* GRID DES CARTES */}
      {loading ? (
        <div className="flex h-64 items-center justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Card key={cat.id} className="group border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden bg-white rounded-[2rem] relative">
              <CardContent className="p-0">
                <div className="p-7">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`h-14 w-14 rounded-2xl ${cat.color || 'bg-blue-600'} flex items-center justify-center text-white shadow-lg`}>
                      <FolderTree size={28} />
                    </div>
                    
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <Button onClick={() => openEditModal(cat)} variant="secondary" size="icon" className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 transition-colors shadow-sm">
                        <Edit3 size={16} />
                      </Button>
                      <Button onClick={() => handleDelete(cat.id)} variant="secondary" size="icon" className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-red-600 hover:text-white text-slate-600 transition-colors shadow-sm">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-slate-800 mb-1 uppercase tracking-tight">{cat.name}</h3>
                  <p className="text-xs font-bold text-slate-400 italic line-clamp-2 min-h-[32px] mb-4">{cat.description || "Pas de description."}</p>
                  
                  <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-2">
                    <div className="flex items-center gap-2 text-blue-600 text-[10px] font-black uppercase">
                      <BookText size={14} /> {cat.book_count || 0} livres
                    </div>
                    <ChevronRight size={16} className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
                <div className={`h-1.5 w-full ${cat.color || 'bg-blue-600'}`} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* FORMULAIRE (MODAL STYLE ACCÈS SYSTÈME) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-4 pt-16">
          <div className="fixed inset-0" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-top-10 duration-300 mb-10">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-lg font-black uppercase italic tracking-tighter">
                {isEditing ? "Modifier Catégorie" : "Nouvelle Catégorie"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <X size={18}/>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nom du rayon</label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Description</label>
                <Input value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Couleur thématique</label>
                <select 
                    value={formData.color} 
                    onChange={e => setFormData({...formData, color: e.target.value})} 
                    className="w-full h-12 rounded-xl bg-slate-50 border-none font-bold text-sm px-3 outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                >
                  <option value="bg-blue-600">Bleu</option>
                  <option value="bg-emerald-600">Vert</option>
                  <option value="bg-rose-600">Rouge</option>
                  <option value="bg-amber-600">Orange</option>
                  <option value="bg-purple-600">Violet</option>
                </select>
              </div>

              <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white font-black uppercase rounded-2xl shadow-xl transition-all flex gap-3 mt-4">
                <Save size={18} />
                {isEditing ? "Mettre à jour" : "Enregistrer la catégorie"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
