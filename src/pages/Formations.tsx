// Page dyal Formations - list dyal kolchi les formations
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function Formations() {
  const [open, setOpen] = useState(false);
  const [editingFormation, setEditingFormation] = useState(null);

  // Sample data - ghadi yji mn API Symfony
  const formations = [
    { id: 1, titre: 'React Avancé', categorie: 'IT', duree: '40h', statut: 'Active' },
    { id: 2, titre: 'Python pour débutants', categorie: 'IT', duree: '30h', statut: 'Active' },
    { id: 3, titre: 'Anglais Business', categorie: 'Langues', duree: '50h', statut: 'Active' },
    { id: 4, titre: 'Marketing Digital', categorie: 'Marketing', duree: '35h', statut: 'Planifiée' },
  ];

  // Function bach n7ell Dialog dyal ajout
  const handleAdd = () => {
    setEditingFormation(null);
    setOpen(true);
  };

  // Function bach n7ell Dialog dyal modification
  const handleEdit = (formation) => {
    setEditingFormation(formation);
    setOpen(true);
  };

  // Function dyal submit - statique pour le moment
  const handleSubmit = (e) => {
    e.preventDefault();
    // Hna ghadi nzid API call l Symfony
    toast.success(editingFormation ? 'Formation modifiée avec succès!' : 'Formation ajoutée avec succès!');
    setOpen(false);
  };

  // Function dyal suppression - statique
  const handleDelete = (id) => {
    // Hna ghadi nzid API call l Symfony
    toast.success('Formation supprimée avec succès!');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header m3a button dyal ajout */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Formations</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos formations et leur contenu
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAdd} className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Nouvelle formation
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>
                    {editingFormation ? 'Modifier la formation' : 'Nouvelle formation'}
                  </DialogTitle>
                  <DialogDescription>
                    Remplissez les informations de la formation
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="titre">Titre de la formation</Label>
                    <Input 
                      id="titre" 
                      placeholder="React Avancé" 
                      defaultValue={editingFormation?.titre}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="categorie">Catégorie</Label>
                    <Select defaultValue={editingFormation?.categorie}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="IT">IT</SelectItem>
                        <SelectItem value="Langues">Langues</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Management">Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="duree">Durée</Label>
                    <Input 
                      id="duree" 
                      placeholder="40h" 
                      defaultValue={editingFormation?.duree}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Décrivez la formation..."
                      rows={4}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Annuler
                  </Button>
                  <Button type="submit">
                    {editingFormation ? 'Modifier' : 'Ajouter'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters w search */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Rechercher une formation..."
                className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select className="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Toutes les catégories</option>
              <option>IT</option>
              <option>Langues</option>
              <option>Marketing</option>
            </select>
          </div>
        </div>

        {/* Table dyal formations */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Titre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Catégorie
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Durée
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {formations.map((formation) => (
                  <tr key={formation.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-foreground">{formation.titre}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full">
                        {formation.categorie}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {formation.duree}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        formation.statut === 'Active' 
                          ? 'bg-success/10 text-success' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {formation.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEdit(formation)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDelete(formation.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
