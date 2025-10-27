// Page dyal Salles - gestion dyal les salles de formation
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Plus, Pencil, Trash2, Users, Monitor, Projector } from 'lucide-react';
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
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function Salles() {
  const [open, setOpen] = useState(false);
  const [editingSalle, setEditingSalle] = useState(null);

  // Sample data - ghadi yji mn API Symfony
  const salles = [
    { 
      id: 1, 
      nom: 'Salle A',
      capacite: 20,
      equipements: ['Projecteur', 'Tableau blanc', 'WiFi', 'Climatisation'],
      disponible: true,
      description: 'Grande salle pour les formations IT'
    },
    { 
      id: 2, 
      nom: 'Salle B',
      capacite: 25,
      equipements: ['2 Écrans', 'Tableau blanc', 'WiFi', 'Climatisation', 'Matériel audio'],
      disponible: true,
      description: 'Salle équipée pour formations multimédia'
    },
    { 
      id: 3, 
      nom: 'Salle C',
      capacite: 15,
      equipements: ['Tableau blanc', 'WiFi', 'Climatisation'],
      disponible: false,
      description: 'Petite salle pour cours de langues'
    },
  ];

  // Function bach n7ell Dialog dyal ajout
  const handleAdd = () => {
    setEditingSalle(null);
    setOpen(true);
  };

  // Function bach n7ell Dialog dyal modification
  const handleEdit = (salle) => {
    setEditingSalle(salle);
    setOpen(true);
  };

  // Function dyal submit - statique pour le moment
  const handleSubmit = (e) => {
    e.preventDefault();
    // Hna ghadi nzid API call l Symfony
    toast.success(editingSalle ? 'Salle modifiée avec succès!' : 'Salle ajoutée avec succès!');
    setOpen(false);
  };

  // Function dyal suppression - statique
  const handleDelete = (id) => {
    // Hna ghadi nzid API call l Symfony
    toast.success('Salle supprimée avec succès!');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Salles</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos salles et leurs équipements
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAdd} className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Nouvelle salle
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>
                    {editingSalle ? 'Modifier la salle' : 'Nouvelle salle'}
                  </DialogTitle>
                  <DialogDescription>
                    Remplissez les informations de la salle
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="nom">Nom de la salle</Label>
                    <Input 
                      id="nom" 
                      placeholder="Salle A" 
                      defaultValue={editingSalle?.nom}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="capacite">Capacité</Label>
                    <Input 
                      id="capacite" 
                      type="number"
                      placeholder="20" 
                      defaultValue={editingSalle?.capacite}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Décrivez la salle..."
                      rows={3}
                      defaultValue={editingSalle?.description}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="equipements">Équipements (séparés par des virgules)</Label>
                    <Input 
                      id="equipements" 
                      placeholder="Projecteur, Tableau blanc, WiFi" 
                      defaultValue={editingSalle?.equipements?.join(', ')}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="disponible">Disponible</Label>
                    <Switch 
                      id="disponible"
                      defaultChecked={editingSalle?.disponible ?? true}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Annuler
                  </Button>
                  <Button type="submit">
                    {editingSalle ? 'Modifier' : 'Ajouter'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Grid dyal salles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {salles.map((salle) => (
            <div key={salle.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{salle.nom}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{salle.description}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  salle.disponible 
                    ? 'bg-primary/10 text-primary' 
                    : 'bg-destructive/10 text-destructive'
                }`}>
                  {salle.disponible ? 'Disponible' : 'Occupée'}
                </span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="font-medium">Capacité:</span> {salle.capacite} personnes
                </div>
                
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Équipements:</p>
                  <div className="flex flex-wrap gap-1">
                    {salle.equipements.map((equip, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
                      >
                        {equip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-border">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(salle)}
                >
                  <Pencil className="h-4 w-4 mr-2" />
                  Modifier
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleDelete(salle.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
