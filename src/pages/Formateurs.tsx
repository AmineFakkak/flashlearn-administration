// Page dyal Formateurs - gestion dyal les formateurs
// Fih dialog bach nzido wla n3edlo formateurs
// Fih search w filter
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Plus, Pencil, Trash2, Mail, Phone, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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

// Type dyal formateur
type Formateur = {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  specialite: string;
  experience: string;
  statut: string;
};

export default function Formateurs() {
  // States dyal dialog w editing
  const [open, setOpen] = useState(false);
  const [editingFormateur, setEditingFormateur] = useState<Formateur | null>(null);
  
  // States dyal search w filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSpecialite, setFilterSpecialite] = useState('all');

  // State dyal form data
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    specialite: '',
    experience: '',
    bio: ''
  });

  // Sample data - ghadi yji mn API Symfony - hna khassna nst3mlo state bach n9dro nzido w n3edlo
  const [formateurs, setFormateurs] = useState<Formateur[]>([
    { 
      id: 1, 
      nom: 'Ahmed Alami',
      email: 'ahmed.alami@flashlearn.ma',
      telephone: '+212 6 12 34 56 78',
      specialite: 'Développement Web',
      experience: '10 ans',
      statut: 'Actif'
    },
    { 
      id: 2, 
      nom: 'Sara Bennani',
      email: 'sara.bennani@flashlearn.ma',
      telephone: '+212 6 98 76 54 32',
      specialite: 'Python & Data Science',
      experience: '8 ans',
      statut: 'Actif'
    },
    { 
      id: 3, 
      nom: 'Karim Idrissi',
      email: 'karim.idrissi@flashlearn.ma',
      telephone: '+212 6 11 22 33 44',
      specialite: 'Langues',
      experience: '15 ans',
      statut: 'Actif'
    },
    { 
      id: 4, 
      nom: 'Yasmine Tazi',
      email: 'yasmine.tazi@flashlearn.ma',
      telephone: '+212 6 55 44 33 22',
      specialite: 'Développement Web',
      experience: '5 ans',
      statut: 'Actif'
    }
  ]);

  // Function bach nfiltriw formateurs b search w specialite
  const filteredFormateurs = formateurs.filter((formateur) => {
    // Filter b search query - kaytsena3 f nom, email, telephone
    const matchesSearch = 
      formateur.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formateur.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formateur.telephone.includes(searchQuery);

    // Filter b specialite
    const matchesSpecialite = 
      filterSpecialite === 'all' || formateur.specialite === filterSpecialite;

    return matchesSearch && matchesSpecialite;
  });

  // Function bach n7ell Dialog dyal ajout
  const handleAdd = () => {
    setEditingFormateur(null);
    setFormData({
      nom: '',
      email: '',
      telephone: '',
      specialite: '',
      experience: '',
      bio: ''
    });
    setOpen(true);
  };

  // Function bach n7ell Dialog dyal modification
  const handleEdit = (formateur: Formateur) => {
    setEditingFormateur(formateur);
    setFormData({
      nom: formateur.nom,
      email: formateur.email,
      telephone: formateur.telephone,
      specialite: formateur.specialite,
      experience: formateur.experience,
      bio: ''
    });
    setOpen(true);
  };

  // Function dyal submit - statique pour le moment
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingFormateur) {
      // T3dil formateur - update f list
      setFormateurs(formateurs.map(f => 
        f.id === editingFormateur.id 
          ? { ...f, ...formData }
          : f
      ));
      toast.success('Formateur modifié avec succès!');
    } else {
      // Zid formateur jdid
      const newFormateur: Formateur = {
        id: Math.max(...formateurs.map(f => f.id)) + 1,
        nom: formData.nom,
        email: formData.email,
        telephone: formData.telephone,
        specialite: formData.specialite,
        experience: formData.experience,
        statut: 'Actif'
      };
      setFormateurs([...formateurs, newFormateur]);
      toast.success('Formateur ajouté avec succès!');
    }
    
    setOpen(false);
    setFormData({
      nom: '',
      email: '',
      telephone: '',
      specialite: '',
      experience: '',
      bio: ''
    });
  };

  // Function dyal suppression
  const handleDelete = (id: number) => {
    // 7yed formateur mn list
    setFormateurs(formateurs.filter(f => f.id !== id));
    toast.success('Formateur supprimé avec succès!');
  };

  // Function bach nbedlo values dyal form
  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Formateurs</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos formateurs et leurs compétences
            </p>
          </div>
          {/* Button dyal ajout formateur jdid */}
          <Button onClick={handleAdd} className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Nouveau formateur
          </Button>
        </div>

        {/* Search w Filter bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par nom, email ou téléphone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {/* Filter b specialite */}
          <Select value={filterSpecialite} onValueChange={setFilterSpecialite}>
            <SelectTrigger className="w-full sm:w-[240px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filtrer par spécialité" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les spécialités</SelectItem>
              <SelectItem value="Développement Web">Développement Web</SelectItem>
              <SelectItem value="Python & Data Science">Python & Data Science</SelectItem>
              <SelectItem value="Langues">Langues</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Grid dyal formateurs - style cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFormateurs.length > 0 ? (
            filteredFormateurs.map((formateur) => (
              <div key={formateur.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {/* Avatar circle m3a initiales */}
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {formateur.nom.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{formateur.nom}</h3>
                      <p className="text-sm text-muted-foreground">{formateur.specialite}</p>
                    </div>
                  </div>
                </div>
                
                {/* Contact info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {formateur.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    {formateur.telephone}
                  </div>
                </div>

                {/* Footer m3a experience w actions */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">
                    Exp: {formateur.experience}
                  </span>
                  <div className="flex items-center gap-2">
                    {/* Button modifier */}
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleEdit(formateur)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    {/* Button supprimer */}
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDelete(formateur.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // Message ila makanch chi formateur
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">Aucun formateur trouvé</p>
            </div>
          )}
        </div>

        {/* Dialog dyal ajout/modification - barra mn l grid bach mayb9ach problem */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>
                  {editingFormateur ? 'Modifier le formateur' : 'Nouveau formateur'}
                </DialogTitle>
                <DialogDescription>
                  Remplissez les informations du formateur
                </DialogDescription>
              </DialogHeader>
              
              {/* Form fields */}
              <div className="grid gap-4 py-4">
                {/* Nom complet */}
                <div className="grid gap-2">
                  <Label htmlFor="nom">Nom complet</Label>
                  <Input 
                    id="nom" 
                    placeholder="Ahmed Alami" 
                    value={formData.nom}
                    onChange={(e) => handleInputChange('nom', e.target.value)}
                    required
                  />
                </div>
                
                {/* Email */}
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="ahmed@flashlearn.ma" 
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                
                {/* Telephone */}
                <div className="grid gap-2">
                  <Label htmlFor="telephone">Téléphone</Label>
                  <Input 
                    id="telephone" 
                    placeholder="+212 6 12 34 56 78" 
                    value={formData.telephone}
                    onChange={(e) => handleInputChange('telephone', e.target.value)}
                    required
                  />
                </div>
                
                {/* Specialite */}
                <div className="grid gap-2">
                  <Label htmlFor="specialite">Spécialité</Label>
                  <Select 
                    value={formData.specialite}
                    onValueChange={(value) => handleInputChange('specialite', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisissez une spécialité" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Développement Web">Développement Web</SelectItem>
                      <SelectItem value="Python & Data Science">Python & Data Science</SelectItem>
                      <SelectItem value="Langues">Langues</SelectItem>
                      <SelectItem value="Marketing Digital">Marketing Digital</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Experience */}
                <div className="grid gap-2">
                  <Label htmlFor="experience">Expérience</Label>
                  <Input 
                    id="experience" 
                    placeholder="10 ans" 
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    required
                  />
                </div>
                
                {/* Biographie */}
                <div className="grid gap-2">
                  <Label htmlFor="bio">Biographie</Label>
                  <Textarea 
                    id="bio" 
                    placeholder="Décrivez le parcours du formateur..."
                    rows={4}
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                  />
                </div>
              </div>
              
              {/* Dialog footer m3a buttons */}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit">
                  {editingFormateur ? 'Modifier' : 'Ajouter'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
