import React from 'react';
import { Database, Box, FileText } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <header className="mb-10 text-center">
      <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-4 text-indigo-700 shadow-sm">
        <Database className="w-8 h-8 mr-2" />
        <span className="font-bold text-xl tracking-tight">AutoSKU Architect</span>
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Codificación Inteligente de Inventario
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
        Transforma listas descriptivas de artículos en SKUs estandarizados de <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-1 rounded">10 CARACTERES</span> utilizando nuestro algoritmo de compresión inteligente.
      </p>
      
      <div className="flex justify-center gap-6 mt-6 text-sm font-medium text-slate-500">
        <div className="flex items-center">
          <Box className="w-4 h-4 mr-1.5 text-indigo-500" />
          <span>Mapeo de Familias</span>
        </div>
        <div className="flex items-center">
          <FileText className="w-4 h-4 mr-1.5 text-indigo-500" />
          <span>Compresión de Consonantes</span>
        </div>
      </div>
    </header>
  );
};