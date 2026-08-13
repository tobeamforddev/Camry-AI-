import React, { useState } from 'react';
import {
  Search,
  X,
  Grid,
  CheckCircle2,
  AppWindow,
  Cpu,
  Database,
  Globe,
  Code,
  Bot,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Icon } from '@iconify/react';

export interface ProviderItem {
  id: string;
  name: string;
  desc: string;
  category: 'stackai' | 'apps' | 'llm' | 'databases' | 'scrapers' | 'custom';
  icon: string;
  isVerified?: boolean;
}

const PROVIDERS_DATA: ProviderItem[] = [
  { id: 'airtable', name: 'Airtable', desc: 'Query an Airtable base with natural language...', category: 'apps', icon: 'logos:airtable' },
  { id: 'algolia', name: 'Algolia', desc: 'Search an Algolia index.', category: 'apps', icon: 'logos:algolia' },
  { id: 'anthropic', name: 'Anthropic', desc: 'Anthropic provides Claude AI models for...', category: 'llm', icon: 'simple-icons:anthropic' },
  { id: 'appfolio', name: 'AppFolio', desc: 'Connect to AppFolio property management...', category: 'apps', icon: 'tabler:building-skyscraper' },
  { id: 'asana', name: 'Asana', desc: 'Asana integration', category: 'apps', icon: 'logos:asana' },
  { id: 'ashby', name: 'Ashby', desc: 'Integration with Ashby ATS for managing c...', category: 'apps', icon: 'tabler:users' },
  { id: 'azure-openai', name: 'Azure OpenAI', desc: 'Connect to Azure OpenAI services to access...', category: 'llm', icon: 'logos:microsoft-azure' },
  { id: 'azure-blob', name: 'Azure Blob Storage', desc: 'Connect to Azure Blob Storage for file storage...', category: 'databases', icon: 'logos:microsoft-azure' },
  { id: 'azure-sql', name: 'Azure SQL', desc: 'Query and insert data into an Azure SQL da...', category: 'databases', icon: 'logos:microsoft-azure' },
  { id: 'aws-bedrock', name: 'AWS Bedrock', desc: 'Connect to AWS Bedrock using IAM user cr...', category: 'llm', icon: 'logos:aws' },
  { id: 'bigquery', name: 'BigQuery', desc: 'Query a Google BigQuery database.', category: 'databases', icon: 'logos:google-cloud' },
  { id: 'box', name: 'Box', desc: 'Box integration', category: 'apps', icon: 'logos:box' },
  { id: 'braze', name: 'Braze', desc: 'Connect to Braze for customer engagement...', category: 'apps', icon: 'tabler:brand-braze' },
  { id: 'cerebras', name: 'Cerebras', desc: 'Connect to Cerebras AI for high-performan...', category: 'llm', icon: 'simple-icons:cerebras' },
  { id: 'clickup', name: 'ClickUp', desc: 'ClickUp integration', category: 'apps', icon: 'logos:clickup' },
  { id: 'coda', name: 'Coda', desc: 'Coda integration', category: 'apps', icon: 'logos:coda' },
  { id: 'outlook', name: 'Outlook', desc: 'A tool for sending and managing emails thr...', category: 'apps', icon: 'logos:microsoft-icon' },
  { id: 'outreach', name: 'Outreach', desc: 'Outreach integration', category: 'apps', icon: 'tabler:send' },
  { id: 'pandadoc', name: 'PandaDoc', desc: 'Connect to PandaDoc to access document...', category: 'apps', icon: 'logos:pandadoc' },
  { id: 'perplexity', name: 'Perplexity', desc: 'Connect to Perplexity for AI-powered searc...', category: 'llm', icon: 'simple-icons:perplexity' },
  { id: 'pinecone', name: 'Pinecone', desc: 'Query a Pinecone vector database.', category: 'databases', icon: 'logos:pinecone' },
  { id: 'pitchbook', name: 'PitchBook', desc: 'A tool for accessing private market intellige...', category: 'apps', icon: 'tabler:chart-arrows-vertical' },
  { id: 'plaid', name: 'Plaid', desc: 'Connect to Plaid API for banking and financ...', category: 'apps', icon: 'logos:plaid' },
  { id: 'polygon', name: 'Polygon', desc: 'A tool for accessing stock market data thro...', category: 'apps', icon: 'tabler:chart-line' },
  { id: 'postgresql', name: 'PostgreSQL', desc: 'Query a PostgreSQL database.', category: 'databases', icon: 'logos:postgresql' },
  { id: 'powerbi', name: 'Power BI', desc: 'Power BI is a business analytics service tha...', category: 'databases', icon: 'logos:microsoft-power-bi' },
  { id: 'realtime-chat', name: 'Realtime Chat', desc: 'Realtime Chat is a tool for managing and int...', category: 'stackai', icon: 'tabler:message-dots', isVerified: true },
  { id: 'reducto', name: 'Reducto', desc: 'Reducto integration', category: 'custom', icon: 'tabler:cut' },
  { id: 'regex', name: 'Regex', desc: 'A tool for regex extraction.', category: 'stackai', icon: 'tabler:regex', isVerified: true },
  { id: 'replicate', name: 'Replicate', desc: 'Connect to Replicate for running machine l...', category: 'llm', icon: 'simple-icons:replicate' },
  { id: 'runwayml', name: 'RunwayML', desc: 'AI-powered video and image generation tool', category: 'llm', icon: 'tabler:video' },
  { id: 'aws-s3', name: 'AWS S3', desc: 'Connect to AWS S3 for cloud storage and fi...', category: 'databases', icon: 'logos:aws-s3' },
  { id: 'gmail', name: 'Gmail / Send Email', desc: 'Send an email using the Gmail API', category: 'apps', icon: 'logos:google-gmail' },
  { id: 'sharepoint', name: 'Search SharePoint', desc: 'Search for content in SharePoint', category: 'apps', icon: 'logos:microsoft-icon' },
];

interface ToolProvidersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProvider: (provider: ProviderItem) => void;
}

export const ToolProvidersModal: React.FC<ToolProvidersModalProps> = ({
  isOpen,
  onClose,
  onSelectProvider,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredProviders = PROVIDERS_DATA.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All', desc: 'All tools and providers', icon: Grid },
    { id: 'stackai', label: 'By StackAI', desc: 'Native Stack AI tools and integrations', icon: Bot, badge: true },
    { id: 'apps', label: 'Apps', desc: 'Third-party applications and services', icon: AppWindow },
    { id: 'llm', label: 'LLM', desc: 'Large language models and AI services', icon: Cpu },
    { id: 'databases', label: 'Databases', desc: 'Database connections and data management', icon: Database },
    { id: 'scrapers', label: 'Scrapers', desc: 'Web scraping and data extraction tools', icon: Globe },
    { id: 'custom', label: 'Custom Tools', desc: 'Custom tools and integrations', icon: Code },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl w-full max-w-5xl h-[80vh] flex flex-col shadow-2xl overflow-hidden border border-gray-100 font-inter relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 transition-colors z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-1 h-full overflow-hidden">
          {/* Left Column: TOOL CATEGORIES */}
          <div className="w-64 bg-gray-50/80 border-r border-gray-200/80 p-4 flex flex-col shrink-0 select-none">
            <div className="text-[10px] font-bold tracking-wider text-gray-400 uppercase font-poppins mb-3 px-2">
              TOOL CATEGORIES
            </div>

            <div className="space-y-1 overflow-y-auto flex-1 pr-1">
              {categories.map((cat) => {
                const IconComp = cat.icon;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-black text-white shadow-xs'
                        : 'text-gray-700 hover:bg-gray-200/60'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                        isSelected ? 'bg-white/15 text-white' : 'bg-gray-200/80 text-gray-700'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-poppins text-xs font-semibold flex items-center gap-1.5">
                        <span className="truncate">{cat.label}</span>
                        {cat.badge && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 fill-amber-500 shrink-0" />
                        )}
                      </div>
                      <div
                        className={`text-[10px] line-clamp-1 mt-0.5 ${
                          isSelected ? 'text-gray-300' : 'text-gray-500'
                        }`}
                      >
                        {cat.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Area: PROVIDERS IN CATEGORIES */}
          <div className="flex-1 p-6 flex flex-col bg-white overflow-hidden">
            {/* Search Bar matching Screenshots 1 & 2 */}
            <div className="mb-4 shrink-0">
              <div className="text-[10px] font-bold tracking-wider text-gray-400 uppercase font-poppins mb-2">
                PROVIDERS IN ALL CATEGORIES
              </div>

              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for a provider in all categories"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50/80 hover:bg-white focus:bg-white border border-gray-200 rounded-xl text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black transition-all shadow-2xs"
                />
              </div>
            </div>

            {/* Providers Grid */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {filteredProviders.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectProvider(item);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50/80 transition-all text-left cursor-pointer group shadow-2xs hover:shadow-xs"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200/60 flex items-center justify-center shrink-0 p-1.5 group-hover:scale-105 transition-transform">
                      {item.icon.startsWith('logos:') || item.icon.startsWith('simple-icons:') || item.icon.startsWith('tabler:') ? (
                        <Icon icon={item.icon} className="w-5 h-5" />
                      ) : (
                        <Layers className="w-5 h-5 text-gray-600" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-poppins text-xs font-bold text-gray-900 group-hover:text-black flex items-center justify-between">
                        <span className="truncate">{item.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-black group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
                      </div>
                      <div className="text-[11px] text-gray-500 line-clamp-1 mt-0.5 font-inter">
                        {item.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {filteredProviders.length === 0 && (
                <div className="py-12 text-center text-gray-400 font-poppins text-xs">
                  No provider found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
