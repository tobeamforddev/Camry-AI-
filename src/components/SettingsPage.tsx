import React, { useState } from 'react';
import {
  Settings,
  Key,
  ShieldAlert,
  Users,
  CreditCard,
  Building2,
  Check,
  Eye,
  EyeOff,
  Save,
  Lock,
  Globe,
  Sliders,
  Sparkles,
  Bot,
  Terminal,
  ShieldCheck,
  UserPlus,
  Copy,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  HardDrive
} from 'lucide-react';

interface SettingsPageProps {
  userEmail: string;
  onBackToDashboard: () => void;
}

type TabType = 'general' | 'apikeys' | 'guardrails' | 'team' | 'billing';

export const SettingsPage: React.FC<SettingsPageProps> = ({
  userEmail,
  onBackToDashboard
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('general');
  const [isSaved, setIsSaved] = useState(false);

  // General Settings State
  const [workspaceName, setWorkspaceName] = useState('Enterprise AI Agent Studio');
  const [defaultModel, setDefaultModel] = useState('gpt-5');
  const [primaryFolder, setPrimaryFolder] = useState('my-projects');
  const [enableLogs, setEnableLogs] = useState(true);

  // API Keys State
  const [showOpenAIKey, setShowOpenAIKey] = useState(false);
  const [openAIKey, setOpenAIKey] = useState('sk-proj-78192a8b91c...82f9a');
  const [showClaudeKey, setShowClaudeKey] = useState(false);
  const [claudeKey, setClaudeKey] = useState('sk-ant-api03-718a291b...912a');
  const [showCamryKey, setShowCamryKey] = useState(false);
  const [camryKey, setCamryKey] = useState('AIzaSyA8291f0a182...9182f');
  const [googleDriveConnected, setGoogleDriveConnected] = useState(true);
  const [sharePointConnected, setSharePointConnected] = useState(true);

  // Guardrail State
  const [maxTokens, setMaxTokens] = useState('4096');
  const [temperature, setTemperature] = useState('0.2');
  const [humanReviewThreshold, setHumanReviewThreshold] = useState('0.85');
  const [rateLimitRpm, setRateLimitRpm] = useState('120');
  const [contentFilterStrict, setContentFilterStrict] = useState(true);

  // Team State
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Developer');
  const [teamMembers, setTeamMembers] = useState([
    { id: '1', name: 'Tobe Amford', email: userEmail, role: 'Owner', status: 'Active' },
    { id: '2', name: 'Sarah Connor', email: 'sarah.c@company.com', role: 'Admin', status: 'Active' },
    { id: '3', name: 'Alex Rivera', email: 'alex.r@company.com', role: 'Developer', status: 'Active' },
  ]);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setTeamMembers((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        role: inviteRole,
        status: 'Invited',
      },
    ]);
    setInviteEmail('');
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#FAFAFA] overflow-y-auto font-sans">
      {/* Top Banner Header */}
      <header className="bg-white border-b border-[#D6D3D1] px-8 py-6 shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 bg-[#0C0A09] text-white rounded-md shadow-xs">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[22px] leading-[28px] font-semibold text-[#0C0A09] tracking-[-0.01em] font-sans">
                  Workspace Settings
                </h1>
                <span className="bg-[#E7E5E4] text-[#292524] border border-[#D6D3D1] px-2.5 py-0.5 rounded-sm text-[10px] font-semibold font-sans">
                  Enterprise Plan
                </span>
              </div>
              <p className="text-xs text-[#57534E] font-sans mt-1">
                Configure your LLM model defaults, API credentials, agent execution guardrails, and team permissions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-[#B45309] hover:bg-[#92400E] text-white rounded-md text-[13px] leading-[16px] font-medium font-sans transition-all flex items-center gap-2 shadow-xs cursor-pointer"
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Settings Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-5xl mx-auto flex items-center gap-2 mt-6 pt-2 border-t border-[#E7E5E4] overflow-x-auto">
          {[
            { id: 'general', label: 'General & Workspace', icon: Building2 },
            { id: 'apikeys', label: 'API Keys & Models', icon: Key },
            { id: 'guardrails', label: 'Agent Guardrails', icon: ShieldAlert },
            { id: 'team', label: 'Team Members', icon: Users },
            { id: 'billing', label: 'Usage & Billing', icon: CreditCard },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold font-sans transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0C0A09] text-white shadow-2xs'
                    : 'text-[#57534E] hover:bg-[#F5F5F4] hover:text-[#0C0A09]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Body */}
      <main className="p-8 max-w-5xl mx-auto w-full space-y-6">
        {/* TAB 1: GENERAL SETTINGS */}
        {activeTab === 'general' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card">
              <h2 className="text-sm font-semibold text-[#0C0A09] font-sans mb-1 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#57534E]" />
                <span>Workspace Information</span>
              </h2>
              <p className="text-xs text-[#57534E] font-sans mb-5">
                Update your primary workspace identity and default agent project parameters.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans">
                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Workspace Name
                  </label>
                  <input
                    type="text"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Default LLM Engine
                  </label>
                  <select
                    value={defaultModel}
                    onChange={(e) => setDefaultModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E] cursor-pointer"
                  >
                    <option value="gpt-5">GPT-5 (OpenAI - High Reasoning)</option>
                    <option value="claude-3-5">Claude 3.5 Sonnet (Anthropic - Code & Analysis)</option>
                    <option value="camry-3-5">Camry AI 3.5 (Core LLM & RAG)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Primary Default Folder
                  </label>
                  <select
                    value={primaryFolder}
                    onChange={(e) => setPrimaryFolder(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E] cursor-pointer"
                  >
                    <option value="my-projects">My Projects</option>
                    <option value="underwriting-workflows">Underwriting Workflows</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Timezone & Execution Region
                  </label>
                  <div className="px-3.5 py-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs text-[#57534E] flex items-center justify-between">
                    <span>UTC -07:00 (Europe-west2 Cloud Run)</span>
                    <Globe className="w-4 h-4 text-[#78716C]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Logging & Analytics Toggle */}
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#0C0A09] font-sans mb-0.5">
                  Detailed Agent Telemetry & Audit Logs
                </h3>
                <p className="text-xs text-[#57534E] font-sans">
                  Capture step-by-step LLM inputs, tool outputs, and document citations for auditing.
                </p>
              </div>

              <button
                onClick={() => setEnableLogs(!enableLogs)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                  enableLogs ? 'bg-[#0C0A09]' : 'bg-[#D6D3D1]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform transform absolute top-0.5 ${
                    enableLogs ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: API KEYS & MODELS */}
        {activeTab === 'apikeys' && (
          <div className="space-y-6 animate-in fade-in duration-150 font-sans">
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card">
              <h2 className="text-sm font-semibold text-[#0C0A09] font-sans mb-1 flex items-center gap-2">
                <Key className="w-4 h-4 text-[#57534E]" />
                <span>LLM Provider API Keys</span>
              </h2>
              <p className="text-xs text-[#57534E] mb-5">
                Manage your server-side encrypted credentials used by canvas agent nodes.
              </p>

              <div className="space-y-4">
                {/* OpenAI Key */}
                <div className="p-4 border border-[#D6D3D1] rounded-md bg-[#F5F5F4] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0C0A09] font-sans flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#57534E]" />
                      OpenAI API Key (GPT-5 / GPT-4o)
                    </span>
                    <span className="text-[10px] font-semibold text-[#292524] bg-white border border-[#D6D3D1] px-2 py-0.5 rounded-sm">
                      Active
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showOpenAIKey ? 'text' : 'password'}
                      value={openAIKey}
                      onChange={(e) => setOpenAIKey(e.target.value)}
                      className="w-full pl-3 pr-10 py-2 bg-white border border-[#D6D3D1] rounded-md text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOpenAIKey(!showOpenAIKey)}
                      className="absolute right-2.5 top-2 text-[#78716C] hover:text-[#0C0A09]"
                    >
                      {showOpenAIKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Anthropic Key */}
                <div className="p-4 border border-[#D6D3D1] rounded-md bg-[#F5F5F4] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0C0A09] font-sans flex items-center gap-2">
                      <Bot className="w-3.5 h-3.5 text-[#57534E]" />
                      Anthropic API Key (Claude 3.5 Sonnet)
                    </span>
                    <span className="text-[10px] font-semibold text-[#292524] bg-white border border-[#D6D3D1] px-2 py-0.5 rounded-sm">
                      Active
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showClaudeKey ? 'text' : 'password'}
                      value={claudeKey}
                      onChange={(e) => setClaudeKey(e.target.value)}
                      className="w-full pl-3 pr-10 py-2 bg-white border border-[#D6D3D1] rounded-md text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowClaudeKey(!showClaudeKey)}
                      className="absolute right-2.5 top-2 text-[#78716C] hover:text-[#0C0A09]"
                    >
                      {showClaudeKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Camry Key */}
                <div className="p-4 border border-[#D6D3D1] rounded-md bg-[#F5F5F4] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0C0A09] font-sans flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#57534E]" />
                      CAMRY AI API Key (CAMRY 3.5 Core)
                    </span>
                    <span className="text-[10px] font-semibold text-[#292524] bg-white border border-[#D6D3D1] px-2 py-0.5 rounded-sm">
                      Active
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showCamryKey ? 'text' : 'password'}
                      value={camryKey}
                      onChange={(e) => setCamryKey(e.target.value)}
                      className="w-full pl-3 pr-10 py-2 bg-white border border-[#D6D3D1] rounded-md text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCamryKey(!showCamryKey)}
                      className="absolute right-2.5 top-2 text-[#78716C] hover:text-[#0C0A09]"
                    >
                      {showCamryKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Storage & Integration Auth */}
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card">
              <h3 className="text-sm font-semibold text-[#0C0A09] font-sans mb-3">
                Workspace Integrations
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 border border-[#D6D3D1] rounded-md flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-sm bg-[#E7E5E4] text-[#0C0A09] flex items-center justify-center font-bold text-xs">
                      G
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900 font-sans">Google Drive & Gmail</div>
                      <div className="text-[10px] text-[#78716C] font-mono">OAuth Connected ({userEmail})</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-[#292524] bg-[#E7E5E4] border border-[#D6D3D1] px-2 py-0.5 rounded-sm">
                    Connected
                  </span>
                </div>

                <div className="p-3.5 border border-[#D6D3D1] rounded-md flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-sm bg-[#E7E5E4] text-[#0C0A09] flex items-center justify-center font-bold text-xs">
                      S
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900 font-sans">Microsoft SharePoint</div>
                      <div className="text-[10px] text-[#78716C] font-mono">Tenant Sync Active</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-[#292524] bg-[#E7E5E4] border border-[#D6D3D1] px-2 py-0.5 rounded-sm">
                    Connected
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AGENT GUARDRAILS */}
        {activeTab === 'guardrails' && (
          <div className="space-y-6 animate-in fade-in duration-150 font-sans">
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card">
              <h2 className="text-sm font-semibold text-[#0C0A09] font-sans mb-1 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#57534E]" />
                <span>Autonomous Execution Guardrails</span>
              </h2>
              <p className="text-xs text-[#57534E] mb-5">
                Set rate limits, max output tokens, and human review thresholds to enforce safety and prevent cost overruns.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Max Token Generation (per run)
                  </label>
                  <input
                    type="number"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                  />
                  <span className="text-[10px] text-[#78716C] mt-1 block font-mono">Default limit: 4096 tokens</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Default LLM Temperature
                  </label>
                  <input
                    type="text"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                  />
                  <span className="text-[10px] text-[#78716C] mt-1 block font-mono">0.0 (Deterministic) to 1.0 (Creative)</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Rate Limit (Requests / Min)
                  </label>
                  <input
                    type="number"
                    value={rateLimitRpm}
                    onChange={(e) => setRateLimitRpm(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292524] font-sans mb-1.5">
                    Human-in-the-Loop Confidence Threshold
                  </label>
                  <input
                    type="text"
                    value={humanReviewThreshold}
                    onChange={(e) => setHumanReviewThreshold(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6D3D1] rounded-md text-xs text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                  />
                  <span className="text-[10px] text-[#78716C] mt-1 block font-mono">Triggers manual approval if confidence &lt; 0.85</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#0C0A09] font-sans mb-0.5">
                  Strict Content Safety Filter
                </h3>
                <p className="text-xs text-[#57534E] font-sans">
                  Automatically redact sensitive PII and block harmful inputs before sending prompts to LLM providers.
                </p>
              </div>

              <button
                onClick={() => setContentFilterStrict(!contentFilterStrict)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                  contentFilterStrict ? 'bg-[#0C0A09]' : 'bg-[#D6D3D1]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform transform absolute top-0.5 ${
                    contentFilterStrict ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: TEAM MEMBERS */}
        {activeTab === 'team' && (
          <div className="space-y-6 animate-in fade-in duration-150 font-sans">
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card">
              <h2 className="text-sm font-semibold text-[#0C0A09] font-sans mb-1 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#57534E]" />
                <span>Team Members & Role Access</span>
              </h2>
              <p className="text-xs text-[#57534E] mb-5">
                Invite team members to collaborate on agent workflows and share canvas projects.
              </p>

              {/* Invite Form */}
              <form onSubmit={handleInvite} className="flex gap-3 mb-6">
                <input
                  type="email"
                  placeholder="colleague@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2 bg-white border border-[#D6D3D1] rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-[#A8A29E] text-[#0C0A09]"
                />
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="px-3 py-2 bg-white border border-[#D6D3D1] rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-[#A8A29E] cursor-pointer text-[#0C0A09]"
                >
                  <option value="Admin">Admin</option>
                  <option value="Developer">Developer</option>
                  <option value="Viewer">Viewer</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0C0A09] hover:bg-[#1C1917] text-white rounded-md text-xs font-semibold font-sans transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Invite</span>
                </button>
              </form>

              {/* Members Table */}
              <div className="border border-[#D6D3D1] rounded-md overflow-hidden">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-[#F5F5F4] border-b border-[#D6D3D1] font-sans font-semibold text-[#57534E]">
                    <tr>
                      <th className="px-4 py-3">User</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5E4]">
                    {teamMembers.map((m) => (
                      <tr key={m.id} className="hover:bg-[#F5F5F4]/60">
                        <td className="px-4 py-3 font-medium text-[#0C0A09]">
                          {m.name}{' '}
                          <span className="text-[#78716C] font-normal font-mono">({m.email})</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded-sm bg-[#E7E5E4] text-[#292524] text-[11px] font-semibold border border-[#D6D3D1]">
                            {m.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border border-[#D6D3D1] text-[10px] leading-[14px] font-semibold text-[#292524] bg-white">
                            {m.status === 'Active' ? (
                              <>
                                <span className="w-1.5 h-1.5 rounded-full bg-[#0C0A09] shrink-0" />
                                <span className="capitalize text-[#292524]">Active</span>
                              </>
                            ) : (
                              <>
                                <span className="w-1.5 h-1.5 rounded-full border border-dashed border-[#A8A29E] shrink-0" />
                                <span className="capitalize text-[#78716C]">Invited</span>
                              </>
                            )}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: USAGE & BILLING */}
        {activeTab === 'billing' && (
          <div className="space-y-6 animate-in fade-in duration-150 font-sans">
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-sm font-semibold text-[#0C0A09] font-sans flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#57534E]" />
                    <span>Current Subscription: Enterprise Plan</span>
                  </h2>
                  <p className="text-xs text-[#57534E] mt-1">
                    Your plan includes unlimited agent nodes, priority Cloud Run execution, and dedicated RAG vector storage.
                  </p>
                </div>
                <span className="px-3 py-1 bg-[#E7E5E4] text-[#0C0A09] border border-[#D6D3D1] text-xs font-semibold font-mono rounded-sm">
                  $299 / month
                </span>
              </div>

              {/* Usage Progress */}
              <div className="space-y-4 pt-4 border-t border-[#E7E5E4]">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0C0A09] font-sans mb-1">
                    <span>LLM Token Usage</span>
                    <span className="font-mono text-xs">1,420,000 / 5,000,000 tokens (28%)</span>
                  </div>
                  <div className="w-full bg-[#E7E5E4] h-2 rounded-sm overflow-hidden">
                    <div className="bg-[#0C0A09] h-full w-[28%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0C0A09] font-sans mb-1">
                    <span>Cloud Run Compute Minutes</span>
                    <span className="font-mono text-xs">420 / 2,000 mins (21%)</span>
                  </div>
                  <div className="w-full bg-[#E7E5E4] h-2 rounded-sm overflow-hidden">
                    <div className="bg-[#0C0A09] h-full w-[21%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
