import React, { useState } from 'react';
import {
  X,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Search,
  Plus,
  ExternalLink,
  Check,
  FileText,
  Globe,
  Database,
  Cloud,
  Mail,
  List,
  Lock,
  Play,
  Copy,
  RotateCw,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { Icon } from '@iconify/react';

interface ToolInspectorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  nodeTitle?: string;
  nodeType?: string;
  onSelectKnowledgeSource?: (sourceName: string) => void;
}

interface ToolConfigField {
  id: string;
  label: string;
  type: 'string' | 'number' | 'select' | 'boolean';
  required?: boolean;
  options?: string[];
  placeholder?: string;
  defaultValue?: string | number;
  isManagedByLlm?: boolean;
}

interface ToolSchema {
  title: string;
  providerKey: string;
  logo: string;
  description: string;
  connectLabel: string;
  hasRequiredFields: boolean;
  inputs: ToolConfigField[];
  outputFields: { name: string; type: string; desc: string }[];
}

// Dynamic schema generator for ALL available tools
function getToolSchema(nodeTitle: string): ToolSchema {
  const t = nodeTitle.toLowerCase();

  if (t.includes('airtable')) {
    return {
      title: 'Airtable / Query Base',
      providerKey: 'airtable',
      logo: 'logos:airtable',
      description: 'Query, search, insert, or update records in an Airtable base',
      connectLabel: 'Connect Airtable',
      hasRequiredFields: true,
      inputs: [
        { id: 'baseId', label: 'Base ID', type: 'string', required: true, placeholder: 'app123456789' },
        { id: 'tableName', label: 'Table Name', type: 'string', required: true, placeholder: 'Leads' },
        { id: 'action', label: 'Action Type', type: 'select', required: true, options: ['Search Records', 'Create Record', 'Update Record', 'Delete Record'] },
        { id: 'searchFormula', label: 'Search Query / Filter Formula', type: 'string', required: true, isManagedByLlm: true },
        { id: 'maxRecords', label: 'Max Records Limit', type: 'number', placeholder: '10' },
      ],
      outputFields: [
        { name: 'records', type: 'array[object]', desc: 'List of retrieved Airtable record objects' },
        { name: 'recordCount', type: 'number', desc: 'Total records returned' },
        { name: 'status', type: 'string', desc: 'Execution status code (success/error)' },
      ],
    };
  }

  if (t.includes('anthropic') || t.includes('claude')) {
    return {
      title: 'Anthropic / Claude Model',
      providerKey: 'anthropic',
      logo: 'logos:anthropic-icon',
      description: 'Anthropic Claude models for deep reasoning, code generation, and dialogue',
      connectLabel: 'Connect Anthropic API',
      hasRequiredFields: true,
      inputs: [
        { id: 'model', label: 'Model Name', type: 'select', required: true, options: ['claude-3-5-sonnet-20241022', 'claude-3-opus-20240229', 'claude-3-haiku-20240307'] },
        { id: 'systemPrompt', label: 'System Instructions', type: 'string', isManagedByLlm: true },
        { id: 'userPrompt', label: 'User Prompt Payload', type: 'string', required: true, isManagedByLlm: true },
        { id: 'maxTokens', label: 'Max Tokens', type: 'number', placeholder: '4096' },
        { id: 'temperature', label: 'Temperature (0.0 - 1.0)', type: 'number', placeholder: '0.7' },
      ],
      outputFields: [
        { name: 'text', type: 'string', desc: 'Generated Claude AI response text' },
        { name: 'tokensUsed', type: 'number', desc: 'Total prompt + completion tokens' },
        { name: 'stopReason', type: 'string', desc: 'Reason for generation completion' },
      ],
    };
  }

  if (t.includes('asana')) {
    return {
      title: 'Asana / Task Management',
      providerKey: 'asana',
      logo: 'logos:asana',
      description: 'Create, update, and organize project tasks directly in Asana',
      connectLabel: 'Connect Asana',
      hasRequiredFields: true,
      inputs: [
        { id: 'workspaceId', label: 'Workspace ID', type: 'string', required: true, placeholder: '123456789' },
        { id: 'projectId', label: 'Project ID', type: 'string', required: true, placeholder: '987654321' },
        { id: 'taskName', label: 'Task Name', type: 'string', required: true, isManagedByLlm: true },
        { id: 'taskDescription', label: 'Task Notes & Subtasks', type: 'string', isManagedByLlm: true },
        { id: 'assignee', label: 'Assignee Email / ID', type: 'string', placeholder: 'user@example.com' },
      ],
      outputFields: [
        { name: 'taskId', type: 'string', desc: 'Created or modified Asana task GID' },
        { name: 'taskUrl', type: 'string', desc: 'Direct URL link to the Asana task' },
      ],
    };
  }

  if (t.includes('azure openai')) {
    return {
      title: 'Azure OpenAI / Enterprise Model',
      providerKey: 'azure-openai',
      logo: 'logos:microsoft-azure',
      description: 'Connect to Azure OpenAI deployments for compliance and enterprise LLMs',
      connectLabel: 'Connect Azure OpenAI',
      hasRequiredFields: true,
      inputs: [
        { id: 'resourceName', label: 'Azure Resource Endpoint', type: 'string', required: true, placeholder: 'https://my-azure.openai.azure.com' },
        { id: 'deploymentName', label: 'Deployment Name', type: 'string', required: true, placeholder: 'gpt-4o-deployment' },
        { id: 'prompt', label: 'User Request Prompt', type: 'string', required: true, isManagedByLlm: true },
        { id: 'apiVersion', label: 'API Version', type: 'select', options: ['2024-02-15-preview', '2023-12-01-preview'] },
      ],
      outputFields: [
        { name: 'choices', type: 'array[object]', desc: 'Completions choices returned by Azure' },
        { name: 'usage', type: 'object', desc: 'Prompt and completion token metrics' },
      ],
    };
  }

  if (t.includes('postgres') || t.includes('sql')) {
    return {
      title: 'PostgreSQL / Database Query',
      providerKey: 'postgresql',
      logo: 'logos:postgresql',
      description: 'Execute SQL queries, data migrations, or analytical queries on PostgreSQL',
      connectLabel: 'Connect PostgreSQL DB',
      hasRequiredFields: true,
      inputs: [
        { id: 'host', label: 'Host / Connection URL', type: 'string', required: true, placeholder: 'postgres.db.example.com' },
        { id: 'dbName', label: 'Database Name', type: 'string', required: true, placeholder: 'production_db' },
        { id: 'sqlQuery', label: 'SQL Query Command', type: 'string', required: true, isManagedByLlm: true },
        { id: 'limit', label: 'Max Row Limit', type: 'number', placeholder: '100' },
      ],
      outputFields: [
        { name: 'rows', type: 'array[object]', desc: 'Array of result rows returned by SQL query' },
        { name: 'rowCount', type: 'number', desc: 'Number of rows affected or retrieved' },
      ],
    };
  }

  if (t.includes('google drive') || t.includes('drive')) {
    return {
      title: 'Google Drive / File Operations',
      providerKey: 'google-drive',
      logo: 'logos:google-drive',
      description: 'Search, read, create, and organize documents inside Google Drive',
      connectLabel: 'Connect Google Drive',
      hasRequiredFields: true,
      inputs: [
        { id: 'folderId', label: 'Folder ID', type: 'string', placeholder: '1A2b3C4d5E...' },
        { id: 'action', label: 'Operation Type', type: 'select', required: true, options: ['Search Files', 'Read Document', 'Upload File', 'Delete File'] },
        { id: 'fileQuery', label: 'File Name or Search Query', type: 'string', required: true, isManagedByLlm: true },
      ],
      outputFields: [
        { name: 'files', type: 'array[object]', desc: 'List of matching Google Drive file metadata' },
        { name: 'content', type: 'string', desc: 'Extracted text content of the target file' },
      ],
    };
  }

  if (t.includes('sheets') || t.includes('google sheets')) {
    return {
      title: 'Google Sheets / Spreadsheet Data',
      providerKey: 'google-sheets',
      logo: 'logos:google-sheets',
      description: 'Read cell ranges, append rows, or update spreadsheet data',
      connectLabel: 'Connect Google Sheets',
      hasRequiredFields: true,
      inputs: [
        { id: 'spreadsheetId', label: 'Spreadsheet ID', type: 'string', required: true, placeholder: '1BxiMVs0XRA5nFMdKbBUI6yUEA...' },
        { id: 'sheetName', label: 'Sheet Name / Tab', type: 'string', required: true, placeholder: 'Sheet1' },
        { id: 'action', label: 'Operation', type: 'select', required: true, options: ['Read Range', 'Append Row', 'Update Cells', 'Clear Range'] },
        { id: 'dataPayload', label: 'Row Data / Query', type: 'string', required: true, isManagedByLlm: true },
      ],
      outputFields: [
        { name: 'values', type: 'array[array]', desc: 'Grid values from specified range' },
        { name: 'updatedRange', type: 'string', desc: 'Cell range modified by operation' },
      ],
    };
  }

  if (t.includes('algolia')) {
    return {
      title: 'Algolia / Search Index',
      providerKey: 'algolia',
      logo: 'logos:algolia',
      description: 'Instant, ultra-low latency full-text search over indexed records',
      connectLabel: 'Connect Algolia',
      hasRequiredFields: true,
      inputs: [
        { id: 'appId', label: 'Application ID', type: 'string', required: true, placeholder: 'ALGOLIA_APP_ID' },
        { id: 'indexName', label: 'Index Name', type: 'string', required: true, placeholder: 'products_index' },
        { id: 'query', label: 'Search Query', type: 'string', required: true, isManagedByLlm: true },
        { id: 'hitsPerPage', label: 'Hits Per Page', type: 'number', placeholder: '10' },
      ],
      outputFields: [
        { name: 'hits', type: 'array[object]', desc: 'Search results matching index query' },
        { name: 'nbHits', type: 'number', desc: 'Total matching record count' },
      ],
    };
  }

  if (t.includes('pinecone')) {
    return {
      title: 'Pinecone / Vector Database',
      providerKey: 'pinecone',
      logo: 'logos:pinecone',
      description: 'Query high-dimensional vector embeddings for semantic similarity search',
      connectLabel: 'Connect Pinecone',
      hasRequiredFields: true,
      inputs: [
        { id: 'indexName', label: 'Index Name', type: 'string', required: true, placeholder: 'embeddings-index' },
        { id: 'topK', label: 'Top K Matches', type: 'number', placeholder: '5' },
        { id: 'queryText', label: 'Semantic Query Text', type: 'string', required: true, isManagedByLlm: true },
        { id: 'namespace', label: 'Namespace', type: 'string', placeholder: 'default' },
      ],
      outputFields: [
        { name: 'matches', type: 'array[object]', desc: 'Vector search results with similarity scores' },
        { name: 'namespace', type: 'string', desc: 'Queried namespace' },
      ],
    };
  }

  if (t.includes('slack')) {
    return {
      title: 'Slack / Send Message',
      providerKey: 'slack',
      logo: 'logos:slack-icon',
      description: 'Send automated messages, alerts, and summaries to Slack channels',
      connectLabel: 'Connect Slack',
      hasRequiredFields: true,
      inputs: [
        { id: 'channel', label: 'Channel Name / ID', type: 'string', required: true, placeholder: '#general' },
        { id: 'message', label: 'Message Content', type: 'string', required: true, isManagedByLlm: true },
        { id: 'botName', label: 'Custom Bot Name', type: 'string', placeholder: 'AI Assistant Bot' },
      ],
      outputFields: [
        { name: 'ts', type: 'string', desc: 'Slack message timestamp identifier' },
        { name: 'channel', type: 'string', desc: 'Target channel ID' },
      ],
    };
  }

  if (t.includes('gmail') || t.includes('email')) {
    return {
      title: 'Gmail / Send Email',
      providerKey: 'gmail',
      logo: 'logos:google-gmail',
      description: 'Send formatted email notifications and drafts using Gmail API',
      connectLabel: 'Connect Gmail',
      hasRequiredFields: true,
      inputs: [
        { id: 'recipient', label: 'Recipient Email(s)', type: 'string', required: true, isManagedByLlm: true },
        { id: 'subject', label: 'Email Subject', type: 'string', required: true, isManagedByLlm: true },
        { id: 'content', label: 'Email Content Body', type: 'string', required: true, isManagedByLlm: true },
        { id: 'attachments', label: 'Attached Files / Links', type: 'string', isManagedByLlm: false },
      ],
      outputFields: [
        { name: 'messageId', type: 'string', desc: 'Sent message ID in Gmail' },
        { name: 'threadId', type: 'string', desc: 'Gmail thread ID' },
      ],
    };
  }

  if (t.includes('github')) {
    return {
      title: 'GitHub / Repository Ops',
      providerKey: 'github',
      logo: 'logos:github-icon',
      description: 'Create issues, search code repositories, list commits, or review pull requests',
      connectLabel: 'Connect GitHub',
      hasRequiredFields: true,
      inputs: [
        { id: 'repo', label: 'Repository (owner/repo)', type: 'string', required: true, placeholder: 'openai/gpt-4' },
        { id: 'action', label: 'Action Mode', type: 'select', required: true, options: ['Create Issue', 'Search Code', 'Get Pull Request', 'List Commits'] },
        { id: 'payload', label: 'Issue Title / Query Payload', type: 'string', required: true, isManagedByLlm: true },
      ],
      outputFields: [
        { name: 'issueUrl', type: 'string', desc: 'URL of created GitHub issue or PR' },
        { name: 'items', type: 'array[object]', desc: 'List of matching search results' },
      ],
    };
  }

  if (t.includes('tavily') || t.includes('web search') || t.includes('search')) {
    return {
      title: 'Tavily / Web Search API',
      providerKey: 'tavily',
      logo: 'ph:globe-bold',
      description: 'AI-optimized real-time web search for facts, news, and market intelligence',
      connectLabel: 'Connect Tavily Search',
      hasRequiredFields: true,
      inputs: [
        { id: 'query', label: 'Search Query', type: 'string', required: true, isManagedByLlm: true },
        { id: 'searchDepth', label: 'Search Depth', type: 'select', options: ['basic', 'advanced'] },
        { id: 'maxResults', label: 'Max Results Count', type: 'number', placeholder: '5' },
      ],
      outputFields: [
        { name: 'results', type: 'array[object]', desc: 'Web search results with titles, URLs, snippets' },
        { name: 'answer', type: 'string', desc: 'AI summary answer extracted from search' },
      ],
    };
  }

  if (t.includes('stripe')) {
    return {
      title: 'Stripe / Billing & Payments',
      providerKey: 'stripe',
      logo: 'logos:stripe',
      description: 'Create customers, list invoices, retrieve subscriptions, or process payments',
      connectLabel: 'Connect Stripe',
      hasRequiredFields: true,
      inputs: [
        { id: 'action', label: 'Stripe Action', type: 'select', required: true, options: ['List Customers', 'Create Customer', 'Retrieve Invoice', 'Get Subscriptions'] },
        { id: 'customerEmail', label: 'Customer Email / ID', type: 'string', isManagedByLlm: true },
        { id: 'amount', label: 'Amount (cents)', type: 'number', placeholder: '1000' },
      ],
      outputFields: [
        { name: 'data', type: 'object', desc: 'Stripe API response payload' },
        { name: 'id', type: 'string', desc: 'Stripe resource object identifier' },
      ],
    };
  }

  // Fallback for any other custom tool or provider
  return {
    title: `${nodeTitle} / Integration Tool`,
    providerKey: 'custom',
    logo: 'ph:wrench-bold',
    description: `Perform automated workflows, integrations, and query actions using ${nodeTitle}`,
    connectLabel: `Connect ${nodeTitle}`,
    hasRequiredFields: true,
    inputs: [
      { id: 'resource', label: 'Target Resource / Endpoint', type: 'string', required: true, placeholder: 'https://api.example.com/v1/data' },
      { id: 'action', label: 'Action Mode', type: 'select', required: true, options: ['Fetch Data', 'Post Data Payload', 'Execute Automation', 'Delete Record'] },
      { id: 'payload', label: 'Payload / Input Parameters', type: 'string', required: true, isManagedByLlm: true },
    ],
    outputFields: [
      { name: 'response', type: 'object', desc: 'Returned API response payload' },
      { name: 'statusCode', type: 'number', desc: 'HTTP response status code' },
    ],
  };
}

export const ToolInspectorDrawer: React.FC<ToolInspectorDrawerProps> = ({
  isOpen,
  onClose,
  nodeTitle = 'Gmail / Send Email',
  nodeType = 'tool',
  onSelectKnowledgeSource,
}) => {
  const schema = getToolSchema(nodeTitle);

  const [selectedConnection, setSelectedConnection] = useState<string>(
    `Primary ${schema.title.split('/')[0].trim()} connection`
  );
  const [isConnectionDropdownOpen, setIsConnectionDropdownOpen] = useState(false);
  const [connectionSearchQuery, setConnectionSearchQuery] = useState('');
  const [kbSourceSearchQuery, setKbSourceSearchQuery] = useState('');
  const [providerSearchQuery, setProviderSearchQuery] = useState('');
  const [useEndUserConnection, setUseEndUserConnection] = useState(false);

  // Collapsible Sections State
  const [isConnectOpen, setIsConnectOpen] = useState(true);
  const [isInputsOpen, setIsInputsOpen] = useState(true);
  const [isConfigOpen, setIsConfigOpen] = useState(true);
  const [isTestOpen, setIsTestOpen] = useState(true);
  const [isOutputsOpen, setIsOutputsOpen] = useState(false);

  // Configuration settings
  const [timeoutSec, setTimeoutSec] = useState<number>(30);
  const [retryOnFailure, setRetryOnFailure] = useState<boolean>(true);
  const [maxRetries, setMaxRetries] = useState<number>(3);
  const [fallbackMode, setFallbackMode] = useState<string>('Fail Workflow');

  // Test Action Execution state
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<any | null>(null);

  // Input View Mode (Form vs Schema)
  const [inputViewMode, setInputViewMode] = useState<'form' | 'json'>('form');

  // Input Managed By LLM toggles map
  const [managedStates, setManagedStates] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    schema.inputs.forEach((f) => {
      initial[f.id] = f.isManagedByLlm ?? true;
    });
    return initial;
  });

  if (!isOpen) return null;

  const mockConnections = [
    { id: 'conn-1', name: `Primary ${schema.title.split('/')[0].trim()} connection`, creator: 'Admin User', time: 'Active' },
    { id: 'conn-2', name: `Production OAuth Token (${schema.title.split('/')[0].trim()})`, creator: 'Dev Operations', time: '2 days ago' },
  ];

  const filteredConnections = mockConnections.filter((c) =>
    c.name.toLowerCase().includes(connectionSearchQuery.toLowerCase())
  );

  const isKnowledgeBaseNode = nodeType === 'knowledge' || nodeTitle.toLowerCase().includes('knowledge base');

  const handleRunTestAction = () => {
    setIsTesting(true);
    setTestResult(null);
    setTimeout(() => {
      setIsTesting(false);
      setTestResult({
        status: 200,
        message: 'Test execution completed successfully',
        timestamp: new Date().toISOString(),
        node: schema.title,
        outputPayload: {
          success: true,
          recordsProcessed: 1,
          executionTimeMs: 142,
          sampleResponse: `${schema.title} executed with validated payload.`,
        },
      });
    }, 1000);
  };

  return (
    <aside className="w-80 md:w-96 bg-white border-l border-gray-200 flex flex-col h-full z-20 shadow-2xl font-inter shrink-0 animate-in slide-in-from-right duration-200 select-none overflow-hidden">
      {/* 1. KNOWLEDGE BASE SOURCE DRAWER */}
      {isKnowledgeBaseNode ? (
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header */}
          <div className="p-3.5 border-b border-gray-200/80 flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded bg-gray-100 text-gray-800 border border-gray-200">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2">
                <h3 className="font-poppins text-xs font-bold text-gray-900">Knowledge Base</h3>
                <span className="text-[10px] font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200 font-medium">
                  knowledgebase-0
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setKbSourceSearchQuery('')}
                title="Target / Align Node"
                className="text-gray-400 hover:text-gray-700 p-1 rounded hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-700 p-1 rounded hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search Box */}
          <div className="p-3 border-b border-gray-100 bg-gray-50/50 shrink-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search through your knowledge base"
                value={kbSourceSearchQuery}
                onChange={(e) => setKbSourceSearchQuery(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black placeholder-gray-400"
              />
            </div>
          </div>

          {/* Sources List */}
          <div className="p-3.5 flex-1 overflow-y-auto space-y-3">
            <div className="text-xs font-bold text-gray-900 font-poppins">Select a Knowledge Base source</div>

            {/* Search Provider Input matching Image 1 */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for a provider"
                value={providerSearchQuery}
                onChange={(e) => setProviderSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black placeholder-gray-400 shadow-2xs"
              />
            </div>

            <div className="space-y-1 pt-1">
              {[
                { name: 'Document Upload', desc: 'Index files and search over them', icon: FileText },
                { name: 'Websites', desc: 'Index webpages and search over them', icon: Globe },
                { name: 'Azure Blob Storage', desc: 'Search files in Azure Blob Storage', logo: 'logos:microsoft-azure' },
                { name: 'Dropbox', desc: 'Search files in Dropbox', logo: 'logos:dropbox' },
                { name: 'Google Drive', desc: 'Search files in Google Drive', logo: 'logos:google-drive' },
                { name: 'Gmail', desc: 'Search files in Gmail', logo: 'logos:google-gmail' },
                { name: 'Jira', desc: 'Search files in Jira', logo: 'logos:jira' },
                { name: 'Notion', desc: 'Search files in Notion', logo: 'logos:notion-icon' },
                { name: 'Outlook (OAuth2)', desc: 'Search files in Outlook (OAuth2)', logo: 'logos:microsoft-outlook' },
                { name: 'SharePoint', desc: 'Search for content in SharePoint', logo: 'simple-icons:microsoftsharepoint' },
                { name: 'PostgreSQL DB', desc: 'Semantic search over database rows', logo: 'logos:postgresql' },
              ]
                .filter((kb) => kb.name.toLowerCase().includes(providerSearchQuery.toLowerCase()))
                .map((kb) => {
                  const IconComp = kb.icon;
                  return (
                    <button
                      key={kb.name}
                      onClick={() => {
                        if (onSelectKnowledgeSource) onSelectKnowledgeSource(kb.name);
                      }}
                      className="w-full p-2.5 rounded-xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50/80 transition-all flex items-center gap-3 text-left cursor-pointer group shadow-2xs"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0 p-1.5">
                        {kb.logo ? (
                          <Icon icon={kb.logo} className="w-5 h-5 shrink-0" />
                        ) : IconComp ? (
                          <IconComp className="w-4 h-4 text-gray-700 shrink-0" />
                        ) : (
                          <Database className="w-4 h-4 text-gray-700 shrink-0" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-gray-900 font-poppins group-hover:text-black truncate">
                          {kb.name}
                        </div>
                        <div className="text-[11px] text-gray-500 line-clamp-1 font-inter">{kb.desc}</div>
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        /* 2. DYNAMIC TOOL INTEGRATION INSPECTOR */
        <div className="flex flex-col h-full overflow-hidden">
          {/* Drawer Header */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 p-1">
                {schema.logo.startsWith('logos:') || schema.logo.startsWith('simple-icons:') ? (
                  <Icon icon={schema.logo} className="w-4 h-4" />
                ) : (
                  <Icon icon={schema.logo} className="w-4 h-4 text-gray-800" />
                )}
              </div>
              <div>
                <h3 className="font-poppins text-sm font-bold text-gray-900">{schema.title}</h3>
                <p className="text-[11px] text-gray-500 line-clamp-1">{schema.description}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* SECTION 1: CONNECT PROVIDER */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
              <button
                onClick={() => setIsConnectOpen(!isConnectOpen)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between bg-gray-50 hover:bg-gray-100/80 transition-colors cursor-pointer font-poppins"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-800">{schema.connectLabel}</span>
                  {schema.hasRequiredFields && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Connected
                    </span>
                  )}
                </div>
                {isConnectOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>

              {isConnectOpen && (
                <div className="p-3.5 space-y-3 border-t border-gray-100 text-xs">
                  {/* End-user Connection Toggle */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-800 font-poppins text-xs">Use end-user connection</div>
                      <div className="text-[10px] text-gray-500">Resolve and use the latest healthy end-user connection</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUseEndUserConnection(!useEndUserConnection)}
                      className={`w-8 h-4.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        useEndUserConnection ? 'bg-black' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                          useEndUserConnection ? 'translate-x-3.5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Select Connection Dropdown */}
                  <div className="space-y-1 relative">
                    <label className="text-[11px] font-semibold text-gray-700 font-poppins">Select a connection</label>

                    <button
                      type="button"
                      onClick={() => setIsConnectionDropdownOpen(!isConnectionDropdownOpen)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium text-gray-800 font-poppins cursor-pointer shadow-2xs hover:border-gray-400 transition-colors"
                    >
                      <span className="truncate">{selectedConnection || 'Select a connection'}</span>
                      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                    </button>

                    {/* CUSTOM DROPDOWN MENU */}
                    {isConnectionDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-200 rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in-95 duration-150">
                        {/* Search Input */}
                        <div className="relative mb-2">
                          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search connections..."
                            value={connectionSearchQuery}
                            onChange={(e) => setConnectionSearchQuery(e.target.value)}
                            className="w-full pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black"
                          />
                        </div>

                        {/* Top Actions */}
                        <div className="space-y-1 mb-2 border-b border-gray-100 pb-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedConnection(`New ${schema.title.split('/')[0].trim()} connection`);
                              setIsConnectionDropdownOpen(false);
                            }}
                            className="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-gray-800 hover:bg-gray-100 rounded-xl flex items-center gap-2 cursor-pointer font-poppins"
                          >
                            <Plus className="w-3.5 h-3.5 text-black" />
                            <span>New connection</span>
                          </button>
                        </div>

                        {/* Connection Items */}
                        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                          {filteredConnections.map((conn) => {
                            const isSelected = conn.name === selectedConnection;
                            return (
                              <button
                                key={conn.id}
                                type="button"
                                onClick={() => {
                                  setSelectedConnection(conn.name);
                                  setIsConnectionDropdownOpen(false);
                                }}
                                className={`w-full text-left p-2 rounded-xl text-xs transition-all flex items-center justify-between cursor-pointer ${
                                  isSelected ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-6 h-6 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                                    <Icon icon="ph:user-circle-bold" className="w-4 h-4 text-gray-700" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-xs font-semibold text-gray-900 truncate font-poppins">
                                      {conn.name}
                                    </div>
                                    <div className="text-[10px] text-gray-500 truncate">
                                      {conn.time}
                                    </div>
                                  </div>
                                </div>
                                {isSelected && <Check className="w-4 h-4 text-black shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Credentials Footnote */}
                  <div className="text-[10px] text-gray-500 leading-tight bg-gray-50 p-2 rounded-xl border border-gray-100 flex items-center gap-1.5">
                    <Lock className="w-3 h-3 text-gray-400 shrink-0" />
                    <span>Credentials are securely encrypted and managed.</span>
                  </div>
                </div>
              )}
            </div>

            {/* SECTION 2: INPUTS FOR THIS SPECIFIC TOOL */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
              <div className="px-3.5 py-2.5 flex items-center justify-between bg-gray-50 font-poppins border-b border-gray-100">
                <button
                  onClick={() => setIsInputsOpen(!isInputsOpen)}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer"
                >
                  <span>Inputs</span>
                </button>

                {/* Form View vs Schema View Toggle */}
                <div className="flex items-center bg-gray-200/80 p-0.5 rounded-lg text-[10px]">
                  <button
                    onClick={() => setInputViewMode('form')}
                    className={`p-1 rounded ${inputViewMode === 'form' ? 'bg-white text-black shadow-2xs font-bold' : 'text-gray-600'}`}
                    title="Form View"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setInputViewMode('json')}
                    className={`p-1 rounded ${inputViewMode === 'json' ? 'bg-white text-black shadow-2xs font-bold' : 'text-gray-600'}`}
                    title="JSON Schema View"
                  >
                    <span className="font-mono text-[10px] font-bold">{'{}'}</span>
                  </button>
                </div>
              </div>

              {isInputsOpen && (
                <div className="p-3.5 space-y-3.5 text-xs">
                  {inputViewMode === 'json' ? (
                    <div className="bg-slate-900 text-slate-200 p-3 rounded-xl font-mono text-[11px] overflow-x-auto leading-relaxed border border-slate-800">
                      <pre>{JSON.stringify(schema.inputs, null, 2)}</pre>
                    </div>
                  ) : (
                    schema.inputs.map((field) => {
                      const isManaged = managedStates[field.id] ?? false;

                      return (
                        <div key={field.id} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-semibold text-gray-800 font-poppins flex items-center gap-1">
                              <span>{field.label}</span>
                              {field.required && <span className="text-rose-500">*</span>}
                              <span className="text-[10px] text-gray-400 font-mono font-normal">{field.type}</span>
                            </label>

                            <div className="flex items-center gap-1.5 bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-[10px] font-medium border border-gray-200/90">
                              <span>Managed by LLM</span>
                              <input
                                type="checkbox"
                                checked={isManaged}
                                onChange={(e) => setManagedStates({ ...managedStates, [field.id]: e.target.checked })}
                                className="w-3 h-3 rounded text-black focus:ring-black cursor-pointer"
                              />
                            </div>
                          </div>

                          {/* Input Control or Managed Box */}
                          {isManaged ? (
                            <div className="bg-gray-50 border border-gray-200/90 rounded-xl p-2.5 text-gray-800 font-mono text-[11px] flex items-center gap-2 shadow-2xs">
                              <div className="p-1 rounded-md bg-gray-200/80 text-gray-700">
                                <Icon icon="ph:robot-bold" className="w-3.5 h-3.5" />
                              </div>
                              <span className="italic truncate font-medium text-gray-700">Managed by LLM automatically</span>
                            </div>
                          ) : field.type === 'select' ? (
                            <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium text-gray-800 focus:outline-none focus:ring-1 focus:ring-black">
                              {field.options?.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type === 'number' ? 'number' : 'text'}
                              placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black shadow-2xs"
                            />
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* SECTION 3: CONFIGURATIONS */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
              <button
                onClick={() => setIsConfigOpen(!isConfigOpen)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between bg-gray-50 hover:bg-gray-100/80 transition-colors cursor-pointer font-poppins"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
                  <Sliders className="w-3.5 h-3.5 text-gray-600" />
                  <span>Configurations & Execution Rules</span>
                </div>
                {isConfigOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>

              {isConfigOpen && (
                <div className="p-3.5 space-y-3 border-t border-gray-100 text-xs">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-gray-700 font-poppins">Timeout (Seconds)</label>
                    <input
                      type="number"
                      value={timeoutSec}
                      onChange={(e) => setTimeoutSec(parseInt(e.target.value) || 30)}
                      className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-mono text-gray-800 focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <div className="font-semibold text-gray-800 text-xs font-poppins">Retry on Failure</div>
                      <div className="text-[10px] text-gray-500">Automatically retry tool on network or transient errors</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRetryOnFailure(!retryOnFailure)}
                      className={`w-8 h-4.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        retryOnFailure ? 'bg-black' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                          retryOnFailure ? 'translate-x-3.5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {retryOnFailure && (
                    <div className="space-y-1 pt-1">
                      <label className="text-[11px] font-semibold text-gray-700 font-poppins">Max Retries Count</label>
                      <input
                        type="number"
                        value={maxRetries}
                        onChange={(e) => setMaxRetries(parseInt(e.target.value) || 3)}
                        className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-mono text-gray-800 focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                  )}

                  <div className="space-y-1 pt-1">
                    <label className="text-[11px] font-semibold text-gray-700 font-poppins">Error Fallback Mode</label>
                    <select
                      value={fallbackMode}
                      onChange={(e) => setFallbackMode(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-poppins text-gray-800 focus:outline-none focus:ring-1 focus:ring-black"
                    >
                      <option value="Fail Workflow">Fail Workflow & Alert</option>
                      <option value="Return Null">Return Null Payload & Continue</option>
                      <option value="Use Mock Payload">Use Mock Fallback Payload</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* SECTION 4: TEST ACTION */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
              <button
                onClick={() => setIsTestOpen(!isTestOpen)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between bg-gray-50 hover:bg-gray-100/80 transition-colors cursor-pointer font-poppins"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
                  <Play className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                  <span>Test Tool Execution</span>
                </div>
                {isTestOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>

              {isTestOpen && (
                <div className="p-3.5 space-y-3 border-t border-gray-100 text-xs">
                  <p className="text-[11px] text-gray-500">
                    Run a sample request using active credentials to verify tool behavior and outputs.
                  </p>

                  <button
                    onClick={handleRunTestAction}
                    disabled={isTesting}
                    className="w-full py-2 bg-black hover:bg-gray-800 disabled:bg-gray-400 text-white font-poppins font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    {isTesting ? (
                      <>
                        <RotateCw className="w-3.5 h-3.5 animate-spin text-white" />
                        <span>Testing Connection & Payload...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                        <span>Test Tool Action</span>
                      </>
                    )}
                  </button>

                  {testResult && (
                    <div className="p-3 bg-slate-900 text-slate-100 rounded-xl space-y-2 border border-slate-800 animate-in fade-in duration-150 font-mono text-[11px]">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          200 OK
                        </span>
                        <span className="text-[10px] text-slate-400">142 ms</span>
                      </div>
                      <pre className="overflow-x-auto text-[10px] text-slate-300 leading-relaxed">
                        {JSON.stringify(testResult.outputPayload, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SECTION 5: OUTPUTS */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
              <button
                onClick={() => setIsOutputsOpen(!isOutputsOpen)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between bg-gray-50 hover:bg-gray-100/80 transition-colors cursor-pointer font-poppins"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
                  <Copy className="w-3.5 h-3.5 text-gray-600" />
                  <span>Output Schema ({schema.outputFields.length} variables)</span>
                </div>
                {isOutputsOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>

              {isOutputsOpen && (
                <div className="p-3.5 space-y-2 border-t border-gray-100 text-xs font-poppins">
                  {schema.outputFields.map((out) => (
                    <div key={out.name} className="p-2 bg-gray-50 rounded-xl border border-gray-100 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-gray-900 text-xs">{out.name}</span>
                        <span className="text-[9px] font-mono font-semibold bg-gray-200/80 text-gray-700 px-1.5 py-0.5 rounded">
                          {out.type}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 font-inter">{out.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
