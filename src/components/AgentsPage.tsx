import React, { useState } from 'react';
import {
  Bot,
  Sparkles,
  Search,
  Play,
  ArrowRight,
  Database,
  Wrench,
  Activity,
  CheckCircle2,
  Clock,
  Zap,
  Send,
  X,
  Plus
} from 'lucide-react';
import { BotAgentGlyph } from './AnimatedGlyphs';

interface AgentsPageProps {
  onOpenCanvas: (title: string) => void;
  onCreateAgent: () => void;
}

interface AgentItem {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'testing' | 'idle';
  model: string;
  description: string;
  tools: string[];
  knowledgeBases: string[];
  runs: number;
  avgTime: string;
  successRate: string;
}

const INITIAL_AGENTS: AgentItem[] = [
  {
    id: 'agent-1',
    name: 'Loan Underwriting Agent',
    type: 'Underwriter / Form',
    status: 'active',
    model: 'GPT-5',
    description: 'Extracts applicant financial metrics, validates risk guidelines against PDFs, and drafts decision summaries.',
    tools: ['Send Email', 'Web Search'],
    knowledgeBases: ['SharePoint Docs', '2026_Underwriting_Guidelines.pdf'],
    runs: 1420,
    avgTime: '1.10s',
    successRate: '100%',
  },
  {
    id: 'agent-2',
    name: 'Customer Support RAG Assistant',
    type: 'Chat Assistant',
    status: 'active',
    model: 'GPT-5',
    description: 'Retrieves product knowledge from Google Drive and SharePoint to answer customer inquiries in real time.',
    tools: ['Gmail Auto-Responder', 'Google Drive'],
    knowledgeBases: ['HelpDesk_FAQs.pdf', 'Product_Specs_v3'],
    runs: 820,
    avgTime: '0.85s',
    successRate: '99.8%',
  },
  {
    id: 'agent-3',
    name: 'Sales Notes Processing Agent',
    type: 'Form / Automation',
    status: 'active',
    model: 'Claude 3.5 Sonnet',
    description: 'Parses unstructured sales call transcripts, extracts next steps, and syncs updates to CRM.',
    tools: ['Notion', 'Google Drive'],
    knowledgeBases: ['Sales_Playbook_2026'],
    runs: 510,
    avgTime: '1.35s',
    successRate: '99.6%',
  },
  {
    id: 'agent-4',
    name: 'Compliance & Policy Review Agent',
    type: 'Audit & Review',
    status: 'testing',
    model: 'Camry 1.5 Pro',
    description: 'Scans legal contracts and policy uploads for compliance violations and missing clauses.',
    tools: ['Azure Blob Storage', 'Python Interpreter'],
    knowledgeBases: ['Regulatory_Rules_EU_US.pdf'],
    runs: 95,
    avgTime: '1.20s',
    successRate: '98.9%',
  },
];

export const AgentsPage: React.FC<AgentsPageProps> = ({ onOpenCanvas, onCreateAgent }) => {
  const [agents] = useState<AgentItem[]>(INITIAL_AGENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Playground state
  const [activePlaygroundAgent, setActivePlaygroundAgent] = useState<AgentItem | null>(null);
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'agent'; text: string }[]>([]);
  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const filteredAgents = agents.filter((ag) => {
    const matchesSearch =
      ag.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ag.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat =
      selectedCategory === 'all' ||
      ag.type.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCat;
  });

  const handleOpenPlayground = (ag: AgentItem) => {
    setActivePlaygroundAgent(ag);
    setChatMessages([
      {
        sender: 'agent',
        text: `Hello! I am ${ag.name} powered by ${ag.model}. How can I assist you with your task today?`,
      },
    ]);
  };

  const handleSendPlaygroundMsg = () => {
    if (!inputMsg.trim() || !activePlaygroundAgent) return;

    const userText = inputMsg;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');
    setIsTyping(true);

    setTimeout(() => {
      let response = `I've processed your query using ${activePlaygroundAgent.model}.`;
      if (activePlaygroundAgent.id === 'agent-1') {
        response = `[Loan Underwriter Output]: Verified application parameters. Extracted Loan Amount: $350,000, Yearly Income: $125,000. Risk level is within approved limits (DTI ratio: 24%). Confirmation email drafted.`;
      } else if (activePlaygroundAgent.id === 'agent-2') {
        response = `[RAG Search Result]: Found 2 matching knowledge base documents in Google Drive. "Standard response time SLA is 4 hours for Tier 1 tickets."`;
      } else {
        response = `Processed input "${userText}". All active tools (${activePlaygroundAgent.tools.join(', ')}) executed with 0 errors.`;
      }

      setChatMessages((prev) => [...prev, { sender: 'agent', text: response }]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#FAFAFA] overflow-y-auto font-sans">
      {/* Top Banner Header */}
      <header className="bg-white border-b border-[#D6D3D1] px-8 py-6 shrink-0">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 bg-[#0C0A09] text-white rounded-md shadow-xs shrink-0 flex items-center justify-center">
              <BotAgentGlyph className="w-6 h-6 text-white" isActive />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[22px] leading-[28px] font-semibold text-[#0C0A09] tracking-[-0.01em] font-sans">
                  AI Autonomous Agents
                </h1>
                <span className="bg-[#E7E5E4] text-[#292524] border border-[#D6D3D1] px-2.5 py-0.5 rounded-sm text-[10px] font-semibold font-sans">
                  4 Active Deployed
                </span>
              </div>
              <p className="text-xs text-[#57534E] font-sans mt-0.5 max-w-xl leading-relaxed">
                Deploy, monitor, and test autonomous agents integrated with Google Drive, SharePoint, Gmail, and custom LLM reasoning chains.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onCreateAgent}
              className="px-4 py-2 bg-[#B45309] hover:bg-[#92400E] text-white rounded-md text-[13px] font-medium font-sans transition-all flex items-center gap-2 shadow-2xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create AI Agent</span>
            </button>
          </div>
        </div>

        {/* Quick Metrics Bar matching Image 2 */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-[#E7E5E4]">
          <div className="bg-[#F5F5F4] border border-[#D6D3D1] rounded-md p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-[#E7E5E4] text-[#44403C] flex items-center justify-center shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-semibold text-[#78716C] font-sans tracking-[0.08em]">Total Runs</div>
              <div className="text-[20px] leading-[24px] font-semibold text-[#0C0A09] font-mono">2,845</div>
            </div>
          </div>

          <div className="bg-[#F5F5F4] border border-[#D6D3D1] rounded-md p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-[#E7E5E4] text-[#44403C] flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-semibold text-[#78716C] font-sans tracking-[0.08em]">Avg Latency</div>
              <div className="text-[20px] leading-[24px] font-semibold text-[#0C0A09] font-mono">1.12 sec</div>
            </div>
          </div>

          <div className="bg-[#F5F5F4] border border-[#D6D3D1] rounded-md p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-[#E7E5E4] text-[#44403C] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-semibold text-[#78716C] font-sans tracking-[0.08em]">Accuracy</div>
              <div className="text-[20px] leading-[24px] font-semibold text-[#0C0A09] font-mono">99.8%</div>
            </div>
          </div>

          <div className="bg-[#F5F5F4] border border-[#D6D3D1] rounded-md p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-[#E7E5E4] text-[#44403C] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-semibold text-[#78716C] font-sans tracking-[0.08em]">RAG Engines</div>
              <div className="text-[20px] leading-[24px] font-semibold text-[#0C0A09] font-mono">3 Active</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="p-8 max-w-6xl mx-auto w-full space-y-6">
        {/* Search & Category Filter Bar matching Image 2 */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#78716C]" />
            <input
              type="text"
              placeholder="Search agents by name or capabilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#D6D3D1] rounded-md text-[13px] font-sans focus:outline-none focus:ring-1 focus:ring-[#A8A29E] placeholder-[#78716C] shadow-2xs text-[#0C0A09]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 font-sans">
            {['all', 'Underwriter', 'Chat Assistant', 'Form', 'Audit'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0C0A09] text-white shadow-2xs'
                    : 'bg-white text-[#57534E] hover:bg-[#F5F5F4] border border-[#D6D3D1]'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Agents Cards Grid matching Image 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAgents.map((ag) => (
            <div
              key={ag.id}
              className="bg-white border border-[#D6D3D1] hover:border-[#A8A29E] rounded-lg p-5 shadow-2xs hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Top Row: Icon, Name, Type, Model & Status */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-md bg-[#F5F5F4] border border-[#D6D3D1] flex items-center justify-center shrink-0">
                      <Bot className="w-5 h-5 text-[#57534E]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0C0A09] font-sans group-hover:text-black">
                        {ag.name}
                      </h3>
                      <span className="text-[11px] text-[#78716C] font-sans">{ag.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="bg-[#E7E5E4] text-[#292524] border border-[#D6D3D1] font-mono text-[10px] px-2 py-0.5 rounded-sm font-medium">
                      {ag.model}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border border-[#D6D3D1] text-[10px] leading-[14px] font-semibold text-[#292524] bg-white">
                      {ag.status === 'active' ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0C0A09] shrink-0 animate-pulse" />
                          <span className="capitalize text-[#292524]">Active</span>
                        </>
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full border border-dashed border-[#A8A29E] shrink-0" />
                          <span className="capitalize text-[#78716C]">Testing</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#57534E] font-sans leading-relaxed mb-4 line-clamp-2">
                  {ag.description}
                </p>

                {/* Enabled Tools & Knowledge Bases */}
                <div className="space-y-2.5 mb-4 pt-2.5 border-t border-[#E7E5E4]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-[#78716C] font-sans uppercase tracking-[0.08em] mr-1">
                      Tools:
                    </span>
                    {ag.tools.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 bg-[#E7E5E4] border border-[#D6D3D1] text-[#292524] px-2 py-0.5 rounded-sm text-[10px] font-medium font-sans"
                      >
                        <Wrench className="w-3 h-3 text-[#57534E]" />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-[#78716C] font-sans uppercase tracking-[0.08em] mr-1">
                      Knowledge:
                    </span>
                    {ag.knowledgeBases.map((kb) => (
                      <span
                        key={kb}
                        className="inline-flex items-center gap-1 bg-[#E7E5E4] border border-[#D6D3D1] text-[#292524] px-2 py-0.5 rounded-sm text-[10px] font-medium font-sans"
                      >
                        <Database className="w-3 h-3 text-[#57534E]" />
                        <span>{kb}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions & Metrics */}
              <div className="pt-3 border-t border-[#E7E5E4] flex items-center justify-between gap-3">
                <div className="text-[11px] text-[#57534E] font-sans">
                  <strong className="font-semibold text-[#0C0A09] font-mono">{ag.runs}</strong> runs •{' '}
                  <strong className="font-semibold text-[#0C0A09] font-mono">{ag.avgTime}</strong>
                </div>

                <div className="flex items-center gap-2 font-sans">
                  <button
                    onClick={() => handleOpenPlayground(ag)}
                    className="px-3 py-1.5 bg-white hover:bg-[#F5F5F4] text-[#292524] rounded-md text-[13px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer border border-[#D6D3D1]"
                  >
                    <Play className="w-3.5 h-3.5 text-[#0C0A09] fill-current" />
                    <span>Test Playground</span>
                  </button>

                  <button
                    onClick={() => onOpenCanvas(ag.name)}
                    className="px-3 py-1.5 bg-[#0C0A09] hover:bg-[#1C1917] text-white rounded-md text-[13px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <span>Edit Canvas</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Agent Playground Drawer Modal */}
      {activePlaygroundAgent && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-2xs z-50 flex justify-end animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white h-full shadow-panel flex flex-col font-sans border-l border-[#D6D3D1]">
            {/* Header */}
            <div className="p-4 border-b border-[#D6D3D1] flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#0C0A09] text-white rounded-md">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0C0A09] font-sans">
                    {activePlaygroundAgent.name}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] text-[#78716C] font-mono">
                    <span>{activePlaygroundAgent.model}</span>
                    <span>•</span>
                    <span className="text-[#0C0A09] font-semibold">Live Test Mode</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActivePlaygroundAgent(null)}
                className="p-1.5 text-[#78716C] hover:text-[#0C0A09] hover:bg-[#F5F5F4] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FAFAFA] font-sans">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-lg text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0C0A09] text-white font-medium rounded-br-none font-sans'
                        : 'bg-white border border-[#D6D3D1] text-[#292524] rounded-bl-none shadow-2xs font-mono text-[11px]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[#D6D3D1] px-4 py-2.5 rounded-lg rounded-bl-none text-xs text-[#57534E] flex items-center gap-2 shadow-2xs">
                    <div className="w-2 h-2 rounded-full bg-[#0C0A09] animate-ping" />
                    <span>Executing agent reasoning chain...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-[#D6D3D1] bg-white shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Test this agent with a message or document query..."
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendPlaygroundMsg()}
                  className="w-full pl-4 pr-10 py-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-sans focus:outline-none focus:ring-1 focus:ring-[#A8A29E] placeholder-[#78716C] text-[#0C0A09]"
                />
                <button
                  onClick={handleSendPlaygroundMsg}
                  className="absolute right-2 top-2 p-1.5 bg-[#0C0A09] text-white rounded-md hover:bg-[#1C1917] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

