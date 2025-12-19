
import React from 'react';
import { ProductFees, FeeCategory } from '../types';
import { calculateFees, formatCurrency, formatPercent } from '../utils/calculations';

interface FeeTableProps {
  amount: number;
  fees: ProductFees;
  onUpdateFee?: (category: string, index: number, field: 'label' | 'percentage', value: any) => void;
  isEditable?: boolean;
}

const FeeTable: React.FC<FeeTableProps> = ({ amount, fees, onUpdateFee, isEditable = false }) => {
  const calculated = calculateFees(amount, fees);

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-white uppercase bg-primary">
          <tr>
            <th className="px-4 py-3">Catégorie / Frais</th>
            <th className="px-4 py-3 text-right">%</th>
            <th className="px-4 py-3 text-right">Montant (€)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {calculated.map((cat, catIdx) => (
            <React.Fragment key={cat.category}>
              <tr className="bg-slate-50 font-semibold text-primary">
                <td className="px-4 py-2">{cat.category}</td>
                <td className="px-4 py-2 text-right">{formatPercent(cat.totalPercentage)}</td>
                <td className="px-4 py-2 text-right">{formatCurrency(cat.totalAmount)}</td>
              </tr>
              {cat.lines.map((line, lineIdx) => (
                <tr key={`${cat.category}-${lineIdx}`} className="hover:bg-slate-50">
                  <td className="px-4 py-2 pl-8">
                    {isEditable ? (
                      <input 
                        type="text" 
                        value={line.label} 
                        onChange={(e) => onUpdateFee?.(cat.category, lineIdx, 'label', e.target.value)}
                        className="w-full bg-transparent focus:ring-1 focus:ring-primary rounded px-1"
                      />
                    ) : line.label}
                  </td>
                  <td className="px-4 py-2 text-right">
                    {isEditable ? (
                      <input 
                        type="number" 
                        step="0.01"
                        value={line.percentage} 
                        onChange={(e) => onUpdateFee?.(cat.category, lineIdx, 'percentage', parseFloat(e.target.value) || 0)}
                        className="w-16 bg-transparent text-right focus:ring-1 focus:ring-primary rounded px-1"
                      />
                    ) : formatPercent(line.percentage)}
                  </td>
                  <td className="px-4 py-2 text-right text-slate-500">
                    {formatCurrency(line.amount)}
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeeTable;
