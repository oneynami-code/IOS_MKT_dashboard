import React, { useState, useEffect } from 'react';
import { X, Save, AlertTriangle, FileSpreadsheet, Globe } from 'lucide-react';
import { extractSheetId } from '../services/api';

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSheetId: string;
  onSave: (id: string) => void;
}

export const ConfigModal: React.FC<ConfigModalProps> = ({ isOpen, onClose, currentSheetId, onSave }) => {
  const [inputUrl, setInputUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
        setInputUrl(currentSheetId ? `https://docs.google.com/spreadsheets/d/${currentSheetId}/edit` : '');
        setError(null);
    }
  }, [isOpen, currentSheetId]);

  if (!isOpen) return null;

  const handleSave = () => {
    const id = extractSheetId(inputUrl);
    
    if (id === 'PUBLISHED_LINK_ERROR') {
        setError("You used a public link (/pubhtml). Please use the standard browser link from where you edit the sheet.");
        return;
    }

    if (!id) {
        setError("Could not find Sheet ID. Please check the link.");
        return;
    }

    onSave(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-fadeIn flex flex-col max-h-[90vh]">
        <div className="bg-gray-900 px-6 py-4 flex justify-between items-center shrink-0">
            <h3 className="text-white font-bold text-lg">Connect Google Sheets</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
            </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
            {/* Input Section */}
            <div className="mb-6">
                <label className="block text-sm font-bold text-gray-800 mb-2">Step 3. Paste Sheet Link</label>
                <div className="flex gap-2">
                    <input 
                        type="text" 
                        placeholder="https://docs.google.com/spreadsheets/d/..." 
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none text-sm"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                    />
                </div>
                <p className="text-xs text-gray-400 mt-2">Use the link from your browser address bar (in edit mode)</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex gap-3 items-start text-red-700 text-sm">
                    <AlertTriangle size={20} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Instructions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 mb-3 text-gray-800 font-bold">
                        <div className="bg-white border border-gray-200 p-1.5 rounded-lg"><FileSpreadsheet size={18} /></div>
                        Step 1. Column Structure
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                        <strong>Budget Tab</strong> columns (keep headers exact):
                    </p>
                    <div className="text-xs font-mono bg-white p-2 rounded border border-gray-200 text-gray-600 mb-2 overflow-x-auto whitespace-nowrap">
                        Month, Channel, BudgetPlan, BudgetFact, TechLeadsPlan, TechLeadsFact, QLeadsPlan, QLeadsFact, Currency
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                        <strong>Funnel Tab</strong> columns:
                    </p>
                    <div className="text-xs font-mono bg-white p-2 rounded border border-gray-200 text-gray-600 mb-2">
                        Month, Metric, Value
                    </div>
                    <p className="text-[10px] text-gray-400">Month format: YYYY-MM (e.g., 2023-10)</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 mb-3 text-gray-800 font-bold">
                        <div className="bg-white border border-gray-200 p-1.5 rounded-lg"><Globe size={18} /></div>
                        Step 2. Publish
                    </div>
                    <ol className="list-decimal pl-4 space-y-2 text-sm text-gray-600">
                        <li>Click <b>File</b> → <b>Share</b> → <b>Publish to web</b>.</li>
                        <li>In the dialog select:
                            <div className="mt-1 ml-1 text-xs bg-white p-2 rounded border border-gray-200 text-gray-700">
                                <span className="font-semibold">Entire Document</span> and <span className="font-semibold">Web page</span>
                            </div>
                        </li>
                        <li>Click the green <b>Publish</b> button.</li>
                        <li>Close the dialog.</li>
                    </ol>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                    onClick={onClose}
                    className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                >
                    Cancel
                </button>
                <button 
                    onClick={handleSave}
                    className="px-5 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg transform active:scale-95 transition-all"
                >
                    <Save size={18} />
                    Save & Load
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
