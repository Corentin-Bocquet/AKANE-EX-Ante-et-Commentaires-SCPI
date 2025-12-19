
export enum FeeCategory {
  A = "Frais uniques (droits d'entrée)",
  B = "Frais récurrents",
  C = "Frais relatifs aux transactions",
  D = "Frais de sortie anticipée",
  E = "Coûts marginaux / conditions de surperformance",
  F = "Total des coûts et frais"
}

export interface FeeItem {
  label: string;
  percentage: number;
}

export interface ProductFees {
  [key: string]: FeeItem[];
}

export interface ProductDefinition {
  id: string;
  name: string;
  type: 'SCPI' | 'PE';
  defaultComment: string;
  defaultFees: ProductFees;
}

export enum ValidationStatus {
  DRAFT = 'draft',
  EDITED = 'edited',
  VALIDATED = 'validated'
}

export interface UserProductSelection {
  id: string; // unique instance ID
  productId: string; // reference to ProductDefinition
  investedAmount: number;
  customComment: string;
  status: ValidationStatus;
  feeOverrides?: ProductFees;
}

export interface AppState {
  version: string;
  catalogue: ProductDefinition[];
  selections: UserProductSelection[];
}
