import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Icon } from '@iconify/react';

interface CreateAgentPageProps {
  onBack: () => void;
  onOpenTemplates?: () => void;
  onCreateAgent: (title: string, type: string) => void;
}

export const CreateAgentPage: React.FC<CreateAgentPageProps> = ({ onBack, onOpenTemplates, onCreateAgent }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [createdToast, setCreatedToast] = useState<string | null>(null);
  const [showModelSubOptions, setShowModelSubOptions] = useState<boolean>(false);

  const handleCreateAgent = () => {
    setCreatedToast('New Camry AI Agent');
    setTimeout(() => {
      onCreateAgent('New Camry AI Agent', 'AI Agent');
    }, 400);
  };

  const handleCreateModelScratch = () => {
    setCreatedToast('New Custom AI Model (Scratch)');
    setTimeout(() => {
      onCreateAgent('New Custom AI Model (Scratch)', 'AI Agent Pipeline');
    }, 400);
  };

  const handleCreateFineTunedModel = () => {
    setCreatedToast('Fine-Tuned AI Model Pipeline');
    setTimeout(() => {
      onCreateAgent('Fine-Tuned AI Model Pipeline', 'AI Agent Pipeline');
    }, 400);
  };

  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FAFAFA] p-6 lg:p-8 font-sans">
      {/* Toast Notification */}
      {createdToast && (
        <div className="fixed top-6 right-6 z-50 bg-[#0C0A09] text-white px-4 py-3 rounded-md shadow-xl flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-200 font-sans text-xs font-semibold">
          <div className="w-5 h-5 rounded-sm bg-[#E7E5E4] flex items-center justify-center text-[#0C0A09]">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span>Created "{createdToast}" successfully! Redirecting...</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header with Navigation */}
        <div className="flex items-center justify-between border-b border-[#D6D3D1] pb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-[#F5F5F4] rounded-md text-[#57534E] hover:text-[#0C0A09] transition-colors flex items-center gap-1.5 text-xs font-semibold font-sans cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </button>
            <span className="text-[#D6D3D1]">|</span>
            <div className="flex items-center gap-2">
              <Icon icon="ph:robot-bold" className="w-5 h-5 text-[#0C0A09]" />
              <h1 className="font-sans text-[15px] leading-[20px] font-semibold text-[#0C0A09] tracking-tight">
                Create New Camry AI Project
              </h1>
            </div>
          </div>

          {onOpenTemplates && (
            <button
              onClick={onOpenTemplates}
              className="flex items-center gap-2 px-3.5 py-2 bg-white border border-[#D6D3D1] hover:border-[#A8A29E] rounded-md text-[13px] font-medium text-[#0C0A09] hover:bg-[#F5F5F4] transition-all font-sans shadow-2xs cursor-pointer"
            >
              <Icon icon="ph:squares-four" className="w-4 h-4 text-[#44403C]" />
              <span>Browse All Templates</span>
            </button>
          )}
        </div>

        {/* 2 Main Options Grid: Option 1 (Build an AI Agent) & Option 2 (Build an AI Model) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {/* Option 1: Build an AI Agent */}
          <div
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`bg-white border rounded-lg p-7 flex flex-col justify-between transition-all duration-200 shadow-card ${
              hoveredCard === 1 ? 'border-[#A8A29E]' : 'border-[#D6D3D1]'
            }`}
          >
            <div>
              {/* Top Visual Canvas Box with Grid background */}
              <div className="relative h-56 bg-[#F5F5F4] border border-[#D6D3D1] rounded-lg overflow-hidden flex items-center justify-center mb-6">
                {/* SVG Grid Background */}
                <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
                  <svg className="w-full h-full" width="100%" height="100%">
                    <defs>
                      <pattern id="grid-pattern-1" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#0C0A09]" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-pattern-1)" />
                  </svg>
                </div>

                {/* Connected Agent Node Graph */}
                <div className="relative w-full h-full flex items-center justify-center px-6">
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 90 112 C 140 112, 140 70, 190 70" fill="none" stroke="#A8A29E" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M 90 112 C 140 112, 140 155, 190 155" fill="none" stroke="#44403C" strokeWidth="2" />
                  </svg>

                  {/* Left Node: Input Ingress */}
                  <div className="absolute left-6 top-[88px] bg-white border border-[#D6D3D1] px-3.5 py-2 rounded-md shadow-md flex items-center gap-2 z-10">
                    <div className="w-7 h-7 rounded-sm bg-[#F5F5F4] text-[#0C0A09] flex items-center justify-center font-bold text-xs">
                      <Icon icon="ph:user" className="w-4 h-4 text-[#44403C]" />
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] font-semibold font-sans text-[#0C0A09]">Agent Ingress</div>
                      <div className="text-[9px] font-mono text-[#78716C]">Inbound trigger</div>
                    </div>
                  </div>

                  {/* Right Top Node: Reasoning LLM */}
                  <div className="absolute right-8 top-10 bg-white border border-[#D6D3D1] px-3.5 py-2 rounded-md shadow-md flex items-center gap-2 z-10">
                    <div className="w-7 h-7 rounded-sm bg-[#F5F5F4] text-[#0C0A09] flex items-center justify-center font-bold text-xs">
                      <Icon icon="ph:brain" className="w-4 h-4 text-[#44403C]" />
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] font-semibold font-sans text-[#0C0A09]">Camry 3.5 Sonnet</div>
                      <div className="text-[9px] font-mono text-[#78716C]">LLM Reasoning</div>
                    </div>
                  </div>

                  {/* Right Bottom Node: Tool / Database */}
                  <div className="absolute right-8 bottom-8 bg-white border border-[#D6D3D1] px-3.5 py-2 rounded-md shadow-md flex items-center gap-2 z-10">
                    <div className="w-7 h-7 rounded-sm bg-[#F5F5F4] text-[#0C0A09] flex items-center justify-center font-bold text-xs">
                      <Icon icon="ph:database" className="w-4 h-4 text-[#44403C]" />
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] font-semibold font-sans text-[#0C0A09]">PostgreSQL DB</div>
                      <div className="text-[9px] font-mono text-[#78716C]">Tool execution</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tag Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#E7E5E4] border border-[#D6D3D1] text-[#292524] rounded-sm px-3 py-1 text-xs font-sans font-medium mb-3">
                <Icon icon="ph:robot-bold" className="w-4 h-4 text-[#44403C]" />
                <span>Camry AI Agent Builder</span>
              </div>

              {/* Title & Description */}
              <h2 className="font-sans text-[22px] leading-[28px] font-semibold text-[#0C0A09] mb-2">
                1. Build an AI Agent
              </h2>
              <p className="text-xs text-[#57534E] leading-relaxed mb-6 font-sans">
                Build intelligent workflow agents powered by Camry AI with custom multi-node routing, LLM reasoning, RAG knowledge bases, tools, and voice conversation capabilities.
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <button
                onClick={handleCreateAgent}
                className="w-full py-3 bg-[#B45309] hover:bg-[#92400E] text-white text-[13px] leading-[16px] font-medium rounded-md font-sans transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Icon icon="ph:plus-bold" className="w-4 h-4 text-white" />
                <span>Build an AI Agent</span>
              </button>
            </div>
          </div>

          {/* Option 2: Build an AI Model */}
          <div
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`bg-white border rounded-lg p-7 flex flex-col justify-between transition-all duration-200 shadow-card ${
              hoveredCard === 2 ? 'border-[#A8A29E]' : 'border-[#D6D3D1]'
            }`}
          >
            <div>
              {/* Top Visual Canvas Box with Grid background */}
              <div className="relative h-56 bg-[#F5F5F4] border border-[#D6D3D1] rounded-lg overflow-hidden flex items-center justify-center mb-6">
                {/* SVG Grid Background */}
                <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
                  <svg className="w-full h-full" width="100%" height="100%">
                    <defs>
                      <pattern id="grid-pattern-2" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#0C0A09]" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-pattern-2)" />
                  </svg>
                </div>

                {/* Model Studio Training & Fine-Tuning Pipeline Graph */}
                <div className="relative w-full h-full flex items-center justify-center px-6">
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 70 112 L 310 112" fill="none" stroke="#A8A29E" strokeWidth="2" strokeDasharray="3 3" />
                  </svg>

                  <div className="grid grid-cols-3 gap-3 w-full z-10">
                    <div className="bg-white border border-[#D6D3D1] p-2.5 rounded-md shadow-xs text-center space-y-1">
                      <span className="text-[9px] font-mono font-bold text-[#44403C] bg-[#F5F5F4] px-1.5 py-0.5 rounded-sm border border-[#D6D3D1] uppercase">DATASET</span>
                      <div className="text-[11px] font-semibold font-mono text-[#0C0A09]">JSONL Corpus</div>
                    </div>

                    <div className="bg-white border border-[#D6D3D1] p-2.5 rounded-md shadow-xs text-center space-y-1">
                      <span className="text-[9px] font-mono font-bold text-[#44403C] bg-[#F5F5F4] px-1.5 py-0.5 rounded-sm border border-[#D6D3D1] uppercase">BACKBONE</span>
                      <div className="text-[11px] font-semibold font-mono text-[#0C0A09]">Llama3 / LoRA</div>
                    </div>

                    <div className="bg-white border border-[#D6D3D1] p-2.5 rounded-md shadow-xs text-center space-y-1">
                      <span className="text-[9px] font-mono font-bold text-[#44403C] bg-[#F5F5F4] px-1.5 py-0.5 rounded-sm border border-[#D6D3D1] uppercase">EVALUATION</span>
                      <div className="text-[11px] font-semibold font-mono text-[#0C0A09]">Model Studio</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tag Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#E7E5E4] border border-[#D6D3D1] text-[#292524] rounded-sm px-3 py-1 text-xs font-sans font-medium mb-3">
                <Icon icon="ph:cpu-bold" className="w-4 h-4 text-[#44403C]" />
                <span>Camry Model Studio</span>
              </div>

              {/* Title & Description */}
              <h2 className="font-sans text-[22px] leading-[28px] font-semibold text-[#0C0A09] mb-2">
                2. Build an AI Model
              </h2>
              <p className="text-xs text-[#57534E] leading-relaxed mb-4 font-sans">
                Construct custom neural model architectures or fine-tune existing foundation models (Llama 3, Mistral, Gemini) with custom dataset pipelines.
              </p>
            </div>

            {/* CTA Button / Revealed Sub-options */}
            <div>
              {!showModelSubOptions ? (
                <button
                  onClick={() => setShowModelSubOptions(true)}
                  className="w-full py-3 bg-[#0C0A09] hover:bg-[#1C1917] text-white text-[13px] leading-[16px] font-medium rounded-md font-sans transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <Icon icon="ph:cpu-bold" className="w-4 h-4 text-white" />
                  <span>Build an AI Model</span>
                  <Icon icon="ph:caret-down-bold" className="w-3.5 h-3.5 text-white/70 group-hover:translate-y-0.5 transition-transform" />
                </button>
              ) : (
                <div className="space-y-3 pt-2 border-t border-[#E7E5E4] animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#78716C] font-sans">
                    <span>Select Model Building Option:</span>
                    <button
                      onClick={() => setShowModelSubOptions(false)}
                      className="text-[#57534E] hover:text-[#0C0A09] text-[10px] lowercase cursor-pointer underline font-mono"
                    >
                      close
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* Sub-option 1: Build from scratch */}
                    <button
                      onClick={handleCreateModelScratch}
                      className="p-3 bg-white hover:bg-[#F5F5F4] border-2 border-[#0C0A09] text-[#0C0A09] text-xs font-bold rounded-md font-sans transition-all shadow-2xs flex flex-col items-start gap-1 cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-1.5">
                          <Icon icon="ph:wrench-bold" className="w-3.5 h-3.5 text-[#0C0A09] shrink-0" />
                          <span>Build from Scratch</span>
                        </div>
                        <Icon icon="ph:arrow-right-bold" className="w-3 h-3 text-[#0C0A09] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <span className="text-[10px] text-[#57534E] font-normal font-sans leading-snug">
                        Design custom model architecture & dataset pipeline
                      </span>
                    </button>

                    {/* Sub-option 2: Fine-tune an existing model */}
                    <button
                      onClick={handleCreateFineTunedModel}
                      className="p-3 bg-white hover:bg-[#F5F5F4] border border-[#D6D3D1] hover:border-[#0C0A09] text-[#0C0A09] text-xs font-bold rounded-md font-sans transition-all shadow-2xs flex flex-col items-start gap-1 cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-1.5">
                          <Icon icon="ph:faders-bold" className="w-3.5 h-3.5 text-[#0C0A09] shrink-0" />
                          <span>Fine-tune Existing Model</span>
                        </div>
                        <Icon icon="ph:arrow-right-bold" className="w-3 h-3 text-[#0C0A09] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <span className="text-[10px] text-[#57534E] font-normal font-sans leading-snug">
                        Adapt base models (Llama 3, Mistral) with custom LoRA data
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


