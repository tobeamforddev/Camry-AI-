import React from 'react';
import { NodeType } from '../types';
import { Icon } from '@iconify/react';
import { FileText, MessageSquare, Database, RefreshCw, Mail, FormInput } from 'lucide-react';

interface NodeIconProps {
  type: NodeType;
  className?: string;
}

export const NodeIcon: React.FC<NodeIconProps> = ({ type, className = "" }) => {
  switch (type) {
    case 'openai':
      return (
        <div
          title="ChatGPT / OpenAI"
          className={`flex items-center justify-center rounded-full bg-black text-white w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <Icon icon="simple-icons:openai" className="w-3.5 h-3.5" />
        </div>
      );

    case 'claude':
    case 'anthropic':
      return (
        <div
          title="Claude / Anthropic"
          className={`flex items-center justify-center rounded-full bg-[#d97757] text-white w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <Icon icon="simple-icons:anthropic" className="w-3.5 h-3.5" />
        </div>
      );

    case 'kimi':
      return (
        <div
          title="Kimi AI / Moonshot"
          className={`flex items-center justify-center rounded-full bg-[#0ea5e9] text-white w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-3.5 h-3.5">
            <path d="M12 3v18M3 12h18M5.636 5.636l12.728 12.728M5.636 18.364L18.364 5.636" />
          </svg>
        </div>
      );

    case 'sharepoint':
      return (
        <div
          title="Microsoft SharePoint"
          className={`flex items-center justify-center rounded-full bg-[#03787c] text-white w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <Icon icon="logos:microsoft-sharepoint" className="w-3.5 h-3.5" />
        </div>
      );

    case 'gdrive':
      return (
        <div
          title="Google Drive"
          className={`flex items-center justify-center rounded-full bg-white border border-gray-200 w-6 h-6 shrink-0 shadow-2xs p-0.5 ${className}`}
        >
          <Icon icon="logos:google-drive" className="w-3.5 h-3.5" />
        </div>
      );

    case 'snowflake':
      return (
        <div
          title="Snowflake"
          className={`flex items-center justify-center rounded-full bg-[#29b5e8] text-white w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <Icon icon="simple-icons:snowflake" className="w-3.5 h-3.5" />
        </div>
      );

    case 'python':
      return (
        <div
          title="Python"
          className={`flex items-center justify-center rounded-full bg-[#306998] text-white w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <Icon icon="logos:python" className="w-3.5 h-3.5" />
        </div>
      );

    case 'db':
      return (
        <div
          title="Database / SQL"
          className={`flex items-center justify-center rounded-full bg-slate-800 text-slate-100 w-6 h-6 shrink-0 shadow-2xs ${className}`}
        >
          <Database className="w-3.5 h-3.5" />
        </div>
      );

    case 'doc':
      return (
        <div
          title="Document Loader"
          className={`flex items-center justify-center rounded-full border border-gray-200 bg-white p-1 text-gray-700 shadow-2xs w-6 h-6 shrink-0 ${className}`}
        >
          <FileText className="w-3.5 h-3.5" />
        </div>
      );

    case 'chat':
      return (
        <div
          title="Chat Assistant"
          className={`flex items-center justify-center rounded-full border border-gray-200 bg-white p-1 text-gray-700 shadow-2xs w-6 h-6 shrink-0 ${className}`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
        </div>
      );

    case 'refresh':
      return (
        <div
          title="Sync / Loop"
          className={`flex items-center justify-center rounded-full border border-gray-200 bg-white p-1 text-gray-700 shadow-2xs w-6 h-6 shrink-0 ${className}`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </div>
      );

    case 'mail':
      return (
        <div
          title="Email Integration"
          className={`flex items-center justify-center rounded-full border border-gray-200 bg-white p-1 text-gray-700 shadow-2xs w-6 h-6 shrink-0 ${className}`}
        >
          <Mail className="w-3.5 h-3.5" />
        </div>
      );

    case 'form':
      return (
        <div
          title="Form Input"
          className={`flex items-center justify-center rounded-full border border-gray-200 bg-white p-1 text-gray-700 shadow-2xs w-6 h-6 shrink-0 ${className}`}
        >
          <FormInput className="w-3.5 h-3.5" />
        </div>
      );

    default:
      return (
        <div className={`flex items-center justify-center rounded-full border border-gray-200 bg-white p-1 text-gray-700 shadow-2xs w-6 h-6 shrink-0 ${className}`}>
          <FileText className="w-3.5 h-3.5" />
        </div>
      );
  }
};
