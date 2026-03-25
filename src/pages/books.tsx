import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter } from "lucide-react";

export default function Books() {
  const books = [
    { id: "B001", title: "Gestion de la Banque", author: "P. Koffi", cat: "Banque", status: "Disponible" },
    { id: "B002", title: "Finance de Marché", author: "A. Traoré", cat: "Finance", status: "Emprunté" },
    { id: "B003", title: "Management RH", author: "S. Diallo", cat: "Management", status: "Disponible" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Gestion des Livres</h2>
        <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white rounded-xl">
          <Plus size={18} className="mr-2" /> Ajouter un livre
        </Button>
      </div>

      <div className="flex gap-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input placeholder="Titre, auteur, ISBN..." className="pl-10 border-none bg-slate-50 focus-visible:ring-brand-blue" />
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200"><Filter size={18} /></Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="font-bold">Code</TableHead>
              <TableHead className="font-bold">Titre</TableHead>
              <TableHead className="font-bold">Auteur</TableHead>
              <TableHead className="font-bold">Statut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {books.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="font-mono text-xs text-slate-400">{b.id}</TableCell>
                <TableCell className="font-bold text-slate-700">{b.title}</TableCell>
                <TableCell>{b.author}</TableCell>
                <TableCell>
                  <Badge className={b.status === "Disponible" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-amber-50 text-amber-700 border-amber-100"}>
                    {b.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
