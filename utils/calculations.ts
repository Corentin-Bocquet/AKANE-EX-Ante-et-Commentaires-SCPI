
import { FeeCategory, ProductFees } from '../types';

export interface CalculatedFeeLine {
  label: string;
  percentage: number;
  amount: number;
}

export interface CalculatedCategory {
  category: string;
  lines: CalculatedFeeLine[];
  totalPercentage: number;
  totalAmount: number;
}

export const calculateFees = (amount: number, fees: ProductFees): CalculatedCategory[] => {
  const categories = Object.keys(fees).sort() as FeeCategory[];
  
  const results = categories.map(cat => {
    const lines = fees[cat].map(item => ({
      label: item.label,
      percentage: item.percentage,
      amount: Number((amount * (item.percentage / 100)).toFixed(2))
    }));

    const totalPercentage = lines.reduce((acc, curr) => acc + curr.percentage, 0);
    const totalAmount = lines.reduce((acc, curr) => acc + curr.amount, 0);

    return {
      category: cat,
      lines,
      totalPercentage: Number(totalPercentage.toFixed(2)),
      totalAmount: Number(totalAmount.toFixed(2))
    };
  });

  // Calculate Global Total (Category F)
  const globalPercentage = results.reduce((acc, curr) => acc + curr.totalPercentage, 0);
  const globalAmount = results.reduce((acc, curr) => acc + curr.totalAmount, 0);

  results.push({
    category: FeeCategory.F,
    lines: [],
    totalPercentage: Number(globalPercentage.toFixed(2)),
    totalAmount: Number(globalAmount.toFixed(2))
  });

  return results;
};

export const formatCurrency = (val: number) => {
  const formatter = new Intl.NumberFormat('fr-FR', { 
    style: 'currency', 
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  // Replace non-breaking spaces (\u00a0 and \u202f) with standard spaces to prevent 'slash' artifacts in PDFs
  return formatter.format(val).replace(/[\u00A0\u202F]/g, ' ');
};

export const formatPercent = (val: number) => {
  return val.toFixed(2) + '%';
};
