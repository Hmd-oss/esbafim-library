import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Settings() {
  return (
    <div className="max-w-2xl space-y-8 animate-fade-in">
      <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Paramètres Généraux</h2>
      <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue">Information de l'Établissement</h3>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-400 uppercase">Nom de l'Institution</Label>
              <Input defaultValue="ESBAFIM" className="rounded-xl bg-slate-50 border-none h-11" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-400 uppercase">Délai d'emprunt (jours)</Label>
              <Input type="number" defaultValue="14" className="rounded-xl bg-slate-50 border-none h-11" />
            </div>
          </div>
        </div>
        <Button className="bg-brand-blue text-white w-full h-12 rounded-xl font-bold">Enregistrer les modifications</Button>
      </div>
    </div>
  );
}
