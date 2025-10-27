// Page dyal Paiements - gestion dyal paiements des stagiaires et formateurs
// Fih tabs w tables w download dyal factures
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { DollarSign, TrendingUp, TrendingDown, Download, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function Paiements() {
  // States dyal search w filter
  const [searchStagiaire, setSearchStagiaire] = useState('');
  const [filterStatut, setFilterStatut] = useState('all');
  const [searchFormateur, setSearchFormateur] = useState('');

  // Sample data - ghadi yji mn API Symfony
  const paiementsStagiaires = [
    { 
      id: 1, 
      stagiaire: 'Youssef Tazi',
      formation: 'React Avancé',
      montant: 5000,
      date: '2025-01-15',
      methode: 'Carte bancaire',
      statut: 'Payé'
    },
    { 
      id: 2, 
      stagiaire: 'Fatima Zahra El Amrani',
      formation: 'Python pour débutants',
      montant: 4500,
      date: '2025-01-18',
      methode: 'Virement',
      statut: 'En attente'
    },
    { 
      id: 3, 
      stagiaire: 'Omar Bensaid',
      formation: 'Anglais Business',
      montant: 6000,
      date: '2025-01-20',
      methode: 'PayPal',
      statut: 'Payé'
    },
  ];

  const paiementsFormateurs = [
    { 
      id: 1, 
      formateur: 'Ahmed Alami',
      session: 'React Avancé - Jan 2025',
      heures: 40,
      tauxHoraire: 300,
      montant: 12000,
      date: '2025-01-31',
      statut: 'Payé'
    },
    { 
      id: 2, 
      formateur: 'Sara Bennani',
      session: 'Python - Jan 2025',
      heures: 30,
      tauxHoraire: 280,
      montant: 8400,
      date: '2025-01-31',
      statut: 'En attente'
    },
  ];

  // Filter paiements stagiaires
  const filteredPaiementsStagiaires = paiementsStagiaires.filter((paiement) => {
    const matchesSearch = 
      paiement.stagiaire.toLowerCase().includes(searchStagiaire.toLowerCase()) ||
      paiement.formation.toLowerCase().includes(searchStagiaire.toLowerCase());
    
    const matchesStatut = 
      filterStatut === 'all' || paiement.statut === filterStatut;

    return matchesSearch && matchesStatut;
  });

  // Filter paiements formateurs
  const filteredPaiementsFormateurs = paiementsFormateurs.filter((paiement) => {
    return paiement.formateur.toLowerCase().includes(searchFormateur.toLowerCase()) ||
           paiement.session.toLowerCase().includes(searchFormateur.toLowerCase());
  });

  // Function bach n générer w télécharger facture (simulé)
  const handleDownloadInvoice = (type: 'stagiaire' | 'formateur', id: number) => {
    // Hna ghadi nzid API call l Symfony bach n generer PDF
    // Pour le moment simulation fqt
    toast.success(`Facture ${type} #${id} téléchargée avec succès!`);
    
    // Simulation download dyal PDF
    // F l9dim ghadi nzid API call 7a9i9i
    console.log(`Downloading invoice for ${type} with id ${id}`);
  };

  // Function bach nretourner badge dyal statut m3a couleurs
  const getStatutBadge = (statut: string) => {
    switch(statut) {
      case 'Payé':
        return 'default';
      case 'En attente':
        return 'secondary';
      case 'Remboursé':
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Paiements</h1>
            <p className="text-muted-foreground mt-1">
              Gérez les paiements stagiaires et formateurs
            </p>
          </div>
        </div>

        {/* Stats cards - overview dyal paiements */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">15 500 DH</p>
                <p className="text-sm text-muted-foreground">Revenus stagiaires</p>
              </div>
            </div>
          </div>
          
          <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                <TrendingDown className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">20 400 DH</p>
                <p className="text-sm text-muted-foreground">Dépenses formateurs</p>
              </div>
            </div>
          </div>
          
          <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">4 500 DH</p>
                <p className="text-sm text-muted-foreground">En attente</p>
              </div>
            </div>
          </div>
          
          <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">11 000 DH</p>
                <p className="text-sm text-muted-foreground">Payés ce mois</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs pour stagiaires et formateurs */}
        <Tabs defaultValue="stagiaires" className="space-y-4">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="stagiaires">Paiements Stagiaires</TabsTrigger>
            <TabsTrigger value="formateurs">Paiements Formateurs</TabsTrigger>
          </TabsList>

          {/* Tab dyal paiements stagiaires */}
          <TabsContent value="stagiaires" className="space-y-4">
            {/* Search w Filter bar */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher stagiaire ou formation..."
                  value={searchStagiaire}
                  onChange={(e) => setSearchStagiaire(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={filterStatut} onValueChange={setFilterStatut}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="Payé">Payé</SelectItem>
                  <SelectItem value="En attente">En attente</SelectItem>
                  <SelectItem value="Remboursé">Remboursé</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Table dyal paiements */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Stagiaire
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Formation
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Montant
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Méthode
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredPaiementsStagiaires.map((paiement) => (
                      <tr key={paiement.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {paiement.stagiaire}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {paiement.formation}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">
                          {paiement.montant.toLocaleString()} DH
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {new Date(paiement.date).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {paiement.methode}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={getStatutBadge(paiement.statut)}>
                            {paiement.statut}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDownloadInvoice('stagiaire', paiement.id)}
                            className="hover:bg-primary/10"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Tab dyal paiements formateurs */}
          <TabsContent value="formateurs" className="space-y-4">
            {/* Search bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher formateur ou session..."
                value={searchFormateur}
                onChange={(e) => setSearchFormateur(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Table dyal paiements formateurs */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Formateur
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Session
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Heures
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Taux horaire
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Montant
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredPaiementsFormateurs.map((paiement) => (
                      <tr key={paiement.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {paiement.formateur}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {paiement.session}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {paiement.heures}h
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {paiement.tauxHoraire} DH/h
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">
                          {paiement.montant.toLocaleString()} DH
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {new Date(paiement.date).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={getStatutBadge(paiement.statut)}>
                            {paiement.statut}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDownloadInvoice('formateur', paiement.id)}
                            className="hover:bg-primary/10"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
