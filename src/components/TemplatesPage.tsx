import React, { useState } from 'react';
import {
  Search,
  X,
  Home,
  BookOpen,
  DollarSign,
  Settings,
  GraduationCap,
  Scale,
  BarChart3,
  MessageSquare,
  Video,
  Layers,
  Sparkles,
  ArrowRight,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { Icon } from '@iconify/react';

interface TemplateCardData {
  id: string;
  title: string;
  description: string;
  useCase: string;
  integration?: string;
  integrationIcon?: string;
  nodeCount?: number;
}

const TEMPLATES_DATA: TemplateCardData[] = [
  {
    id: 'new-project',
    title: 'New Project',
    description: 'Start from scratch. 1 input / 1 output',
    useCase: 'Basic',
  },
  {
    id: 'infosec-agent',
    title: 'InfoSec Questionnaire Agent',
    description: 'Automatically draft responses to InfoSec questionnaires.',
    useCase: 'Operations',
    integration: 'Notion',
    integrationIcon: 'logos:notion-icon',
    nodeCount: 3,
  },
  {
    id: 'snowflake-agent',
    title: 'Snowflake AI Agent',
    description: 'Chat with a Snowflake data warehouse using plain language. No need for SQL.',
    useCase: 'Analytics',
    integration: 'Snowflake',
    integrationIcon: 'simple-icons:snowflake',
    nodeCount: 4,
  },
  {
    id: 'investment-memo',
    title: 'Investment Memo Agent',
    description: 'Research a company online and draft an investment memo.',
    useCase: 'Finance',
    integration: 'Notion',
    integrationIcon: 'logos:notion-icon',
    nodeCount: 5,
  },
  {
    id: 'sales-compliance',
    title: 'Sales Call Compliance Classifier',
    description: 'Classify the compliance of sales calls.',
    useCase: 'Legal',
    integration: 'Airtable',
    integrationIcon: 'logos:airtable',
    nodeCount: 3,
  },
  {
    id: 'staff-training',
    title: 'Staff Training AI Assistant',
    description: 'AI assistant to train staff on a business knowledge.',
    useCase: 'Education',
    integration: 'YouTube',
    integrationIcon: 'logos:youtube-icon',
    nodeCount: 4,
  },
  {
    id: 'evaluator-template',
    title: 'Evaluator Template',
    description: 'Evaluate a StackAI project using batch runs',
    useCase: 'Basic',
    nodeCount: 2,
  },
  {
    id: 'notion-kb',
    title: 'Notion Knowledge Base',
    description: 'AI Assistant with knowledge over a Notion database.',
    useCase: 'Knowledge Bases',
    integration: 'Notion',
    integrationIcon: 'logos:notion-icon',
    nodeCount: 3,
  },
  {
    id: 'ic-memos',
    title: 'IC Memos AI Assistant',
    description: 'AI Assistant with knowledge over Investment Committee (IC) memos.',
    useCase: 'Finance',
    integration: 'Google Drive',
    integrationIcon: 'logos:google-drive',
    nodeCount: 4,
  },
  {
    id: 'public-policy',
    title: 'Public Policy Memo Generator',
    description: 'Enter a policy-related topic and receive a comprehensive memo',
    useCase: 'Legal',
    nodeCount: 3,
  },
  {
    id: 'salesforce-assistant',
    title: 'Salesforce Assistant',
    description: 'Automatically translating your queries into SOQL and searching for relevant information',
    useCase: 'Analytics',
    integration: 'Salesforce',
    integrationIcon: 'logos:salesforce',
    nodeCount: 4,
  },
  {
    id: 'policy-compliance-bot',
    title: 'Company Policy Compliance Chatbot',
    description: 'Ensure compliance with all company policies',
    useCase: 'Chatbots',
    integration: 'Slack',
    integrationIcon: 'logos:slack-icon',
    nodeCount: 3,
  },
];

interface TemplatesPageProps {
  onClose: () => void;
  onSelectTemplate: (title: string, type: string) => void;
}

export const TemplatesPage: React.FC<TemplatesPageProps> = ({
  onClose,
  onSelectTemplate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuickFilter, setSelectedQuickFilter] = useState<string>('StackAI recommended');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateCardData | null>(null);

  // Filter templates
  const filteredTemplates = TEMPLATES_DATA.filter((tmpl) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = tmpl.title.toLowerCase().includes(q);
      const matchDesc = tmpl.description.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc) return false;
    }

    if (selectedCategory) {
      if (tmpl.useCase !== selectedCategory) return false;
    }

    if (selectedIntegration) {
      if (tmpl.integration !== selectedIntegration) return false;
    }

    return true;
  });

  const handleUseTemplate = (title: string) => {
    onSelectTemplate(title, title.includes('Chat') ? 'Chat Assistant' : 'Form');
  };

  return (
    <div className="flex-1 h-screen flex flex-col bg-[#fcfcfc] text-gray-900 font-inter overflow-hidden relative">
      {/* Main Container Split: Sidebar Filter + Content */}
      <div className="flex flex-1 h-full overflow-hidden">
        {/* Left Filters Sidebar */}
        <div className="w-64 bg-[#f8f9fa] border-r border-gray-200/80 p-5 flex flex-col justify-between overflow-y-auto shrink-0 select-none">
          <div className="space-y-6">
            {/* Title */}
            <h2 className="font-poppins text-lg font-bold text-gray-900 tracking-tight pl-1">
              Templates
            </h2>

            {/* Quick Filters */}
            <div className="space-y-1">
              {[
                'Only my templates',
                'Only from this organization',
                'StackAI recommended',
              ].map((filter) => {
                const isActive = selectedQuickFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => {
                      setSelectedQuickFilter(filter);
                      setSelectedCategory(null);
                      setSelectedIntegration(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-gray-200/80 text-gray-900 font-semibold'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            {/* By Use Case Section */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider pl-3 block">
                By use case
              </span>
              <div className="space-y-0.5">
                {[
                  { name: 'Basic', icon: Home },
                  { name: 'Knowledge Bases', icon: BookOpen },
                  { name: 'Finance', icon: DollarSign },
                  { name: 'Operations', icon: Settings },
                  { name: 'Education', icon: GraduationCap },
                  { name: 'Legal', icon: Scale },
                  { name: 'Analytics', icon: BarChart3 },
                  { name: 'Chatbots', icon: MessageSquare },
                  { name: 'Content Creation', icon: Video },
                ].map((cat) => {
                  const IconComp = cat.icon;
                  const isActive = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      onClick={() => {
                        if (isActive) {
                          setSelectedCategory(null);
                        } else {
                          setSelectedCategory(cat.name);
                          setSelectedIntegration(null);
                        }
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-gray-200/90 text-gray-900 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* By Integration Section */}
            <div className="space-y-1.5 pb-6">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider pl-3 block">
                By integration
              </span>
              <div className="space-y-0.5">
                {[
                  { name: 'Airtable', icon: 'logos:airtable' },
                  { name: 'YouTube', icon: 'logos:youtube-icon' },
                  { name: 'Slack', icon: 'logos:slack-icon' },
                  { name: 'Notion', icon: 'logos:notion-icon' },
                  { name: 'Salesforce', icon: 'logos:salesforce' },
                  { name: 'Google Drive', icon: 'logos:google-drive' },
                  { name: 'Snowflake', icon: 'simple-icons:snowflake' },
                ].map((integ) => {
                  const isActive = selectedIntegration === integ.name;
                  return (
                    <button
                      key={integ.name}
                      onClick={() => {
                        if (isActive) {
                          setSelectedIntegration(null);
                        } else {
                          setSelectedIntegration(integ.name);
                          setSelectedCategory(null);
                        }
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-gray-200/90 text-gray-900 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <Icon icon={integ.icon} className="w-3.5 h-3.5 shrink-0" />
                      <span>{integ.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
          {/* Top Bar with Search & Close */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-2xl">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates"
                className="w-full bg-[#f8f9fa] border border-gray-200/80 rounded-xl pl-10 pr-12 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400 focus:bg-white transition-all font-inter"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 bg-white border border-gray-200 px-1.5 py-0.5 rounded text-[10px] font-mono text-gray-400 shadow-2xs">
                ⌘K
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              title="Close Templates"
              className="p-2 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
                {filteredTemplates.map((template) => {
                  const isHovered = hoveredCardId === template.id;
                  return (
                    <div
                      key={template.id}
                      onMouseEnter={() => setHoveredCardId(template.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      className={`relative bg-white border border-gray-200/90 rounded-2xl p-5 min-h-[160px] flex flex-col justify-between transition-all duration-200 ${
                        isHovered
                          ? 'shadow-md border-gray-300 -translate-y-0.5'
                          : 'hover:border-gray-300'
                      }`}
                    >
                      {/* Top Info */}
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-poppins text-sm font-semibold text-gray-900 leading-snug">
                            {template.title}
                          </h3>
                          {template.integrationIcon && (
                            <div className="p-1 rounded-md bg-gray-50 border border-gray-100 shrink-0">
                              <Icon icon={template.integrationIcon} className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed font-inter">
                          {template.description}
                        </p>
                      </div>

                      {/* Bottom Area: Shows Hover Action Buttons or Empty Space */}
                      <div className="pt-4 flex items-center justify-end h-10">
                        {isHovered ? (
                          <div className="flex items-center gap-2 animate-in fade-in duration-150">
                            <button
                              onClick={() => setPreviewTemplate(template)}
                              className="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-poppins cursor-pointer"
                            >
                              Preview
                            </button>
                            <button
                              onClick={() => handleUseTemplate(template.title)}
                              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-black hover:bg-gray-800 rounded-lg transition-colors font-poppins cursor-pointer shadow-2xs"
                            >
                              Use template
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-[11px] text-gray-400 font-medium font-poppins">
                            <span>{template.useCase}</span>
                            {template.nodeCount && (
                              <>
                                <span>•</span>
                                <span>{template.nodeCount} nodes</span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-3">
                  <Layers className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h4 className="font-poppins text-sm font-semibold text-gray-800 mb-1">
                  No templates found
                </h4>
                <p className="text-xs text-gray-400 max-w-sm mb-4">
                  No templates match your search filter "{searchQuery}".
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                    setSelectedIntegration(null);
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-poppins"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Template Preview Drawer / Modal matching Screenshot 9 */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-2xs flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-6 border border-gray-200 space-y-5 relative animate-in zoom-in-95 duration-200 overflow-hidden font-inter">
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <button
                onClick={() => setPreviewTemplate(null)}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer font-poppins"
              >
                ← Back to templates
              </button>

              <button
                onClick={() => {
                  handleUseTemplate(previewTemplate.title);
                  setPreviewTemplate(null);
                }}
                className="px-5 py-2 text-xs font-semibold text-white bg-black hover:bg-gray-800 rounded-xl transition-all font-poppins shadow-xs cursor-pointer"
              >
                Use Template
              </button>
            </div>

            {/* Template Info */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="p-1.5 bg-gray-100 rounded-lg text-gray-700">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <h3 className="font-poppins text-lg font-bold text-gray-900">
                    {previewTemplate.title}
                  </h3>
                </div>
                <p className="text-xs text-gray-500 font-inter">
                  {previewTemplate.description}
                </p>
              </div>
            </div>

            {/* Diagram Flowchart Canvas Area */}
            <div className="bg-[#f9fafb] border border-gray-200 rounded-2xl p-6 min-h-[300px] relative flex items-center justify-center overflow-x-auto">
              <div className="flex items-center gap-4 min-w-[650px] justify-between">
                {/* Node 1: User Input */}
                <div className="w-44 bg-rose-50 border border-rose-200 rounded-xl p-3 shadow-2xs space-y-2">
                  <div className="text-[10px] font-bold text-rose-800 font-poppins">User Input Ticker</div>
                  <div className="text-[10px] text-rose-700 leading-tight">
                    This is where the user enters a stock ticker, ETF symbol, or market name.
                  </div>
                </div>

                <div className="w-6 h-[1px] bg-gray-300" />

                {/* Node 2: Web Search & Polygon API */}
                <div className="space-y-3">
                  <div className="w-48 bg-sky-50 border border-sky-200 rounded-xl p-3 shadow-2xs">
                    <div className="text-[10px] font-bold text-sky-800 font-poppins">Web Search Node</div>
                    <div className="text-[10px] text-sky-700 leading-tight">
                      Searches the web for latest financial news and instruments.
                    </div>
                  </div>
                  <div className="w-48 bg-amber-50 border border-amber-200 rounded-xl p-3 shadow-2xs">
                    <div className="text-[10px] font-bold text-amber-800 font-poppins">Stock Ticker Info</div>
                    <div className="text-[10px] text-amber-700 leading-tight">
                      Retrieves detailed stock data using Polygon API.
                    </div>
                  </div>
                </div>

                <div className="w-6 h-[1px] bg-gray-300" />

                {/* Node 3: LLM Formatting */}
                <div className="w-48 bg-emerald-50 border border-emerald-200 rounded-xl p-3 shadow-2xs space-y-2">
                  <div className="text-[10px] font-bold text-emerald-800 font-poppins">Report Generator Agent</div>
                  <div className="text-[10px] text-emerald-700 leading-tight">
                    Processes search and stock data into a structured market research report.
                  </div>
                </div>

                <div className="w-6 h-[1px] bg-gray-300" />

                {/* Node 4: Final Output */}
                <div className="w-44 bg-gray-100 border border-gray-300 rounded-xl p-3 shadow-2xs space-y-2">
                  <div className="text-[10px] font-bold text-gray-900 font-poppins">Final Output</div>
                  <div className="text-[10px] text-gray-600 leading-tight">
                    Displays formatted market research report to the user.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
