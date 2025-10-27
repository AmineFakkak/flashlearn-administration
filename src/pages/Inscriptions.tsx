// Page dyal Inscriptions - gestion dyal inscriptions des stagiaires
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function Inscriptions() {
  const [selectedInscription, setSelectedInscription] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Sample data - ghadi yji mn API Symfony
  const inscriptions = [
    { 
      id: 1, 
      stagiaire: 'Youssef Tazi',
      email: 'youssef.tazi@gmail.com',
      telephone: '+212 6 12 34 56 78',
      formation: 'React Avancé',
      session: 'Session Février 2025',
      dateInscription: '2025-01-15',
      statut: 'Confirmée',
      paiement: 'Payé'
    },
    { 
      id: 2, 
      stagiaire: 'Fatima Zahra El Amrani',
      email: 'fatima.elamrani@gmail.com',
      telephone: '+212 6 98 76 54 32',
      formation: 'Python pour débutants',
      session: 'Session Février 2025',
      dateInscription: '2025-01-18',
      statut: 'En attente',
      paiement: 'En attente'
    },
    { 
      id: 3, 
      stagiaire: 'Omar Bensaid',
      email: 'omar.bensaid@gmail.com',
      telephone: '+212 6 11 22 33 44',
      formation: 'Anglais Business',
      session: 'Session Mars 2025',
      dateInscription: '2025-01-20',
      statut: 'Confirmée',
      paiement: 'Payé'
    },
    { 
      id: 4, 
      stagiaire: 'Salma Hamidi',
      email: 'salma.hamidi@gmail.com',
      telephone: '+212 6 55 66 77 88',
      formation: 'Marketing Digital',
      session: 'Session Mars 2025',
      dateInscription: '2025-01-22',
      statut: 'Annulée',
      paiement: 'Remboursé'
    },
  ];

  // Function bach n7ell Dialog dyal détails
  const handleViewDetails = (inscription) => {
    setSelectedInscription(inscription);
    setDetailsOpen(true);
  };

  // Function bach n confirmer inscription
  const handleConfirm = (id) => {
    // Hna ghadi nzid API call l Symfony
    toast.success('Inscription confirmée avec succès!');
  };

  // Function bach n refuser inscription
  const handleReject = (id) => {
    // Hna ghadi nzid API call l Symfony
    toast.error('Inscription refusée');
  };

  // Function bach nretourner badge dyal statut
  const getStatutBadge = (statut) => {
    const colors = {
      'Confirmée': 'bg-primary/10 text-primary',
      'En attente': 'bg-yellow-500/10 text-yellow-600',
      'Annulée': 'bg-destructive/10 text-destructive'
    };
    return colors[statut] || 'bg-muted text-muted-foreground';
  };

  // Function bach nretourner badge dyal paiement
  const getPaiementBadge = (paiement) => {
    const colors = {
      'Payé': 'bg-primary/10 text-primary',
      'En attente': 'bg-yellow-500/10 text-yellow-600',
      'Remboursé': 'bg-muted text-muted-foreground'
    };
    return colors[paiement] || 'bg-muted text-muted-foreground';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Inscriptions</h1>
            <p className="text-muted-foreground mt-1">
              Gérez les inscriptions des stagiaires
            </p>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2</p>
                <p className="text-sm text-muted-foreground">Confirmées</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">En attente</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Annulées</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">4</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </div>
        </div>

        {/* Table dyal inscriptions */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Stagiaire
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Formation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Session
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Date inscription
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Paiement
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {inscriptions.map((inscription) => (
                  <tr key={inscription.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-foreground">{inscription.stagiaire}</div>
                      <div className="text-xs text-muted-foreground">{inscription.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {inscription.formation}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {inscription.session}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {inscription.dateInscription}
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={getStatutBadge(inscription.statut)}>
                        {inscription.statut}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={getPaiementBadge(inscription.paiement)}>
                        {inscription.paiement}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleViewDetails(inscription)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {inscription.statut === 'En attente' && (
                          <>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleConfirm(inscription.id)}
                            >
                              <CheckCircle className="h-4 w-4 text-primary" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleReject(inscription.id)}
                            >
                              <XCircle className="h-4 w-4 text-destructive" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dialog dyal détails */}
        <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Détails de l'inscription</DialogTitle>
              <DialogDescription>
                Informations complètes sur l'inscription
              </DialogDescription>
            </DialogHeader>
            {selectedInscription && (
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Stagiaire</p>
                  <p className="text-sm text-foreground">{selectedInscription.stagiaire}</p>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="text-sm text-foreground">{selectedInscription.email}</p>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Téléphone</p>
                  <p className="text-sm text-foreground">{selectedInscription.telephone}</p>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Formation</p>
                  <p className="text-sm text-foreground">{selectedInscription.formation}</p>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Session</p>
                  <p className="text-sm text-foreground">{selectedInscription.session}</p>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Date d'inscription</p>
                  <p className="text-sm text-foreground">{selectedInscription.dateInscription}</p>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Statut</p>
                  <Badge className={getStatutBadge(selectedInscription.statut)}>
                    {selectedInscription.statut}
                  </Badge>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-medium text-muted-foreground">Paiement</p>
                  <Badge className={getPaiementBadge(selectedInscription.paiement)}>
                    {selectedInscription.paiement}
                  </Badge>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button onClick={() => setDetailsOpen(false)}>Fermer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
