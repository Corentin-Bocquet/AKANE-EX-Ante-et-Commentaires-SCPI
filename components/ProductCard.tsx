
import React, { useState } from 'react';
import { UserProductSelection, ProductDefinition, ValidationStatus } from '../types';
import FeeTable from './FeeTable';
import { Trash2, Edit2, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

interface ProductCardProps {
  selection: UserProductSelection;
  definition: ProductDefinition;
  onUpdate: (selection: UserProductSelection) => void;
  onRemove: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ selection, definition, onUpdate, onRemove }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditingComment, setIsEditingComment] = useState(false);

  const handleAmountChange = (val: number) => {
    onUpdate({ ...selection, investedAmount: val });
  };

  const handleCommentToggle = () => {
    if (isEditingComment) {
      onUpdate({ ...selection, status: ValidationStatus.VALIDATED });
    } else {
      onUpdate({ ...selection, status: ValidationStatus.EDITED });
    }
    setIsEditingComment(!isEditingComment);
  };

  const handleFeeUpdate = (category: string, index: number, field: 'label' | 'percentage', value: any) => {
    const currentFees = selection.feeOverrides || definition.defaultFees;
    const newCategoryFees = [...currentFees[category]];
    newCategoryFees[index] = { ...newCategoryFees[index], [field]: value };
    
    onUpdate({
      ...selection,
      feeOverrides: { ...currentFees, [category]: newCategoryFees }
    });
  };

  const statusColors = {
    [ValidationStatus.DRAFT]: 'bg-gray-100 text-gray-600',
    [ValidationStatus.EDITED]: 'bg-amber-100 text-amber-600',
    [ValidationStatus.VALIDATED]: 'bg-emerald-100 text-emerald-600'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6 transition-all hover:shadow-md">
      <div className="p-4 flex items-center justify-between bg-slate-50/50 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className={`w-3 h-3 rounded-full ${selection.status === ValidationStatus.VALIDATED ? 'bg-emerald-500' : 'bg-amber-400'}`} />
          <h3 className="font-bold text-lg text-primary">{definition.name}</h3>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wider ${statusColors[selection.status]}`}>
            {selection.status}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-2 text-slate-400 hover:text-primary transition-colors">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          <button onClick={onRemove} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-700">Montant total investi (€)</label>
              <input 
                type="number" 
                value={selection.investedAmount} 
                onChange={(e) => handleAmountChange(parseFloat(e.target.value) || 0)}
                className="w-full text-2xl font-bold text-primary p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">Commentaire</label>
                  <button 
                    onClick={handleCommentToggle}
                    className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    {isEditingComment ? <CheckCircle2 size={14} /> : <Edit2 size={14} />}
                    {isEditingComment ? 'Valider' : 'Modifier'}
                  </button>
                </div>
                {isEditingComment ? (
                  <textarea 
                    value={selection.customComment}
                    onChange={(e) => onUpdate({ ...selection, customComment: e.target.value, status: ValidationStatus.EDITED })}
                    className="w-full h-32 p-3 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  />
                ) : (
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-600 leading-relaxed italic">
                    "{selection.customComment}"
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-700">Grille de frais détaillée</label>
              <FeeTable 
                amount={selection.investedAmount} 
                fees={selection.feeOverrides || definition.defaultFees}
                isEditable={true}
                onUpdateFee={handleFeeUpdate}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
