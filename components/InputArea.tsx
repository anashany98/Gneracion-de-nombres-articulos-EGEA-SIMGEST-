import React, { useState } from 'react';
import { ArrowRight, Sparkles, Loader2, Filter } from 'lucide-react';
import { FAMILY_DEFINITIONS } from '../services/skuLogic';

interface InputAreaProps {
  onGenerate: (text: string, family: string | null) => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onGenerate, isLoading }) => {
  const [text, setText] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<string>('');

  const handleGenerate = () => {
    if (text.trim()) {
      onGenerate(text, selectedFamily || null);
    }
  };

  const placeholderText = `Pega tu lista de artículos aquí (uno por línea). Ejemplo:

Cinta velcro adhesiva 25mm blanca
Riel de aluminio técnico para cortina
Visillo lino blanco 280cm con plomo
Soporte techo doble extensible
Relleno cojín 50x50 fibra hueca`;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="p-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 opacity-80" />
      <div className="p-6 md:p-8">
        
        {/* Family Selector */}
        <div className="mb-6">
          <label htmlFor="family-select" className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
            <Filter className="w-4 h-4 mr-2 text-indigo-500" />
            Familia (Opcional)
          </label>
          <div className="relative">
            <select
              id="family-select"
              value={selectedFamily}
              onChange={(e) => setSelectedFamily(e.target.value)}
              disabled={isLoading}
              className="w-full md:w-1/2 p-2.5 pl-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none cursor-pointer transition-shadow"
            >
              <option value="">Auto (Detección Inteligente)</option>
              <optgroup label="Familias Disponibles">
                {FAMILY_DEFINITIONS.map((fam) => (
                  <option key={fam.code} value={fam.code}>
                    {fam.code} - {fam.name}
                  </option>
                ))}
              </optgroup>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500 md:right-1/2">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {selectedFamily 
              ? `Forzarás todos los SKUs a la familia ${selectedFamily}.`
              : "La IA determinará la mejor familia basada en la descripción."}
          </p>
        </div>

        <label htmlFor="inventory-input" className="block text-sm font-semibold text-slate-700 mb-2">
          Descripciones de Inventario
        </label>
        <textarea
          id="inventory-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholderText}
          className="w-full h-64 p-4 rounded-xl border-slate-200 bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none font-mono text-sm leading-relaxed outline-none border hover:border-slate-300"
        />
        
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !text.trim()}
            className={`
              group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200
              bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Procesando...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generar SKUs
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};