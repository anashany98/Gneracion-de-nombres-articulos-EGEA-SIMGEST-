import React from 'react';
import { SkuItem } from '../types';
import { Copy, Download, CheckCircle, AlertCircle } from 'lucide-react';

interface ResultsTableProps {
  items: SkuItem[];
  rawCsv: string;
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ items, rawCsv }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawCsv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([rawCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `sku_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (items.length === 0) return null;

  return (
    <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            <CheckCircle className="w-6 h-6 mr-2 text-green-500" />
            Códigos Generados
          </h2>
          <p className="text-slate-500 text-sm mt-1">Se procesaron {items.length} artículos correctamente.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2 text-green-600" /> Copiado
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" /> Copiar CSV
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-slate-800 rounded-lg hover:bg-slate-900 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 mr-2" />
            Descargar CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Código SKU</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Descripción</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Familia</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Longitud</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item, index) => (
                <tr 
                  key={`${item.code}-${index}`} 
                  className="hover:bg-indigo-50/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-bold font-mono bg-indigo-50 text-indigo-700 border border-indigo-100 group-hover:border-indigo-200">
                      {item.code}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                    {item.description}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                      {item.family}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <span className={`text-xs font-mono font-bold ${item.code.length > 10 ? 'text-red-500' : 'text-green-600'}`}>
                        {item.code.length}/10
                     </span>
                     {item.code.length > 10 && <AlertCircle className="w-4 h-4 text-red-500 inline ml-1"/>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {items.length > 0 && (
           <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-400 text-center">
             Generado por AutoSKU Architect &bull; Potenciado por Gemini
           </div>
        )}
      </div>
    </div>
  );
};