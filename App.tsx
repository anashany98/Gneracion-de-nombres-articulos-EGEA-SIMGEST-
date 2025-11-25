import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { InputArea } from './components/InputArea';
import { ResultsTable } from './components/ResultsTable';
import { generateSkus } from './services/geminiService';
import { GenerationState } from './types';
import { AlertTriangle, X } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    items: [],
    rawCsv: ''
  });

  const handleGenerate = async (inputText: string, family: string | null) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const result = await generateSkus(inputText, family);
      setState({
        isLoading: false,
        error: null,
        items: result.items,
        rawCsv: result.rawCsv
      });
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Ocurrió un error inesperado."
      }));
    }
  };

  const dismissError = () => {
      setState(prev => ({ ...prev, error: null }));
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Decoration */}
      <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Hero />
        
        <div className="max-w-3xl mx-auto">
            {state.error && (
            <div className="mb-6 rounded-lg bg-red-50 p-4 border border-red-200 flex items-start animate-in fade-in slide-in-from-top-2">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div className="flex-1 text-sm text-red-700">
                    <h3 className="font-bold">Error de Procesamiento</h3>
                    <p className="mt-1">{state.error}</p>
                </div>
                <button onClick={dismissError} className="text-red-400 hover:text-red-600 transition-colors">
                    <X className="h-5 w-5" />
                </button>
            </div>
            )}
            
            <InputArea 
                onGenerate={handleGenerate} 
                isLoading={state.isLoading} 
            />
        </div>

        <ResultsTable items={state.items} rawCsv={state.rawCsv} />
      </main>
    </div>
  );
};

export default App;