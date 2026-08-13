import React, { useState } from 'react';
import { X, HelpCircle, BookOpen, MessageSquare, Terminal, ExternalLink, Check, Send } from 'lucide-react';

interface HelpDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpDrawer: React.FC<HelpDrawerProps> = ({ isOpen, onClose }) => {
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return;
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setTicketMessage('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex justify-end animate-in fade-in duration-200 font-geist">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200">
        {/* Header */}
        <div className="p-4 border-b border-gray-200/90 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-black text-white rounded-xl">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 font-geist">
                Help & Documentation Center
              </h3>
              <p className="text-[11px] text-gray-500 font-inter">Guides, API reference & live support</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-5 bg-gray-50/50 font-inter">
          {/* Documentation Highlights */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-gray-900 font-geist uppercase tracking-wider">
              Quick Start Guides
            </h4>

            <div className="p-3.5 bg-white border border-gray-200 rounded-xl space-y-2 shadow-2xs hover:border-gray-300 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 font-geist flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                  Building RAG Agents with Google Drive
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Connect your Google Workspace PDFs and doc files directly to GPT-5 or Claude 3.5 reasoning chains.
              </p>
            </div>

            <div className="p-3.5 bg-white border border-gray-200 rounded-xl space-y-2 shadow-2xs hover:border-gray-300 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 font-geist flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-blue-600" />
                  Canvas Workflow Node Configuration
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Learn how to combine Trigger Nodes, Knowledge Base Embeddings, and Action Webhooks into a single agent.
              </p>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="p-4 bg-white border border-gray-200 rounded-xl space-y-2 shadow-2xs">
            <h4 className="text-xs font-bold text-gray-900 font-geist mb-2">
              Keyboard Shortcuts
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex justify-between items-center p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-600">New Agent</span>
                <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono text-gray-800">⌘ + N</kbd>
              </div>
              <div className="flex justify-between items-center p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Search Projects</span>
                <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono text-gray-800">⌘ + K</kbd>
              </div>
              <div className="flex justify-between items-center p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Toggle Folders</span>
                <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono text-gray-800">⌘ + B</kbd>
              </div>
              <div className="flex justify-between items-center p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Save Settings</span>
                <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[10px] font-mono text-gray-800">⌘ + S</kbd>
              </div>
            </div>
          </div>

          {/* Contact Support Form */}
          <div className="p-4 bg-white border border-gray-200 rounded-xl space-y-3 shadow-2xs">
            <h4 className="text-xs font-bold text-gray-900 font-geist flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5 text-gray-700" />
              Contact Enterprise Support
            </h4>

            {ticketSubmitted ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Ticket submitted! Our support team will reply within 1 hour.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="space-y-2.5">
                <textarea
                  rows={3}
                  placeholder="Describe your question or issue with your agent workflow..."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:ring-1 focus:ring-black placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold font-geist transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Support Ticket</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200/90 bg-white text-center shrink-0">
          <span className="text-[11px] text-gray-400 font-inter">
            Google AI Studio • Enterprise SLA 99.99%
          </span>
        </div>
      </div>
    </div>
  );
};
