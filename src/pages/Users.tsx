import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, X, Save, UserPlus, ShieldCheck, BookOpen, User, Trash2, Edit3 } from "lucide-react";

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    first_name: "",
    email: "",
    registration_number: "", // Mis à jour : matricule au lieu de phone
    password: "",
    role: "Utilisateur",
    avatar: "AD"
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost/api-esbafim/public/index.php/users");
      const data = await res.json();
      if (data.success) setUsers(data.data);
    } catch (err) {
      console.error("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const openEditModal = (user: any) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      first_name: user.first_name,
      email: user.email,
      registration_number: user.registration_number || "",
      password: "", 
      role: user.role,
      avatar: user.avatar || "AD"
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingUser ? "PUT" : "POST";
    const body = editingUser ? { ...formData, id: editingUser.id } : formData;

    try {
      const response = await fetch("http://localhost/api-esbafim/public/index.php/users", {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.success) {
        setIsModalOpen(false);
        setEditingUser(null);
        setFormData({ name: "", first_name: "", email: "", registration_number: "", password: "", role: "Utilisateur", avatar: "AD" });
        fetchUsers();
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Erreur serveur");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Supprimer définitivement cet utilisateur ?")) {
      try {
        const response = await fetch(`http://localhost/api-esbafim/public/index.php/users?id=${id}`, {
          method: "DELETE",
        });
        const data = await response.json();
        if (data.success) fetchUsers();
        else alert(data.message);
      } catch (err) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in relative min-h-screen bg-slate-50/50">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">Accès Système</h2>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Utilisateurs & Gestionnaires ESBAFIM</p>
        </div>
        <Button 
          onClick={() => { setEditingUser(null); setFormData({name: "", first_name: "", email: "", registration_number: "", password: "", role: "Utilisateur", avatar: "AD"}); setIsModalOpen(true); }} 
          className="bg-slate-900 hover:bg-blue-600 text-white rounded-2xl h-14 px-8 shadow-xl transition-all font-black uppercase text-xs"
        >
          <UserPlus size={18} className="mr-2" /> Nouvel Utilisateur
        </Button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>
        ) : (
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="font-black uppercase text-[10px] pl-8 py-6 tracking-widest">Identité</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Matricule</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Rôle</TableHead>
                <TableHead className="text-right pr-8 font-black uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length > 0 ? users.map((user) => (
                <TableRow key={user.id} className="hover:bg-slate-50/30 transition-colors group h-24">
                  <TableCell className="pl-8">
                    <div className="flex flex-col uppercase">
                      <span className="font-black text-slate-800 text-sm">{user.name} {user.first_name}</span>
                      <span className="text-[10px] text-blue-600 font-bold lowercase italic">{user.email}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-black text-slate-500 font-mono italic">
                    {user.registration_number || "---"}
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest border ${
                      user.role === 'Admin' ? 'bg-slate-900 text-white border-slate-900' : 
                      user.role === 'Bibliothécaire' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                      'bg-slate-50 text-slate-400 border-slate-100'
                    }`}>
                      {user.role === 'Admin' ? <ShieldCheck size={12}/> : user.role === 'Bibliothécaire' ? <BookOpen size={12}/> : <User size={12}/>}
                      {user.role}
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <Button variant="ghost" size="icon" onClick={() => openEditModal(user)} className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 hover:text-blue-600 hover:bg-blue-50">
                        <Edit3 size={18} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(user.id)} className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 hover:text-rose-600 hover:bg-rose-50">
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-10 text-slate-400 font-bold uppercase text-xs">Aucun utilisateur trouvé</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-4 pt-16">
          <div className="fixed inset-0" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-top-10 duration-300 mb-10">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <h3 className="text-lg font-black uppercase italic tracking-tighter">
                {editingUser ? "Modifier Compte" : "Nouveau Compte"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20"><X size={18}/></button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nom</label>
                  <Input required value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold placeholder:text-slate-300" placeholder="Nom" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Prénom</label>
                  <Input required value={formData.first_name} onChange={(e)=>setFormData({...formData, first_name: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold placeholder:text-slate-300" placeholder="Prénom" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Matricule ESBAFIM</label>
                <Input required value={formData.registration_number} onChange={(e)=>setFormData({...formData, registration_number: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold text-blue-600 uppercase" placeholder="Ex: ESB-24-000" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Email professionnel</label>
                <Input required type="email" value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" placeholder="nom@esbafim.cd" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Mot de passe</label>
                  <Input type="password" value={formData.password} onChange={(e)=>setFormData({...formData, password: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none font-bold" placeholder="••••••" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Rôle</label>
                  <select value={formData.role} onChange={(e)=>setFormData({...formData, role: e.target.value})} className="w-full h-12 rounded-xl bg-slate-50 border-none font-bold text-sm px-3 outline-none focus:ring-2 focus:ring-blue-600">
                    <option value="Utilisateur">Utilisateur</option>
                    <option value="Bibliothécaire">Bibliothécaire</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              </div>

              <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white font-black uppercase rounded-2xl shadow-xl transition-all flex gap-3 mt-4">
                <Save size={18} />
                {editingUser ? "Mettre à jour" : "Créer le compte"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
