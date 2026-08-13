import React, { useState } from 'react';
import { Settings2, Key, Globe, Shield, Lock, Eye, EyeOff, Plus, Trash2, Copy, Check, Sliders, Zap, Webhook } from 'lucide-react';

export const ManagerView: React.FC = () => {
  const [secrets, setSecrets] = useState([
    { id: '1', key: 'OPENAI_API_KEY', value: 'sk-proj-7839...x91a', visible: false },
    { id: '2', key: 'ANTHROPIC_API_KEY', value: 'sk-ant-api03...88bb', visible: false },
    { id: '3', key: 'PINECONE_API_KEY', value: 'pcsk_3910...aa99', visible: false },
    { id: '4', key: 'DATABASE_URL', value: 'postgresql://admin:...@db.aistudio.build:5432/main', visible: false },
  ]);

  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyValue, setNewKeyValue] = useState('');
  const [isAddingSecret, setIsAddingSecret] = useState(false);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedEndpoint, setCopiedEndpoint] = useState(false);

  const [rpm, setRpm] = useState(120);
  const [workers, setWorkers] = useState(8);
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const toggleSecretVisibility = (id: string) => {
    setSecrets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s))
    );
  };

  const handleAddSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim() || !newKeyValue.trim()) return;

    const newSecret = {
      id: `sec-${Date.now()}`,
      key: newKeyName.trim().toUpperCase().replace(/\s+/g, '_'),
      value: newKeyValue.trim(),
      visible: false,
    };

    setSecrets([...secrets, newSecret]);
    setNewKeyName('');
    setNewKeyValue('');
    setIsAddingSecret(false);
    triggerToast('Secret added securely!');
  };

  const handleDeleteSecret = (id: string, key: string) => {
    setSecrets(secrets.filter((s) => s.id !== id));
    triggerToast(`Removed ${key}`);
  };

  const handleCopyEndpoint = () => {
    navigator.clipboard.writeText('https://api.aistudio.build/v1/workflows/loan-underwriting/execute');
    setCopiedEndpoint(true);
    triggerToast('Webhook endpoint copied to clipboard!');
    setTimeout(() => setCopiedEndpoint(false), 2000);
  };

  return (
    <div className="flex-1 bg-gray-50/50 p-6 overflow-y-auto font-inter relative">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold font-poppins text-gray-900 flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-indigo-600" />
              <span>Workflow Deployment & Infrastructure Manager</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage production environment keys, secrets vault, rate limits & webhook endpoints
            </p>
          </div>

          <button
            onClick={() => triggerToast('Infrastructure configuration saved!')}
            className="px-4 py-2 bg-black hover:bg-gray-800 text-white text-xs font-semibold font-poppins rounded-xl transition-all shadow-2xs cursor-pointer"
          >
            Save Infrastructure Config
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: API Keys & Secrets Vault */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold font-poppins text-gray-900 flex items-center gap-2">
                  <Key className="w-4 h-4 text-emerald-600" />
                  <span>Environment Variables & Secrets Vault</span>
                </h3>
                <p className="text-xs text-gray-400">Encrypted environment variables injected into LLM nodes</p>
              </div>

              <button
                onClick={() => setIsAddingSecret(!isAddingSecret)}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-200"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Key</span>
              </button>
            </div>

            {/* Add Secret Inline Form */}
            {isAddingSecret && (
              <form onSubmit={handleAddSecret} className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl space-y-3 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="KEY_NAME (e.g. STRIPE_KEY)"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-black"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Secret value..."
                    value={newKeyValue}
                    onChange={(e) => setNewKeyValue(e.target.value)}
                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingSecret(false)}
                    className="px-3 py-1 text-xs text-gray-500 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-black text-white text-xs font-semibold rounded-lg hover:bg-gray-800"
                  >
                    Save Secret
                  </button>
                </div>
              </form>
            )}

            {/* Secrets List */}
            <div className="divide-y divide-gray-100 border border-gray-200/80 rounded-xl overflow-hidden">
              {secrets.map((s) => (
                <div key={s.id} className="p-3 flex items-center justify-between hover:bg-gray-50/80 transition-colors">
                  <div className="min-w-0 pr-2">
                    <span className="font-mono text-xs font-bold text-gray-900 block">{s.key}</span>
                    <span className="font-mono text-[11px] text-gray-400 truncate block">
                      {s.visible ? s.value : '••••••••••••••••••••••••'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => toggleSecretVisibility(s.id)}
                      className="p-1.5 text-gray-400 hover:text-gray-700 rounded-md transition-colors"
                      title={s.visible ? 'Hide secret' : 'Reveal secret'}
                    >
                      {s.visible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleDeleteSecret(s.id, s.key)}
                      className="p-1.5 text-gray-400 hover:text-rose-600 rounded-md transition-colors"
                      title="Delete secret"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Webhook Ingress & Rate Limiting Controls */}
          <div className="space-y-6">
            {/* Webhook Endpoint Ingress */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold font-poppins text-gray-900 flex items-center gap-2">
                  <Webhook className="w-4 h-4 text-purple-600" />
                  <span>Production Webhook Ingress Endpoint</span>
                </h3>
                <p className="text-xs text-gray-400">Trigger this workflow asynchronously via REST POST request</p>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200/90 text-gray-900 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-[11px] text-gray-500 font-mono">
                  <span>POST /v1/workflows/loan-underwriting/execute</span>
                  <button
                    onClick={handleCopyEndpoint}
                    className="p-1 text-gray-600 hover:text-black transition-colors cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                  >
                    {copiedEndpoint ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedEndpoint ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="font-mono text-xs text-emerald-700 font-semibold truncate">
                  https://api.aistudio.build/v1/workflows/loan-underwriting/execute
                </div>
              </div>
            </div>

            {/* Rate Limiting & Concurrency Scaling */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold font-poppins text-gray-900 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-600" />
                  <span>Rate Limiting & Worker Concurrency</span>
                </h3>
                <p className="text-xs text-gray-400">Configure burst capacity and execution queue throttling</p>
              </div>

              <div className="space-y-4 pt-1">
                {/* RPM Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-gray-700">Max Requests Per Minute (RPM)</span>
                    <span className="font-bold text-gray-900 font-mono">{rpm} RPM</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="600"
                    step="10"
                    value={rpm}
                    onChange={(e) => setRpm(Number(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>

                {/* Workers Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-gray-700">Concurrent Execution Workers</span>
                    <span className="font-bold text-gray-900 font-mono">{workers} Workers</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="32"
                    value={workers}
                    onChange={(e) => setWorkers(Number(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 rounded-xl text-xs font-semibold font-poppins shadow-2xl animate-in fade-in duration-150 z-50">
          {toast}
        </div>
      )}
    </div>
  );
};
