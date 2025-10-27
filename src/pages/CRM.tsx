// Page dyal CRM - gestion dyal prospects et clients
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Plus, Pencil, Trash2, Mail, Phone, Building } from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function CRM() {
  const [open, setOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  // Sample data - ghadi yji mn API Symfony
  const contacts = [
    { 
      id: 1, 
      nom: 'ACME Corp',
      type: 'Entreprise',
      contact: 'Mohammed Alami',
      email: 'contact@acmecorp.ma',
      telephone: '+212 5 22 12 34 56',
      statut: 'Client',
      derniereInteraction: '2025-01-20',
      notes: 'Intéressé par formations IT'
    },
    { 
      id: 2, 
      nom: 'TechStart Solutions',
      type: 'Entreprise',
      contact: 'Fatima Bennani',
      email: 'f.bennani@techstart.ma',
      telephone: '+212 5 22 98 76 54',
      statut: 'Prospect',
      derniereInteraction: '2025-01-22',
      notes: 'Demande de devis Python'
    },
    { 
      id: 3, 
      nom: 'Digital Maroc',
      type: 'Partenaire',
      contact: 'Karim El Idrissi',
      email: 'karim@digitalmaroc.ma',
      telephone: '+212 5 22 11 22 33',
      statut: 'Partenaire',
      derniereInteraction: '2025-01-18',
      notes: 'Partenaire pour le marketing digital'
    },
  ];

  // Function bach n7ell Dialog dyal ajout
  const handleAdd = () => {
    setEditingContact(null);
    setOpen(true);
  };

  // Function bach n7ell Dialog dyal modification
  const handleEdit = (contact) => {
    setEditingContact(contact);
    setOpen(true);
  };

  // Function dyal submit - statique pour le moment
  const handleSubmit = (e) => {
    e.preventDefault();
    // Hna ghadi nzid API call l Symfony
    toast.success(editingContact ? 'Contact modifié avec succès!' : 'Contact ajouté avec succès!');
    setOpen(false);
  };

  // Function dyal suppression - statique
  const handleDelete = (id) => {
    // Hna ghadi nzid API call l Symfony
    toast.success('Contact supprimé avec succès!');
  };

  // Function bach nretourner badge dyal statut
  const getStatutBadge = (statut) => {
    const colors = {
      'Client': 'bg-primary/10 text-primary',
      'Prospect': 'bg-yellow-500/10 text-yellow-600',
      'Partenaire': 'bg-purple-500/10 text-purple-600'
    };
    return colors[statut] || 'bg-muted text-muted-foreground';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">CRM</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos prospects, clients et partenaires
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAdd} className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Nouveau contact
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>
                    {editingContact ? 'Modifier le contact' : 'Nouveau contact'}
                  </DialogTitle>
                  <DialogDescription>
                    Remplissez les informations du contact
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="nom">Nom de l'entreprise/contact</Label>
                    <Input 
                      id="nom" 
                      placeholder="ACME Corp" 
                      defaultValue={editingContact?.nom}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select defaultValue={editingContact?.type}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Entreprise">Entreprise</SelectItem>
                        <SelectItem value="Partenaire">Partenaire</SelectItem>
                        <SelectItem value="Individuel">Individuel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contact">Personne de contact</Label>
                    <Input 
                      id="contact" 
                      placeholder="Mohammed Alami" 
                      defaultValue={editingContact?.contact}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email"
                      placeholder="contact@acmecorp.ma" 
                      defaultValue={editingContact?.email}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input 
                      id="telephone" 
                      placeholder="+212 5 22 12 34 56" 
                      defaultValue={editingContact?.telephone}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="statut">Statut</Label>
                    <Select defaultValue={editingContact?.statut}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Prospect">Prospect</SelectItem>
                        <SelectItem value="Client">Client</SelectItem>
                        <SelectItem value="Partenaire">Partenaire</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea 
                      id="notes" 
                      placeholder="Informations complémentaires..."
                      rows={3}
                      defaultValue={editingContact?.notes}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Annuler
                  </Button>
                  <Button type="submit">
                    {editingContact ? 'Modifier' : 'Ajouter'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Clients</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Building className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Prospects</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Building className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Partenaires</p>
              </div>
            </div>
          </div>
        </div>

        {/* Grid dyal contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {contacts.map((contact) => (
            <div key={contact.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-foreground">{contact.nom}</h3>
                    <Badge className={getStatutBadge(contact.statut)}>
                      {contact.statut}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{contact.type}</p>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  {contact.contact}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {contact.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {contact.telephone}
                </div>
              </div>

              {contact.notes && (
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">{contact.notes}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  Dernière interaction: {contact.derniereInteraction}
                </span>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleEdit(contact)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDelete(contact.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
