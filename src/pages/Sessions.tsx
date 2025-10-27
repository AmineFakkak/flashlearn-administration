// Page dyal Sessions - gestion dyal sessions dyal formations
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Plus, Pencil, Trash2, Calendar, Clock, MapPin } from 'lucide-react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function Sessions() {
  const [open, setOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);

  // Sample data - ghadi yji mn API Symfony
  const sessions = [
    { 
      id: 1, 
      formation: 'React Avancé', 
      formateur: 'Ahmed Alami',
      dateDebut: '2025-02-01',
      dateFin: '2025-02-28',
      horaire: '09:00 - 17:00',
      salle: 'Salle A',
      statut: 'Planifiée',
      places: 20,
      inscrits: 15
    },
    { 
      id: 2, 
      formation: 'Python pour débutants', 
      formateur: 'Sara Bennani',
      dateDebut: '2025-02-10',
      dateFin: '2025-03-10',
      horaire: '14:00 - 18:00',
      salle: 'Salle B',
      statut: 'En cours',
      places: 25,
      inscrits: 25
    },
    { 
      id: 3, 
      formation: 'Anglais Business', 
      formateur: 'Karim Idrissi',
      dateDebut: '2025-03-01',
      dateFin: '2025-04-15',
      horaire: '18:00 - 20:00',
      salle: 'Salle C',
      statut: 'Planifiée',
      places: 15,
      inscrits: 8
    },
  ];

  // Function bach n7ell Dialog dyal ajout
  const handleAdd = () => {
    setEditingSession(null);
    setOpen(true);
  };

  // Function bach n7ell Dialog dyal modification
  const handleEdit = (session) => {
    setEditingSession(session);
    setOpen(true);
  };

  // Function dyal submit - statique pour le moment
  const handleSubmit = (e) => {
    e.preventDefault();
    // Hna ghadi nzid API call l Symfony
    toast.success(editingSession ? 'Session modifiée avec succès!' : 'Session ajoutée avec succès!');
    setOpen(false);
  };

  // Function dyal suppression - statique
  const handleDelete = (id) => {
    // Hna ghadi nzid API call l Symfony
    toast.success('Session supprimée avec succès!');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sessions</h1>
            <p className="text-muted-foreground mt-1">
              Planifiez et gérez les sessions de formation
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAdd} className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Nouvelle session
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>
                    {editingSession ? 'Modifier la session' : 'Nouvelle session'}
                  </DialogTitle>
                  <DialogDescription>
                    Remplissez les informations de la session
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="formation">Formation</Label>
                    <Select defaultValue={editingSession?.formation}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une formation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="React Avancé">React Avancé</SelectItem>
                        <SelectItem value="Python pour débutants">Python pour débutants</SelectItem>
                        <SelectItem value="Anglais Business">Anglais Business</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="formateur">Formateur</Label>
                    <Select defaultValue={editingSession?.formateur}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un formateur" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ahmed Alami">Ahmed Alami</SelectItem>
                        <SelectItem value="Sara Bennani">Sara Bennani</SelectItem>
                        <SelectItem value="Karim Idrissi">Karim Idrissi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="dateDebut">Date début</Label>
                      <Input 
                        id="dateDebut" 
                        type="date" 
                        defaultValue={editingSession?.dateDebut}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="dateFin">Date fin</Label>
                      <Input 
                        id="dateFin" 
                        type="date" 
                        defaultValue={editingSession?.dateFin}
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="horaire">Horaire</Label>
                    <Input 
                      id="horaire" 
                      placeholder="09:00 - 17:00" 
                      defaultValue={editingSession?.horaire}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="salle">Salle</Label>
                      <Select defaultValue={editingSession?.salle}>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner une salle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Salle A">Salle A</SelectItem>
                          <SelectItem value="Salle B">Salle B</SelectItem>
                          <SelectItem value="Salle C">Salle C</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="places">Places disponibles</Label>
                      <Input 
                        id="places" 
                        type="number" 
                        defaultValue={editingSession?.places}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Annuler
                  </Button>
                  <Button type="submit">
                    {editingSession ? 'Modifier' : 'Ajouter'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Table dyal sessions */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Formation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Formateur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Période
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Salle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Inscrits
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sessions.map((session) => (
                  <tr key={session.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-foreground">{session.formation}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Clock className="h-3 w-3" />
                        {session.horaire}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {session.formateur}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {session.dateDebut} → {session.dateFin}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {session.salle}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        session.statut === 'En cours' 
                          ? 'bg-primary/10 text-primary' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {session.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {session.inscrits}/{session.places}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEdit(session)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDelete(session.id)}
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
