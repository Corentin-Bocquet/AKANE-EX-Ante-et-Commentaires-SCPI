
import React, { useState, useEffect } from 'react';
import { AppState, UserProductSelection, ValidationStatus, ProductDefinition } from './types';
import { loadState, saveState, clearState } from './services/persistence';
import { exportToPDF, exportToDocxPlaceholder } from './services/exportService';
import ProductCard from './components/ProductCard';
import { PlusCircle, FileText, Download, RotateCcw, Settings, Briefcase, FileJson } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadState());
  const [isCatalogueOpen, setIsCatalogueOpen] = useState(false);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addProduct = (productId: string) => {
    const productDef = state.catalogue.find(p => p.id === productId);
    if (!productDef) return;

    const newSelection: UserProductSelection = {
      id: crypto.randomUUID(),
      productId: productDef.id,
      investedAmount: 10000,
      customComment: productDef.defaultComment,
      status: ValidationStatus.DRAFT
    };

    setState(prev => ({
      ...prev,
      selections: [...prev.selections, newSelection]
    }));
    setIsCatalogueOpen(false);
  };

  const updateSelection = (updated: UserProductSelection) => {
    setState(prev => ({
      ...prev,
      selections: prev.selections.map(s => s.id === updated.id ? updated : s)
    }));
  };

  const removeSelection = (id: string) => {
    setState(prev => ({
      ...prev,
      selections: prev.selections.filter(s => s.id !== id)
    }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wealth_report_config_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        setState(imported);
      } catch (err) {
        alert("Fichier JSON invalide");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Sticky */}
      <header className="sticky top-0 z-30 bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <Briefcase className="text-white" size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">AKANE PATRIMOINE</h1>
              <p className="text-[10px] text-white/60 uppercase tracking-widest font-medium">Frais EX-Ante et Commentaires</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => exportToPDF(state)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all"
            >
              <FileText size={18} />
              <span className="hidden sm:inline">Exporter PDF</span>
            </button>
            <button 
              onClick={() => exportToDocxPlaceholder(state)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Exporter Word</span>
            </button>
            <div className="w-px h-6 bg-white/20 mx-1" />
            <button 
              onClick={() => setIsCatalogueOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-bold shadow-sm transition-all"
            >
              <PlusCircle size={18} />
              <span>Ajouter Produit</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-8">
        {state.selections.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
              <PlusCircle size={48} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Aucun produit sélectionné</h2>
              <p className="text-slate-500 mt-2">Commencez par ajouter une SCPI ou un Private Equity pour générer votre rapport.</p>
            </div>
            <button 
              onClick={() => setIsCatalogueOpen(true)}
              className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:scale-105 transition-transform"
            >
              Parcourir le catalogue
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {state.selections.map(sel => {
              const def = state.catalogue.find(p => p.id === sel.productId);
              if (!def) return null;
              return (
                <ProductCard 
                  key={sel.id} 
                  selection={sel} 
                  definition={def} 
                  onUpdate={updateSelection}
                  onRemove={() => removeSelection(sel.id)}
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Footer Controls */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 uppercase font-bold tracking-tight">Configuration</span>
              <div className="flex items-center gap-3 mt-1">
                <button onClick={handleExportJson} className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  <FileJson size={16} /> Backup JSON
                </button>
                <label className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  <Download size={16} /> Importer
                  <input type="file" hidden accept=".json" onChange={handleImportJson} />
                </label>
              </div>
            </div>
            <div className="w-px h-10 bg-slate-100" />
            <button onClick={clearState} className="flex items-center gap-1.5 text-sm font-semibold text-red-500 hover:underline">
              <RotateCcw size={16} /> Réinitialiser l'application
            </button>
          </div>
          <p className="text-xs text-slate-400 font-medium">© AKANE Patrimoine</p>
        </div>
      </footer>

      {/* Catalogue Modal */}
      {isCatalogueOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary">Choisir un produit</h2>
              <button onClick={() => setIsCatalogueOpen(false)} className="text-slate-400 hover:text-slate-600">Fermer</button>
            </div>
            <div className="p-4 overflow-y-auto custom-scrollbar">
              <div className="space-y-2">
                {state.catalogue.map(product => (
                  <button 
                    key={product.id}
                    onClick={() => addProduct(product.id)}
                    className="w-full text-left p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 flex items-center justify-between group transition-all"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{product.name}</p>
                      <p className="text-xs text-slate-500 uppercase font-semibold">{product.type}</p>
                    </div>
                    <PlusCircle className="text-slate-200 group-hover:text-emerald-500 transition-colors" size={24} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
