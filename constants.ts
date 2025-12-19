
import { ProductDefinition, FeeCategory } from './types';

export const INITIAL_CATALOGUE: ProductDefinition[] = [
  { id: 'iroko', name: 'Iroko', type: 'SCPI', defaultComment: 'Excellent rendement cible.', defaultFees: createDefaultFees() },
  { id: 'iroko-zen', name: 'Iroko Zen', type: 'SCPI', defaultComment: 'Focus sur la labellisation ISR.', defaultFees: createDefaultFees() },
  { id: 'la-francaise', name: 'La Française des Parmes foncières', type: 'SCPI', defaultComment: 'Acteur historique du marché.', defaultFees: createDefaultFees() },
  { id: 'perialo-2', name: 'Perialo 2', type: 'SCPI', defaultComment: 'Stratégie de diversification européenne.', defaultFees: createDefaultFees() },
  { id: 'primofamily', name: 'PrimoFamily', type: 'SCPI', defaultComment: 'Focus immobilier résidentiel.', defaultFees: createDefaultFees() },
  { id: 'primopierre', name: 'PrimoPierre', type: 'SCPI', defaultComment: 'Immobilier de bureau prime.', defaultFees: createDefaultFees() },
  { id: 'primovie', name: 'PrimoVie', type: 'SCPI', defaultComment: 'Secteur de la santé et éducation.', defaultFees: createDefaultFees() },
  { id: 'novaxia-neo', name: 'Novaxia Neo', type: 'SCPI', defaultComment: 'Recyclage urbain innovant.', defaultFees: createDefaultFees() },
  { id: 'patrimocroissance', name: 'PatrimoCroissance', type: 'SCPI', defaultComment: 'Stratégie de plus-value long terme.', defaultFees: createDefaultFees() },
  { id: 'remake', name: 'Remake', type: 'SCPI', defaultComment: 'Nouveau venu avec frais d\'entrée à 0%.', defaultFees: createDefaultFees() },
  { id: 'sofidy-immorente', name: 'Sofidy Immorente', type: 'SCPI', defaultComment: 'Référence du commerce de centre-ville.', defaultFees: createDefaultFees() }
];

function createDefaultFees() {
  return {
    [FeeCategory.A]: [{ label: "Frais de souscription", percentage: 10.0 }],
    [FeeCategory.B]: [{ label: "Frais de gestion", percentage: 1.2 }],
    [FeeCategory.C]: [{ label: "Frais d'acquisition", percentage: 0.5 }],
    [FeeCategory.D]: [{ label: "Pénalité de sortie (avant 5 ans)", percentage: 3.0 }],
    [FeeCategory.E]: [{ label: "Commissions de surperformance", percentage: 0.0 }]
  };
}

export const APP_VERSION = "1.0.0";
export const STORAGE_KEY = "wealth_report_state";
export const PRIMARY_COLOR = "#084040";
