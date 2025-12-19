
# Spécification Fonctionnelle - Wealth Report Pro

## 1. Objectif
Générer des rapports financiers (DOCX/PDF) détaillant les investissements en SCPI et Private Equity, incluant une analyse fine des frais et des commentaires personnalisés, sans aucune dépendance serveur.

## 2. Parcours Utilisateur
1. **Initialisation** : L'application charge le catalogue de produits par défaut depuis un JSON statique.
2. **Sélection** : L'utilisateur ajoute des produits depuis le catalogue (bouton "Ajouter Produit").
3. **Configuration par produit** :
   - Saisie du montant investi.
   - Édition du commentaire type (Crayon -> Edition -> Validation).
   - Ajustement optionnel des grilles de frais (taux par défaut modifiables localement).
4. **Calculs Temps Réel** : Toute modification de montant ou de taux % recalcule instantanément les montants en Euros.
5. **Persistance** : L'état complet (selections + overrides) est sauvegardé dans le `localStorage`.
6. **Export** : 
   - PDF via `jsPDF` avec tableaux paginés.
   - Word via injection de placeholders dans un template pré-établi.

## 3. États des Données
- **Produit** : `draft` (initial), `edited` (commentaires/frais modifiés), `validated` (prêt pour export).
- **Global** : Persisté localement.

## 4. Règles de Gestion
- **Arrondis** : Montants € à 2 décimales, Taux % à 2 décimales.
- **Catégories de frais** : 
  - A : Entrée
  - B : Récurrents
  - C : Transactions
  - D : Sortie
  - E : Performance
  - F : Total (Calculé)
- **Calcul** : `Frais_Euro = Montant_Investi * (Taux_Pourcentage / 100)`.

## 5. Design
- Couleur Primaire : `#084040` (Utilisée pour les en-têtes, boutons principaux, et titres de sections).
- Mise en page premium : Épurée, typographie Inter, ombres légères.
