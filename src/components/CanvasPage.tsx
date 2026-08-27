import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '@iconify/react';
import {
  ArrowLeft,
  Search,
  Upload,
  Zap,
  Code,
  Wrench,
  HelpCircle,
  Play,
  ChevronDown,
  Share2,
  Bookmark,
  CheckCircle,
  Copy,
  Download,
  MoreVertical,
  Trash2,
  Sparkles,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Hand,
  MousePointer,
  Maximize2,
  Map,
  Camera,
  X,
  Pencil,
  FileText,
  Plus,
  Pin,
  EyeOff,
  RefreshCw,
  CornerDownRight,
  ChevronRight,
  Database,
  Layers,
  Cpu,
  Mic,
  Maximize,
  Sliders,
  Check,
  Globe,
  Shield,
  Link,
  Code2,
  Activity,
  Gauge,
  SlidersHorizontal,
  Bot,
  LayoutGrid,
  Terminal,
  Clock,
  CheckCircle2,
  RotateCw
} from 'lucide-react';
import { CustomDropdown } from './CustomDropdown';
import { ToolProvidersModal, ProviderItem } from './ToolProvidersModal';
import { ToolInspectorDrawer } from './ToolInspectorDrawer';
import { ExportInterfaceView } from './ExportInterfaceView';
import { AnalyticsView } from './AnalyticsView';
import { ManagerView } from './ManagerView';
import { EvaluatorView } from './EvaluatorView';
import { ShareModal } from './ShareModal';
import { MiniMap } from './MiniMap';

import { VoiceConfigView } from './VoiceConfigView';

const modelOptions = [
  { value: 'GPT-4o Mini', label: 'GPT-4o Mini' },
  { value: 'GPT-4o', label: 'GPT-4o' },
  { value: 'GPT-5', label: 'GPT-5' },
  { value: 'Claude 3.5 Sonnet', label: 'Claude 3.5 Sonnet' },
  { value: 'Camry AI 3.5', label: 'Camry AI 3.5' },
  { value: 'Llama 3.1 8B (Fine-Tuned)', label: 'Llama 3.1 8B (Fine-Tuned)' },
];

interface CanvasPageProps {
  projectTitle: string;
  onBack: () => void;
  initialNodes?: CanvasNode[];
  initialConnections?: Connection[];
}

export interface CanvasNode {
  id: string;
  title: string;
  nodeCode: string; // e.g. 'doc-0', 'llm-0', 'in-0'
  type: 'files' | 'input' | 'agent' | 'output' | 'knowledge' | 'trigger' | 'url' | 'model_dataset' | 'model_hyperparams' | 'model_training' | 'model_redteam' | 'model_launch' | 'model_telemetry';
  x: number;
  y: number;
  width: number;
  provider: string; // 'openai' | 'anthropic' | 'google' | 'meta' | 'xai' | 'mistral' | 'perplexity' | 'togetherai' | 'cerebras'
  model: string;
  temperature?: number;
  instructions: string;
  promptText: string;
  timeMetric: string;
  tokenMetric: number;
  showStickyNote?: boolean;
  stickyNoteText?: string;
  outputTab?: 'Text' | 'Formatted' | 'Code';
  outputContent?: string;
  interfaceType?: string;
  inputText?: string;
  filesList?: string[];
  exposedAsInput?: boolean;
  attachedKnowledgeBases?: string[];
  attachedTools?: string[];
  hasKnowledgeBases?: boolean;
  hasTools?: boolean;
  isSkipped?: boolean;
  isPinned?: boolean;
}

export interface Connection {
  id: string;
  fromNodeId: string;
  toNodeId: string;
}

const defaultSampleNodes: CanvasNode[] = [
  {
    id: 'doc-0',
    nodeCode: 'doc-0',
    title: 'Files',
    type: 'files',
    x: 50,
    y: 120,
    width: 270,
    provider: 'openai',
    model: 'GPT-5',
    instructions: '',
    promptText: '',
    timeMetric: '0.00 sec',
    tokenMetric: 0,
    exposedAsInput: true,
    filesList: [],
  },
  {
    id: 'in-0',
    nodeCode: 'in-0',
    title: 'Input',
    type: 'input',
    x: 50,
    y: 420,
    width: 270,
    provider: 'openai',
    model: 'GPT-5',
    instructions: '',
    promptText: '',
    timeMetric: '0.00 sec',
    tokenMetric: 0,
    inputText: '',
  },
  {
    id: 'sp-0',
    nodeCode: 'sp-0',
    title: 'Search SharePoint',
    type: 'knowledge',
    x: 350,
    y: 330,
    width: 270,
    provider: 'microsoft',
    model: 'SharePoint',
    instructions: 'Search for content in SharePoint',
    promptText: 'Documents for Workflow',
    timeMetric: '0.00 sec',
    tokenMetric: 0,
  },
  {
    id: 'llm-0',
    nodeCode: 'llm-0',
    title: 'OpenAI Agent',
    type: 'agent',
    x: 670,
    y: 160,
    width: 310,
    provider: 'openai',
    model: 'GPT-5',
    instructions: 'You are a Loan Underwriter. Your job is to extract the following information:\n\n-Name\n-Loan Amount\n-Application Date\nYearly Income',
    promptText: 'Application Documents:\nFiles (documents)\nCommands: Input',
    timeMetric: '0.00 sec',
    tokenMetric: 0,
    hasKnowledgeBases: true,
    hasTools: true,
    attachedKnowledgeBases: [],
    attachedTools: ['Send Email', 'Web Search'],
  },
  {
    id: 'kb-0',
    nodeCode: 'kb-0',
    title: 'Knowledge Base',
    type: 'knowledge',
    x: 350,
    y: 530,
    width: 270,
    provider: 'default',
    model: 'RAG',
    instructions: 'Search through your knowledge base',
    promptText: 'knowledgebase-0',
    timeMetric: '0.00 sec',
    tokenMetric: 0,
  },
  {
    id: 'out-0',
    nodeCode: 'out-0',
    title: 'Output 1',
    type: 'output',
    x: 1040,
    y: 200,
    width: 320,
    provider: 'openai',
    model: 'GPT-5',
    instructions: 'Output the results of nodes as text',
    promptText: '',
    timeMetric: '0.00 sec',
    tokenMetric: 0,
    outputTab: 'Text',
    outputContent: '',
    interfaceType: 'Form',
  },
];

const defaultSampleConnections: Connection[] = [
  { id: 'c1', fromNodeId: 'doc-0', toNodeId: 'llm-0' },
  { id: 'c2', fromNodeId: 'in-0', toNodeId: 'sp-0' },
  { id: 'c3', fromNodeId: 'sp-0', toNodeId: 'llm-0' },
  { id: 'c4', fromNodeId: 'llm-0', toNodeId: 'out-0' },
];

export const CanvasPage: React.FC<CanvasPageProps> = ({
  projectTitle: initialTitle = 'Loan Underwriting Agent (1)',
  onBack,
  initialNodes,
  initialConnections,
}) => {
  const [projectTitle, setProjectTitle] = useState(initialTitle);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [activeTab, setActiveTab] = useState<'Workflow' | 'Export' | 'Analytics'>('Workflow');
  const [isLive, setIsLive] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [showToast, setShowToast] = useState(true);
  const [toastMessage, setToastMessage] = useState(`${initialTitle} created successfully`);

  // Left & Right Drawers
  const [isLeftDrawerOpen, setIsLeftDrawerOpen] = useState(false);
  const [leftDrawerTab, setLeftDrawerTab] = useState<'search' | 'upload' | 'triggers' | 'code' | 'tools' | 'voice'>('search');
  const [nodeSearchQuery, setNodeSearchQuery] = useState('');
  
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(() => {
    if (initialNodes && initialNodes.length > 0) return initialNodes[0].id;
    if (initialNodes && initialNodes.length === 0) return null;
    return 'llm-0';
  });
  const [isRightInspectorOpen, setIsRightInspectorOpen] = useState(true);

  // Modals
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isAskAiModalOpen, setIsAskAiModalOpen] = useState(false);
  const [askAiPrompt, setAskAiPrompt] = useState('');
  const [screenshotFlash, setScreenshotFlash] = useState(false);

  // Knowledge Bases & Tools Modal States
  const [isKnowledgeModalOpen, setIsKnowledgeModalOpen] = useState(false);
  const [isToolsModalOpen, setIsToolsModalOpen] = useState(false);
  const [targetNodeForModal, setTargetNodeForModal] = useState<string>('llm-0');
  const [kbSearchQuery, setKbSearchQuery] = useState('');
  const [toolSearchQuery, setToolSearchQuery] = useState('');
  const [activeToolCategory, setActiveToolCategory] = useState<string>('all');

  // Canvas View State (Pan & Zoom)
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState(100); // 50 to 150 %
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanToolActive, setIsPanToolActive] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0 });

  // Publish Popover & Tool Inspector Drawer States
  const [isPublishPopoverOpen, setIsPublishPopoverOpen] = useState(false);
  const [showPublishedToast, setShowPublishedToast] = useState(false);
  const [inspectorToolTitle, setInspectorToolTitle] = useState<string>('Gmail / Send Email');
  const [inspectorToolType, setInspectorToolType] = useState<string>('tool');
  const [isToolInspectorOpen, setIsToolInspectorOpen] = useState(false);

  // Wheel Zoom Listener for Mouse & Trackpad Pinch Zoom
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY;
      const zoomFactor = delta < 0 ? 1.08 : 0.92;
      setZoomLevel((prev) => {
        const next = Math.min(200, Math.max(30, Math.round(prev * zoomFactor)));
        return next;
      });
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Initial Nodes Setup
  const [nodes, setNodes] = useState<CanvasNode[]>(() => {
    if (initialNodes !== undefined) return initialNodes;
    if (
      initialTitle.toLowerCase().includes('new') ||
      initialTitle.toLowerCase().includes('custom agent') ||
      initialTitle.toLowerCase().includes('untitled')
    ) {
      return [];
    }
    return defaultSampleNodes;
  });

  // Initial Cable Connections
  const [connections, setConnections] = useState<Connection[]>(() => {
    if (initialConnections !== undefined) return initialConnections;
    if (initialNodes !== undefined && initialNodes.length === 0) return [];
    if (
      initialTitle.toLowerCase().includes('new') ||
      initialTitle.toLowerCase().includes('custom agent') ||
      initialTitle.toLowerCase().includes('untitled')
    ) {
      return [];
    }
    return defaultSampleConnections;
  });

  // History Stack for Command Pattern (Undo / Redo)
  interface CanvasSnapshot {
    nodes: CanvasNode[];
    connections: Connection[];
  }

  const [history, setHistory] = useState<CanvasSnapshot[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const recordSnapshot = (newNodes: CanvasNode[], newConnections: Connection[]) => {
    const clonedNodes = JSON.parse(JSON.stringify(newNodes));
    const clonedConns = JSON.parse(JSON.stringify(newConnections));
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, { nodes: clonedNodes, connections: clonedConns }];
    });
    setHistoryIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (history.length === 0 && nodes.length > 0) {
      const clonedNodes = JSON.parse(JSON.stringify(nodes));
      const clonedConns = JSON.parse(JSON.stringify(connections));
      setHistory([{ nodes: clonedNodes, connections: clonedConns }]);
      setHistoryIndex(0);
    }
  }, []);

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevIdx = historyIndex - 1;
      const snap = history[prevIdx];
      setNodes(JSON.parse(JSON.stringify(snap.nodes)));
      setConnections(JSON.parse(JSON.stringify(snap.connections)));
      setHistoryIndex(prevIdx);
      triggerToast('Undo operation performed');
    } else {
      triggerToast('Nothing to undo');
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextIdx = historyIndex + 1;
      const snap = history[nextIdx];
      setNodes(JSON.parse(JSON.stringify(snap.nodes)));
      setConnections(JSON.parse(JSON.stringify(snap.connections)));
      setHistoryIndex(nextIdx);
      triggerToast('Redo operation performed');
    } else {
      triggerToast('Nothing to redo');
    }
  };

  // Keyboard listeners for Cmd+Z / Ctrl+Z (Undo) and Cmd+Shift+Z / Ctrl+Y (Redo)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex, history]);

  // Auto-Align Nodes into clean structured tree/grid
  const handleAutoAlign = () => {
    const col0Types = ['files', 'trigger', 'url', 'input'];
    const col1Types = ['knowledge'];
    const col2Types = ['agent'];
    const col3Types = ['output'];

    const col0 = nodes.filter((n) => col0Types.includes(n.type));
    const col1 = nodes.filter((n) => col1Types.includes(n.type));
    const col2 = nodes.filter(
      (n) =>
        col2Types.includes(n.type) ||
        (!col0Types.includes(n.type) &&
          !col1Types.includes(n.type) &&
          !col3Types.includes(n.type))
    );
    const col3 = nodes.filter((n) => col3Types.includes(n.type));

    const startY = 140;
    const gapY = 220;

    const newNodes = nodes.map((node) => {
      let colArr = col0;
      let targetX = 180;

      if (col0Types.includes(node.type)) {
        targetX = 180;
        colArr = col0;
      } else if (col1Types.includes(node.type)) {
        targetX = 480;
        colArr = col1;
      } else if (
        col2Types.includes(node.type) ||
        (!col0Types.includes(node.type) &&
          !col1Types.includes(node.type) &&
          !col3Types.includes(node.type))
      ) {
        targetX = 520;
        colArr = col2;
      } else if (col3Types.includes(node.type)) {
        targetX = 900;
        colArr = col3;
      }

      const idx = colArr.findIndex((n) => n.id === node.id);
      const targetY = startY + (idx >= 0 ? idx : 0) * gapY;

      return { ...node, x: targetX, y: targetY };
    });

    setNodes(newNodes);
    recordSnapshot(newNodes, connections);
    triggerToast('Nodes auto-aligned into clean grid flow structure!');
  };

  // Connecting wire active dragging state
  const [connectingFromId, setConnectingFromId] = useState<string | null>(null);
  const [mouseCanvasPos, setMouseCanvasPos] = useState({ x: 0, y: 0 });

  // Context menu state
  const [contextMenu, setContextMenu] = useState<{
    nodeId: string;
    x: number;
    y: number;
  } | null>(null);

  // Variable selector dropdown inside right inspector prompt input
  const [showVariableDropdown, setShowVariableDropdown] = useState(false);

  // Right Inspector Sidebar Tab State ('settings' | 'logs')
  const [rightSidebarTab, setRightSidebarTab] = useState<'settings' | 'logs'>('settings');
  const [logFilterLevel, setLogFilterLevel] = useState<'ALL' | 'INPUTS' | 'OUTPUTS' | 'TRACES'>('ALL');
  const [isRerunningNode, setIsRerunningNode] = useState(false);

  // Execution logs map for nodes
  interface ExecutionTraceItem {
    id: string;
    timestamp: string;
    level: 'info' | 'success' | 'warn' | 'error';
    message: string;
  }

  interface NodeExecutionLogState {
    status: 'SUCCESS' | 'RUNNING' | 'ERROR' | 'IDLE';
    latencyMs: number;
    tokensUsed: number;
    costUsd: number;
    executedAt: string;
    inputPayload: any;
    outputPayload: any;
    traces: ExecutionTraceItem[];
  }

  const [nodeLogsMap, setNodeLogsMap] = useState<Record<string, NodeExecutionLogState>>({
    'llm-0': {
      status: 'SUCCESS',
      latencyMs: 1240,
      tokensUsed: 384,
      costUsd: 0.00076,
      executedAt: '15:30:22',
      inputPayload: {
        provider: 'openai',
        model: 'GPT-4o Mini',
        temperature: 0.7,
        instructions: 'Extract key action items and summarize main points cleanly.',
        promptText: 'User Message: Input = "Review quarterly summary documents and highlight critical targets."',
        injectedVariables: {
          Input: 'Review quarterly summary documents and highlight critical targets.',
          'Files(documents)': ['Q3_Quarterly_Report.pdf', 'Financial_Projections.xlsx'],
        },
      },
      outputPayload: {
        status: 200,
        statusText: 'OK',
        modelResponse:
          'Here is the summary of action items:\n1. Increase Q3 acquisition by 18%\n2. Finalize AI Studio agent pipeline integration\n3. Conduct load testing on Cloud Run instance',
        usage: {
          promptTokens: 210,
          completionTokens: 174,
          totalTokens: 384,
          estimatedCostUsd: 0.00076,
        },
      },
      traces: [
        { id: 't1', timestamp: '15:30:22.012', level: 'info', message: '[INFO] Inbound payload received from upstream Input node (in-0)' },
        { id: 't2', timestamp: '15:30:22.045', level: 'info', message: '[DOCS] Attached document context from Files(documents) [2 files loaded]' },
        { id: 't3', timestamp: '15:30:22.180', level: 'info', message: '[RUN] Dispatched API request to OpenAI (GPT-4o Mini, temp=0.7)' },
        { id: 't4', timestamp: '15:30:23.320', level: 'success', message: '[OK] Stream completion finished (200 OK — 384 tokens total)' },
        { id: 't5', timestamp: '15:30:23.340', level: 'info', message: '[OUT] Output payload routed to downstream node: Output (out-0)' },
      ],
    },
    'out-0': {
      status: 'SUCCESS',
      latencyMs: 42,
      tokensUsed: 0,
      costUsd: 0.0,
      executedAt: '15:30:23',
      inputPayload: {
        sourceNode: 'llm-0',
        data: 'Here is the summary of action items:\n1. Increase Q3 acquisition by 18%\n2. Finalize AI Studio agent pipeline integration\n3. Conduct load testing on Cloud Run instance',
      },
      outputPayload: {
        renderedView: 'Markdown formatted response displayed to user in output container',
        status: 'COMPLETED',
      },
      traces: [
        { id: 't10', timestamp: '15:30:23.342', level: 'info', message: '[IN] Output node received string payload from Agent LLM' },
        { id: 't11', timestamp: '15:30:23.384', level: 'success', message: '[OK] Rendered final output in UI preview container' },
      ],
    },
    'in-0': {
      status: 'SUCCESS',
      latencyMs: 15,
      tokensUsed: 0,
      costUsd: 0.0,
      executedAt: '15:30:22',
      inputPayload: {
        userInput: 'Review quarterly summary documents and highlight critical targets.',
      },
      outputPayload: {
        stringPayload: 'Review quarterly summary documents and highlight critical targets.',
      },
      traces: [
        { id: 't20', timestamp: '15:30:22.000', level: 'info', message: '[EXEC] User input string captured from trigger panel' },
        { id: 't21', timestamp: '15:30:22.010', level: 'success', message: '[OK] User input validated and passed to downstream connected nodes' },
      ],
    },
  });

  const handleRerunSingleNode = (nodeId: string) => {
    setIsRerunningNode(true);
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    setNodeLogsMap((prev) => ({
      ...prev,
      [nodeId]: {
        ...(prev[nodeId] || {
          latencyMs: 850,
          tokensUsed: 250,
          costUsd: 0.0005,
          executedAt: timeStr,
          inputPayload: { prompt: 'Re-running agent execution...' },
          outputPayload: { status: 'Processing...' },
          traces: [],
        }),
        status: 'RUNNING',
        executedAt: timeStr,
        traces: [
          { id: Date.now().toString(), timestamp: `${timeStr}.001`, level: 'info', message: '[RETRY] Initiated node re-execution' },
        ],
      },
    }));

    setTimeout(() => {
      setIsRerunningNode(false);
      const finishTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const targetNode = nodes.find((n) => n.id === nodeId);

      setNodeLogsMap((prev) => ({
        ...prev,
        [nodeId]: {
          status: 'SUCCESS',
          latencyMs: Math.floor(Math.random() * 500) + 750,
          tokensUsed: (targetNode?.instructions?.length || 20) * 8 + 150,
          costUsd: 0.00065,
          executedAt: finishTime,
          inputPayload: {
            nodeTitle: targetNode?.title || 'Agent',
            provider: targetNode?.provider || 'openai',
            model: targetNode?.model || 'GPT-4o Mini',
            temperature: targetNode?.temperature ?? 0.7,
            instructions: targetNode?.instructions || 'Standard directives',
            promptText: targetNode?.promptText || 'Executing prompt query',
          },
          outputPayload: {
            status: 200,
            statusText: 'OK',
            modelResponse: targetNode?.outputContent || 'Node execution finished cleanly with verified outputs.',
            timestamp: finishTime,
          },
          traces: [
            { id: 'tr1', timestamp: `${finishTime}.010`, level: 'info', message: '[EXEC] Inbound data payload received' },
            { id: 'tr2', timestamp: `${finishTime}.120`, level: 'info', message: `[RUN] Dispatched prompt to ${targetNode?.model || 'GPT-4o Mini'}` },
            { id: 'tr3', timestamp: `${finishTime}.680`, level: 'success', message: '[OK] Received streaming completion (200 OK)' },
            { id: 'tr4', timestamp: `${finishTime}.710`, level: 'info', message: '[OUT] Output routed to connected downstream nodes' },
          ],
        },
      }));
      triggerToast(`Re-execution of ${targetNode?.title || 'Node'} completed!`);
    }, 1000);
  };

  // Execution simulation
  const [isRunning, setIsRunning] = useState(false);

  // Dragging Node Logic
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setSelectedNodeId(nodeId);
    setIsRightInspectorOpen(true);
    setDraggingNodeId(nodeId);
    const node = nodes.find((n) => n.id === nodeId);
    if (node) {
      dragOffsetRef.current = {
        x: e.clientX / (zoomLevel / 100) - node.x,
        y: e.clientY / (zoomLevel / 100) - node.y,
      };
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - panOffset.x) / (zoomLevel / 100);
    const y = (e.clientY - rect.top - panOffset.y) / (zoomLevel / 100);
    setMouseCanvasPos({ x, y });

    if (draggingNodeId) {
      const newX = e.clientX / (zoomLevel / 100) - dragOffsetRef.current.x;
      const newY = e.clientY / (zoomLevel / 100) - dragOffsetRef.current.y;
      setNodes((prev) =>
        prev.map((node) =>
          node.id === draggingNodeId ? { ...node, x: newX, y: newY } : node
        )
      );
    } else if (isPanning) {
      setPanOffset({
        x: e.clientX - panStartRef.current.x,
        y: e.clientY - panStartRef.current.y,
      });
    }
  };

  const handleCanvasMouseUp = () => {
    if (draggingNodeId) {
      recordSnapshot(nodes, connections);
    }
    setDraggingNodeId(null);
    setIsPanning(false);
    if (connectingFromId) {
      setConnectingFromId(null);
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (contextMenu) setContextMenu(null);
    if (isPanToolActive || e.button === 1 || e.spaceKey) {
      setIsPanning(true);
      panStartRef.current = {
        x: e.clientX - panOffset.x,
        y: e.clientY - panOffset.y,
      };
    } else {
      setSelectedNodeId(null);
    }
  };

  // Add new node onto canvas
  const handleAddNode = (type: CanvasNode['type'], title: string) => {
    const newId = `${type}-${Date.now()}`;
    const newNode: CanvasNode = {
      id: newId,
      nodeCode: `${type.slice(0, 3)}-${nodes.length}`,
      title: title,
      type: type,
      x: Math.max(100, 300 + nodes.length * 40 - panOffset.x),
      y: Math.max(100, 200 + (nodes.length % 3) * 60 - panOffset.y),
      width: type === 'agent' ? 310 : 280,
      provider: 'openai',
      model: 'GPT-4o Mini',
      instructions: type === 'agent' ? 'You are a helpful assistant.' : '',
      promptText: '',
      timeMetric: '0.00 sec',
      tokenMetric: 0,
      outputContent: type === 'output' ? 'Workflow output will appear here...' : undefined,
      interfaceType: type === 'output' ? 'Form' : undefined,
      inputText: type === 'input' ? 'Sample input string...' : undefined,
    };
    const nextNodes = [...nodes, newNode];
    setNodes(nextNodes);
    recordSnapshot(nextNodes, connections);
    setSelectedNodeId(newId);
    setIsRightInspectorOpen(true);
    triggerToast(`Added ${title} node`);
  };

  // Run Flow Simulation
  const handleRunFlow = () => {
    setIsRunning(true);
    triggerToast('Executing agent flow...');
    
    // Find output node and update
    setTimeout(() => {
      setIsRunning(false);
      setNodes((prev) =>
        prev.map((node) => {
          if (node.type === 'agent') {
            return {
              ...node,
              timeMetric: '1.42 sec',
              tokenMetric: node.tokenMetric + 15,
            };
          }
          if (node.type === 'output') {
            const inputNode = prev.find((n) => n.type === 'input');
            const agentNode = prev.find((n) => n.type === 'agent');
            return {
              ...node,
              outputContent: `[Execution Complete - ${agentNode?.model || 'GPT-4o'}]\n\nProcessed query: "${
                inputNode?.inputText || 'What are you capable of?'
              }"\n\nResult:\n1. Analysis: Successfully extracted key metrics from attached documents.\n2. Risk Assessment: Moderate risk profile.\n3. Recommendation: Approve with standard terms.`,
            };
          }
          return node;
        })
      );
      triggerToast('Flow executed successfully!');
    }, 1100);
  };

  const handleLoadModelPipeline = () => {
    const modelNodes: CanvasNode[] = [
      {
        id: 'model-ds-1',
        nodeCode: 'ds-1',
        title: '1. Agent Knowledge Ingestion',
        type: 'model_dataset',
        x: 60,
        y: 120,
        width: 300,
        provider: 'meta',
        model: 'Financial Knowledge Base',
        instructions: 'Knowledge Source: SharePoint Docs & Financial PDFs',
        promptText: 'Vector Embeddings: text-embedding-3-small',
        timeMetric: '0.84 sec',
        tokenMetric: 1200000,
        showStickyNote: true,
        stickyNoteText: 'Ingested 1.2M tokens (SharePoint & Drive PDFs)',
      },
      {
        id: 'model-hp-2',
        nodeCode: 'hp-2',
        title: '2. Agent System Guidelines',
        type: 'model_hyperparams',
        x: 400,
        y: 120,
        width: 310,
        provider: 'meta',
        model: 'Llama 3.1 8B (Agent)',
        instructions: 'Agent Temp: 0.2 | Top-P: 0.95 | System Rules: 14',
        promptText: 'Memory Context Window: 8,192',
        timeMetric: '1.20 sec',
        tokenMetric: 45000,
      },
      {
        id: 'model-tr-3',
        nodeCode: 'tr-3',
        title: '3. Agent Performance Testing',
        type: 'model_training',
        x: 750,
        y: 120,
        width: 310,
        provider: 'meta',
        model: 'Agent Test Run v1.2',
        instructions: 'Test Run Latency: 0.85s | Eval Score: 98.4%',
        promptText: 'Workflow state: successfully compiled',
        timeMetric: '42 min',
        tokenMetric: 890000,
      },
      {
        id: 'model-rt-4',
        nodeCode: 'rt-4',
        title: '4. Agent Safety & Guardrails',
        type: 'model_redteam',
        x: 1100,
        y: 120,
        width: 300,
        provider: 'google',
        model: 'Agent Safety Guardrails v2.4',
        instructions: 'Prompt Injection Resistance: 99.8% | Hallucination Guard: 99.9%',
        promptText: '500 Automated Guardrail Probes',
        timeMetric: '2.10 sec',
        tokenMetric: 12500,
      },
      {
        id: 'model-ep-5',
        nodeCode: 'ep-5',
        title: '5. Agent Deployment Gateway',
        type: 'model_launch',
        x: 1440,
        y: 120,
        width: 310,
        provider: 'meta',
        model: 'Agent Host Platform',
        instructions: 'Server Status: ACTIVE | API Gateway Secured',
        promptText: 'Webhook: https://api.aistudio.build/v1/agents/risk-assessment/trigger',
        timeMetric: '38ms avg',
        tokenMetric: 142000,
      },
      {
        id: 'model-tm-6',
        nodeCode: 'tm-6',
        title: '6. Agent Analytics & Logs',
        type: 'model_telemetry',
        x: 1790,
        y: 120,
        width: 310,
        provider: 'meta',
        model: 'Agent Activity Monitor',
        instructions: 'Activity: 2,410 invocations • Avg Response: 1.12s',
        promptText: 'Logs Status: 0 critical runtime exceptions',
        timeMetric: 'Live Stream',
        tokenMetric: 2410000,
      },
    ];

    const modelConnections: Connection[] = [
      { id: 'c-1-2', fromNodeId: 'model-ds-1', toNodeId: 'model-hp-2' },
      { id: 'c-2-3', fromNodeId: 'model-hp-2', toNodeId: 'model-tr-3' },
      { id: 'c-3-4', fromNodeId: 'model-tr-3', toNodeId: 'model-rt-4' },
      { id: 'c-4-5', fromNodeId: 'model-rt-4', toNodeId: 'model-ep-5' },
      { id: 'c-5-6', fromNodeId: 'model-ep-5', toNodeId: 'model-tm-6' },
    ];

    setNodes(modelNodes);
    setConnections(modelConnections);
    recordSnapshot(modelNodes, modelConnections);
    triggerToast('Loaded AI Agent Workflow Pipeline!');
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const handleDuplicateNode = (nodeId: string) => {
    const src = nodes.find((n) => n.id === nodeId);
    if (!src) return;
    const dup: CanvasNode = {
      ...src,
      id: `node-${Date.now()}`,
      nodeCode: `${src.nodeCode}-copy`,
      title: `${src.title} (Copy)`,
      x: src.x + 40,
      y: src.y + 40,
    };
    const nextNodes = [...nodes, dup];
    setNodes(nextNodes);
    recordSnapshot(nextNodes, connections);
    setContextMenu(null);
    triggerToast(`Duplicated ${src.title}`);
  };

  const handleDeleteNode = (nodeId: string) => {
    const nextNodes = nodes.filter((n) => n.id !== nodeId);
    const nextConns = connections.filter(
      (c) => c.fromNodeId !== nodeId && c.toNodeId !== nodeId
    );
    setNodes(nextNodes);
    setConnections(nextConns);
    recordSnapshot(nextNodes, nextConns);
    if (selectedNodeId === nodeId) setSelectedNodeId(null);
    setContextMenu(null);
    triggerToast('Node deleted');
  };

  // Selected node for right inspector
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Calculate handle connection positions
  const getNodeHandlePos = (node: CanvasNode, isOutputHandle: boolean) => {
    const handleY = node.y + 110;
    const handleX = isOutputHandle ? node.x + node.width : node.x;
    return { x: handleX, y: handleY };
  };

  // Provider options with Iconify logos
  const aiProviders = [
    { id: 'openai', label: 'OpenAI', icon: 'simple-icons:openai', desc: 'AI provider for OpenAI' },
    { id: 'anthropic', label: 'Anthropic', icon: 'simple-icons:anthropic', desc: 'AI provider for Anthropic' },
    { id: 'camry', label: 'Camry AI', icon: 'ph:cpu', desc: 'AI provider for CAMRY' },
    { id: 'meta', label: 'Meta Llama', icon: 'simple-icons:meta', desc: 'AI provider for Meta' },
    { id: 'xai', label: 'xAI Grok', icon: 'simple-icons:xai', desc: 'AI provider for xAI' },
    { id: 'mistral', label: 'Mistral AI', icon: 'simple-icons:mistral', desc: 'AI provider for Mistral' },
    { id: 'perplexity', label: 'Perplexity', icon: 'simple-icons:perplexity', desc: 'AI provider for Perplexity' },
    { id: 'togetherai', label: 'Together AI', icon: 'simple-icons:togetherai', desc: 'AI provider for TogetherAI' },
    { id: 'cerebras', label: 'Cerebras', icon: 'simple-icons:cerebras', desc: 'AI provider for Cerebras' },
  ];

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f8fafc] text-gray-900 font-inter overflow-hidden select-none">
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <header className="h-12 bg-white border-b border-gray-200/90 px-3.5 flex items-center justify-between z-30 shrink-0 gap-2">
        {/* Left: Back + Stack Logo + Editable Title */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onBack}
            title="Back to Dashboard"
            className="flex items-center gap-1 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer p-1 rounded-md hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Logo Symbol */}
          <div className="w-6 h-6 rounded-md bg-black text-white font-mono font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">
            &
          </div>

          {/* Breadcrumb Path */}
          <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium font-poppins whitespace-nowrap">
            <span className="font-bold text-gray-900 flex items-center gap-1 font-poppins">
              <Bot className="w-3.5 h-3.5 text-[#0C0A09]" />
              Camry Agent Workspace
            </span>
            <span className="text-gray-300">/</span>

            {isEditingTitle ? (
              <input
                type="text"
                autoFocus
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                className="font-semibold text-gray-900 bg-white px-2 py-0.5 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black text-xs"
              />
            ) : (
              <button
                onClick={() => setIsEditingTitle(true)}
                className="font-semibold text-gray-900 flex items-center gap-1.5 bg-gray-50 hover:bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200/80 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{projectTitle}</span>
                <Pencil className="w-3 h-3 text-gray-400" />
              </button>
            )}
          </div>
        </div>

        {/* Center: Tabs */}
        <div className="hidden lg:flex items-center bg-gray-100/90 p-0.5 rounded-lg border border-gray-200/60 font-poppins text-xs font-semibold shrink-0">
          {(['Workflow', 'Export', 'Analytics'] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-gray-900 shadow-2xs font-bold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Author Badge */}
          <div
            title="edrobashenko@stack-ai.com"
            className="w-6 h-6 rounded-full bg-emerald-700 text-white font-bold text-[11px] font-poppins flex items-center justify-center shrink-0 shadow-2xs cursor-pointer"
          >
            E
          </div>

          {/* Share */}
          <button
            onClick={() => setIsShareModalOpen(true)}
            title="Share Workflow"
            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 stroke-[1.75]" />
          </button>

          {/* Save Version */}
          <button
            onClick={() => triggerToast('Workflow snapshot saved!')}
            title="Save Version"
            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <Bookmark className="w-4 h-4 stroke-[1.75]" />
          </button>

          {/* Live Status Switch */}
          <button
            onClick={() => {
              setIsLive(!isLive);
              triggerToast(isLive ? 'Workflow turned Off' : 'Workflow turned On (Live)');
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              isLive
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold'
                : 'bg-gray-50 text-gray-500 border-gray-200'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLive ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
              }`}
            />
            <span>{isLive ? 'On' : 'Off'}</span>
          </button>

          {/* Auto-Align Button */}
          <button
            onClick={handleAutoAlign}
            title="Auto-Align Nodes into Grid Flow"
            className="flex items-center gap-1.5 px-2 py-1 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-semibold text-gray-800 transition-all shadow-2xs font-poppins cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-gray-700" />
            <span className="hidden xl:inline">Auto-Align</span>
          </button>

          {/* Run Button */}
          <button
            onClick={handleRunFlow}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-semibold text-gray-800 transition-all shadow-2xs font-poppins cursor-pointer active:scale-95 disabled:opacity-60 whitespace-nowrap"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isRunning ? 'animate-spin text-amber-500' : ''}`} />
            <span>{isRunning ? 'Running...' : 'Run'}</span>
          </button>

          {/* Publish Button & Popover matching Screenshot 7 */}
          <div className="relative">
            <button
              onClick={() => setIsPublishPopoverOpen(!isPublishPopoverOpen)}
              className="flex items-center gap-1 px-3 py-1.5 bg-black hover:bg-gray-800 text-white rounded-lg text-xs font-semibold transition-all shadow-xs font-poppins cursor-pointer"
            >
              <span>{isPublished ? 'Published' : 'Publish'}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {isPublishPopoverOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-gray-200 rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150 font-inter">
                <div className="text-[11px] font-semibold text-gray-500 font-poppins mb-2">
                  {isPublished ? 'Published to Production' : 'Not yet been published'}
                </div>

                <div className="space-y-1 mb-3">
                  <button
                    onClick={() => {
                      triggerToast('Description prompt opened');
                    }}
                    className="w-full text-left px-2 py-1.5 text-xs text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Plus className="w-3.5 h-3.5 text-gray-500" />
                    <span>Add description</span>
                  </button>

                  <button
                    onClick={() => {
                      triggerToast('Reviewing version changes...');
                    }}
                    className="w-full text-left px-2 py-1.5 text-xs text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-gray-500" />
                    <span>Review the changes</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsPublishing(true);
                    setIsPublishPopoverOpen(false);
                    setTimeout(() => {
                      setIsPublishing(false);
                      setIsPublished(true);
                      setShowPublishedToast(true);
                    }, 500);
                  }}
                  className="w-full py-2 bg-black hover:bg-gray-800 text-white font-poppins font-bold text-xs rounded-xl transition-all shadow-xs cursor-pointer text-center"
                >
                  {isPublishing ? 'Publishing...' : 'Publish Version'}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. MAIN WORKSPACE CONTENT */}
      <div className="flex flex-1 h-[calc(100vh-48px)] relative overflow-hidden">
        {/* Left Vertical Node Tools Bar */}
        <aside className="w-11 bg-white border-r border-gray-200/80 flex flex-col items-center justify-between py-3 z-30 shrink-0">
          <div className="flex flex-col items-center gap-3.5">
            <button
              onClick={() => {
                setIsLeftDrawerOpen(!isLeftDrawerOpen || leftDrawerTab !== 'search');
                setLeftDrawerTab('search');
              }}
              title="Search & Add Nodes"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isLeftDrawerOpen && leftDrawerTab === 'search'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Search className="w-4 h-4 stroke-[2]" />
            </button>

            <button
              onClick={() => {
                setIsLeftDrawerOpen(!isLeftDrawerOpen || leftDrawerTab !== 'upload');
                setLeftDrawerTab('upload');
              }}
              title="Upload Files & Knowledge Bases"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isLeftDrawerOpen && leftDrawerTab === 'upload'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Upload className="w-4 h-4 stroke-[2]" />
            </button>

            <button
              onClick={() => {
                setIsLeftDrawerOpen(!isLeftDrawerOpen || leftDrawerTab !== 'triggers');
                setLeftDrawerTab('triggers');
              }}
              title="Triggers & Webhooks"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isLeftDrawerOpen && leftDrawerTab === 'triggers'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Zap className="w-4 h-4 stroke-[2]" />
            </button>

            <button
              onClick={() => {
                setIsLeftDrawerOpen(!isLeftDrawerOpen || leftDrawerTab !== 'code');
                setLeftDrawerTab('code');
              }}
              title="AI Agents & LLM Models"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isLeftDrawerOpen && leftDrawerTab === 'code'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Code className="w-4 h-4 stroke-[2]" />
            </button>

            <button
              onClick={() => {
                setIsLeftDrawerOpen(!isLeftDrawerOpen || leftDrawerTab !== 'tools');
                setLeftDrawerTab('tools');
              }}
              title="Integrations & Tools"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isLeftDrawerOpen && leftDrawerTab === 'tools'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Wrench className="w-4 h-4 stroke-[2]" />
            </button>

            <button
              onClick={() => {
                setIsLeftDrawerOpen(!isLeftDrawerOpen || leftDrawerTab !== 'voice');
                setLeftDrawerTab('voice');
              }}
              title="Voice Config & Speech AI"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isLeftDrawerOpen && leftDrawerTab === 'voice'
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Mic className="w-4 h-4 stroke-[2]" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => triggerToast('Opening documentation & guides...')}
              title="Help & Documentation"
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </aside>

        {/* SLIDE-OUT LEFT NODE PALETTE DRAWER matching Screenshots 3, 4, 5 */}
        {isLeftDrawerOpen && (
          <div className="w-64 bg-white border-r border-gray-200/90 flex flex-col z-20 shadow-lg animate-in slide-in-from-left duration-200 shrink-0 font-inter">
            {/* Drawer Header with Search */}
            <div className="p-3 border-b border-gray-100 flex items-center justify-between gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search nodes..."
                  value={nodeSearchQuery}
                  onChange={(e) => setNodeSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-black font-inter placeholder-gray-400"
                />
              </div>
              <button
                onClick={() => setIsLeftDrawerOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-md hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Accordion Node Categories or Tab Specific UI */}
            <div className="flex-1 overflow-y-auto p-2 space-y-3 text-xs">
              {leftDrawerTab === 'search' && (
                <>
                  {/* INPUTS Category */}
                  <div>
                    <div className="flex items-center justify-between px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                      <div className="flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5 text-gray-500" />
                        <span>Inputs</span>
                      </div>
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                    <div className="mt-1 space-y-1">
                      {[
                        { type: 'input' as const, title: 'Input', desc: 'Allow users to input text' },
                        { type: 'files' as const, title: 'Files', desc: 'Enables user to upload Files (PDF, Word, Excel)' },
                        { type: 'trigger' as const, title: 'Trigger', desc: 'Webhook or event trigger' },
                        { type: 'url' as const, title: 'URL', desc: 'Crawl web URL content' },
                      ].map((item) => (
                        <button
                          key={item.title}
                          onClick={() => handleAddNode(item.type, item.title)}
                          className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100/80 transition-colors text-left group cursor-pointer border border-transparent hover:border-gray-200"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Pencil className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                            <span className="font-semibold text-gray-800 font-poppins truncate">
                              {item.title}
                            </span>
                          </div>
                          <Layers className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* OUTPUTS Category */}
                  <div>
                    <div className="flex items-center justify-between px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-gray-500" />
                        <span>Outputs</span>
                      </div>
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                    <div className="mt-1 space-y-1">
                      <button
                        onClick={() => handleAddNode('output', 'Output')}
                        className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100/80 transition-colors text-left group cursor-pointer border border-transparent hover:border-gray-200"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="font-semibold text-gray-800 font-poppins truncate">
                            Output
                          </span>
                        </div>
                        <Layers className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700 shrink-0" />
                      </button>
                    </div>
                  </div>

                  {/* CORE NODES Category */}
                  <div>
                    <div className="flex items-center justify-between px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                      <div className="flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-gray-500" />
                        <span>Core Nodes</span>
                      </div>
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                    <div className="mt-1 space-y-1">
                      {[
                        { type: 'agent' as const, title: 'AI Agent', icon: 'simple-icons:openai' },
                        { type: 'knowledge' as const, title: 'Knowledge Base', icon: 'lucide:database' },
                      ].map((item) => (
                        <button
                          key={item.title}
                          onClick={() => handleAddNode(item.type, item.title)}
                          className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100/80 transition-colors text-left group cursor-pointer border border-transparent hover:border-gray-200"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Icon icon={item.icon} className="w-4 h-4 text-gray-800 shrink-0" />
                            <span className="font-semibold text-gray-800 font-poppins truncate">
                              {item.title}
                            </span>
                          </div>
                          <Layers className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {leftDrawerTab === 'upload' && (
                <div className="space-y-3">
                  <div className="px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                    Document & Knowledge Base
                  </div>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => handleAddNode('files', 'Files')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Upload className="w-4 h-4 text-emerald-600" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">Files Node</div>
                          <div className="text-[10px] text-gray-500">PDF, Word, Excel, CSV</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>

                    <button
                      onClick={() => handleAddNode('knowledge', 'Knowledge Base')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-blue-600" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">Knowledge Base</div>
                          <div className="text-[10px] text-gray-500">Vector Search RAG Index</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>

                  {/* Inline File Drag and Drop Box */}
                  <div className="p-3 bg-white border border-dashed border-gray-300 rounded-xl text-center space-y-2 mt-4">
                    <Upload className="w-5 h-5 text-gray-400 mx-auto" />
                    <div className="text-xs font-semibold text-gray-800">Drop files to index</div>
                    <p className="text-[10px] text-gray-500">Automated vector embeddings for RAG</p>
                    <label className="inline-block px-3 py-1 bg-black text-white text-[10px] font-semibold rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">
                      Browse Files
                      <input type="file" multiple className="hidden" onChange={() => triggerToast('Files uploaded and vector indexed!')} />
                    </label>
                  </div>
                </div>
              )}

              {leftDrawerTab === 'triggers' && (
                <div className="space-y-3">
                  <div className="px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                    Event Triggers & Ingress
                  </div>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => handleAddNode('trigger', 'Webhook Trigger')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">Webhook Endpoint</div>
                          <div className="text-[10px] text-gray-500">HTTP POST Event Ingress</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>

                    <button
                      onClick={() => handleAddNode('input', 'User Input')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-purple-600" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">User Input</div>
                          <div className="text-[10px] text-gray-500">Prompt / Chat Query</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>

                  {/* Webhook Test Panel */}
                  <div className="p-3 bg-gray-900 text-white rounded-xl space-y-2 mt-4 font-mono text-[10px]">
                    <div className="flex items-center justify-between font-poppins text-[11px] text-gray-300">
                      <span>Webhook URL</span>
                      <span className="text-emerald-400 font-semibold">Active</span>
                    </div>
                    <div className="truncate text-gray-400 bg-gray-800 p-1.5 rounded-md">
                      https://api.aistudio.build/v1/hook/928f
                    </div>
                    <button
                      onClick={() => triggerToast('Webhook URL copied to clipboard!')}
                      className="w-full py-1 bg-white/10 hover:bg-white/20 text-white text-[10px] font-semibold font-poppins rounded-lg transition-colors cursor-pointer"
                    >
                      Copy Webhook URL
                    </button>
                  </div>
                </div>
              )}

              {leftDrawerTab === 'code' && (
                <div className="space-y-3">
                  <div className="px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                    AI Agent & LLM Engines
                  </div>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => handleAddNode('agent', 'OpenAI GPT-5 Agent')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Icon icon="simple-icons:openai" className="w-4 h-4 text-gray-900" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">OpenAI GPT-5</div>
                          <div className="text-[10px] text-gray-500">High Reasoning Model</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>

                    <button
                      onClick={() => handleAddNode('agent', 'Claude 3.5 Sonnet Agent')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Icon icon="simple-icons:anthropic" className="w-4 h-4 text-amber-700" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">Claude 3.5 Sonnet</div>
                          <div className="text-[10px] text-gray-500">Coding & Analysis</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>

                    <button
                      onClick={() => handleAddNode('agent', 'Camry AI 3.5 Agent')}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Icon icon="ph:robot" className="w-4 h-4 text-[#57534E]" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">Camry AI 3.5</div>
                          <div className="text-[10px] text-gray-500">Autonomous Agent Core</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              )}

              {leftDrawerTab === 'tools' && (
                <div className="space-y-3">
                  <div className="px-2 py-1 text-gray-500 font-semibold text-[11px] font-poppins uppercase tracking-wider">
                    Integrations & Tool Providers
                  </div>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => {
                        setInspectorToolTitle('Send Email (Gmail)');
                        setInspectorToolType('tool');
                        setIsToolInspectorOpen(true);
                      }}
                      className="w-full p-2.5 bg-gray-50 hover:bg-gray-100/80 border border-gray-200 rounded-xl text-left flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-emerald-600" />
                        <div>
                          <div className="font-bold text-gray-900 font-poppins">Send Email (Gmail)</div>
                          <div className="text-[10px] text-gray-500">Google Workspace OAuth</div>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>

                    <button
                      onClick={() => {
                        setTargetNodeForModal('llm-0');
                        setIsToolsModalOpen(true);
                      }}
                      className="w-full p-2.5 bg-black hover:bg-gray-800 text-white rounded-xl font-bold font-poppins text-xs transition-colors cursor-pointer text-center flex items-center justify-center gap-2 shadow-2xs mt-2"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>Browse All Tool Providers</span>
                    </button>
                  </div>
                </div>
              )}

              {leftDrawerTab === 'voice' && (
                <div className="space-y-4 p-1">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2.5">
                    <div className="p-2 rounded-xl bg-gray-100 text-gray-900 border border-gray-200">
                      <Mic className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-poppins font-bold text-xs text-gray-900">Voice Configuration</h4>
                      <p className="text-[10px] text-gray-500">Speech AI & Persona Settings</p>
                    </div>
                  </div>

                  {/* Voice Engine Provider */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-800 font-poppins">Voice Synthesis Engine</label>
                    <select className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-poppins font-medium focus:outline-none focus:ring-1 focus:ring-black">
                      <option value="elevenlabs">ElevenLabs Turbo v2.5</option>
                      <option value="openai">OpenAI Realtime Speech (GPT-4o)</option>
                      <option value="deepgram">Deepgram Aura Realtime</option>
                      <option value="playht">PlayHT 2.0 Ultra</option>
                    </select>
                  </div>

                  {/* Voice Persona Selection */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-800 font-poppins">Voice Persona</label>
                    <select className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-poppins font-medium focus:outline-none focus:ring-1 focus:ring-black">
                      <option value="rachel">Rachel — Warm & Conversational</option>
                      <option value="adam">Adam — Deep & Authoritative</option>
                      <option value="domi">Domi — Friendly Support</option>
                      <option value="nova">Nova — Energetic AI Assistant</option>
                      <option value="alloy">Alloy — Neutral Professional</option>
                    </select>
                  </div>

                  {/* Voice Parameters */}
                  <div className="space-y-3 pt-1">
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold text-gray-800 font-poppins">
                        <span>Speaking Speed</span>
                        <span className="font-mono text-gray-600">1.0x</span>
                      </div>
                      <input type="range" min="0.5" max="2.0" step="0.1" defaultValue="1.0" className="w-full accent-black cursor-pointer" />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-semibold text-gray-800 font-poppins">
                        <span>Voice Pitch</span>
                        <span className="font-mono text-gray-600">1.0x</span>
                      </div>
                      <input type="range" min="0.8" max="1.2" step="0.05" defaultValue="1.0" className="w-full accent-black cursor-pointer" />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-semibold text-gray-800 font-poppins">
                        <span>Stability</span>
                        <span className="font-mono text-gray-600">65%</span>
                      </div>
                      <input type="range" min="0" max="100" defaultValue="65" className="w-full accent-black cursor-pointer" />
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="space-y-2 pt-2 border-t border-gray-100 text-[11px] font-inter">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="font-medium text-gray-800">Voice Activity Detection (VAD)</span>
                      <input type="checkbox" defaultChecked className="rounded accent-black cursor-pointer" />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="font-medium text-gray-800">Interruptible Playback</span>
                      <input type="checkbox" defaultChecked className="rounded accent-black cursor-pointer" />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="font-medium text-gray-800">Noise Suppression Filter</span>
                      <input type="checkbox" defaultChecked className="rounded accent-black cursor-pointer" />
                    </label>
                  </div>

                  {/* Test Mic Button */}
                  <button
                    onClick={() => triggerToast('Testing voice response: "Hello! I am Rachel, your AI agent."')}
                    className="w-full py-2.5 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold font-poppins transition-all cursor-pointer shadow-2xs flex items-center justify-center gap-2"
                  >
                    <Mic className="w-3.5 h-3.5 text-amber-300" />
                    <span>Test Voice Persona Output</span>
                  </button>
                </div>
              )}
            </div>

            {/* Left Drawer Footer Status */}
            <div className="p-3 border-t border-gray-100 bg-gray-50/50 text-[11px] text-gray-500 font-poppins flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                System Status
              </span>
              <span className="font-semibold text-gray-800">Operational</span>
            </div>
          </div>
        )}

        {/* 3. WORKFLOW CANVAS OR OTHER MODULE VIEWS */}
        {activeTab === 'Voice Config' ? (
          <VoiceConfigView projectTitle={projectTitle} />
        ) : activeTab === 'Export' ? (
          <ExportInterfaceView />
        ) : activeTab === 'Analytics' ? (
          <AnalyticsView />
        ) : (
          <div
            ref={canvasContainerRef}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onMouseDown={handleCanvasMouseDown}
            className={`flex-1 h-full relative overflow-hidden bg-[#f8fafc] ${
              isPanToolActive ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
            }`}
            style={{
              backgroundImage: `radial-gradient(#cbd5e1 1.2px, transparent 1.2px)`,
              backgroundSize: `${24 * (zoomLevel / 100)}px ${24 * (zoomLevel / 100)}px`,
              backgroundPosition: `${panOffset.x}px ${panOffset.y}px`,
            }}
          >
          {/* Screenshot Flash Overlay Effect */}
          {screenshotFlash && (
            <div className="absolute inset-0 bg-white z-50 animate-ping pointer-events-none" />
          )}

          {/* Empty Canvas Prompt State */}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 p-4">
              <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-3xl p-8 max-w-md w-full text-center shadow-xl space-y-5 animate-in zoom-in-95 duration-200 font-inter">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 border border-gray-200 text-gray-900 flex items-center justify-center mx-auto shadow-2xs font-bold">
                  <Bot className="w-7 h-7 text-[#0C0A09]" />
                </div>
                <div>
                  <h3 className="font-poppins text-lg font-bold text-gray-900">
                    Agent Canvas is Empty
                  </h3>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                    Start building your custom AI agent graph from scratch. Add nodes from the left toolbar or select a quick starter below.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    onClick={() => handleAddNode('input', 'User Input')}
                    className="p-3 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold font-poppins transition-all cursor-pointer shadow-2xs flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Input Node</span>
                  </button>
                  <button
                    onClick={() => handleAddNode('agent', 'AI Agent Node')}
                    className="p-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 rounded-xl text-xs font-bold font-poppins transition-all cursor-pointer shadow-2xs flex items-center justify-center gap-1.5"
                  >
                    <Bot className="w-4 h-4" />
                    <span>Add Agent Node</span>
                  </button>
                </div>
                <button
                  onClick={() => setIsAskAiModalOpen(true)}
                  className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200/80 rounded-xl text-xs font-semibold text-gray-700 font-poppins transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Icon icon="ph:robot" className="w-4 h-4 text-[#57534E]" />
                  <span>Ask CAMRY AI Assistant to Synthesize Workflow</span>
                </button>
              </div>
            </div>
          )}

          {/* CANVAS GRAPH CONTAINER (TRANSFORM PAN / ZOOM) */}
          <div
            style={{
              transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel / 100})`,
              transformOrigin: '0 0',
            }}
            className="absolute inset-0 pointer-events-auto"
          >
            {/* SVG Connecting Wires */}
            <svg className="absolute inset-0 w-[4000px] h-[4000px] pointer-events-none z-0">
              {connections.map((conn) => {
                const fromNode = nodes.find((n) => n.id === conn.fromNodeId);
                const toNode = nodes.find((n) => n.id === conn.toNodeId);
                if (!fromNode || !toNode) return null;

                const start = getNodeHandlePos(fromNode, true);
                const end = getNodeHandlePos(toNode, false);
                const controlX = start.x + Math.abs(end.x - start.x) * 0.5;

                return (
                  <g key={conn.id} className="group pointer-events-auto cursor-pointer">
                    {/* Invisible hover stroke for easy clicking */}
                    <path
                      d={`M ${start.x} ${start.y} C ${controlX} ${start.y}, ${controlX} ${end.y}, ${end.x} ${end.y}`}
                      fill="none"
                      stroke="transparent"
                      strokeWidth="16"
                      onClick={() => {
                        setConnections((prev) => prev.filter((c) => c.id !== conn.id));
                        triggerToast('Disconnected cable');
                      }}
                    />
                    {/* Visible Wire Cable */}
                    <path
                      d={`M ${start.x} ${start.y} C ${controlX} ${start.y}, ${controlX} ${end.y}, ${end.x} ${end.y}`}
                      fill="none"
                      stroke={isRunning ? '#10b981' : '#94a3b8'}
                      strokeWidth="2.5"
                      strokeDasharray={isRunning ? '6,6' : 'none'}
                      className={`transition-colors group-hover:stroke-gray-900 ${
                        isRunning ? 'animate-pulse' : ''
                      }`}
                    />
                    {/* Start and End Cable Handles */}
                    <circle cx={start.x} cy={start.y} r="4" fill="#64748b" stroke="#ffffff" strokeWidth="2" />
                    <circle cx={end.x} cy={end.y} r="4" fill="#64748b" stroke="#ffffff" strokeWidth="2" />
                  </g>
                );
              })}

              {/* Active Wire Dragging from Handle */}
              {connectingFromId && (
                <path
                  d={`M ${getNodeHandlePos(nodes.find((n) => n.id === connectingFromId)!, true).x} ${
                    getNodeHandlePos(nodes.find((n) => n.id === connectingFromId)!, true).y
                  } L ${mouseCanvasPos.x} ${mouseCanvasPos.y}`}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeDasharray="4,4"
                />
              )}
            </svg>

            {/* NODES LAYER */}
            {nodes.map((node) => {
              const isSelected = selectedNodeId === node.id;

              return (
                <div
                  key={node.id}
                  style={{
                    transform: `translate(${node.x}px, ${node.y}px)`,
                    width: `${node.width}px`,
                  }}
                  className={`absolute z-10 bg-white border rounded-2xl shadow-md transition-shadow hover:shadow-xl font-inter select-none ${
                    isSelected
                      ? 'border-black ring-2 ring-black/10'
                      : 'border-gray-200/90'
                  }`}
                >
                  {/* Yellow Sticky Note above node matching Screenshot 1 & 2 */}
                  {node.showStickyNote && (
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#FAFAFA] border border-[#D6D3D1] px-3.5 py-1.5 rounded-xl shadow-xs text-xs font-semibold text-[#292524] flex items-center gap-1.5 whitespace-nowrap font-poppins">
                      <Bot className="w-3.5 h-3.5 text-[#0C0A09]" />
                      <span>{node.stickyNoteText || 'Click "Run" to try it out!'}</span>
                    </div>
                  )}

                  {/* Header Box */}
                  <div
                    onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                    className="px-4 py-2.5 rounded-t-2xl flex items-center justify-between cursor-grab active:cursor-grabbing border-b bg-gray-100 border-gray-200 text-[#0C0A09]"
                  >
                    <div className="flex items-center gap-2">
                      {node.type === 'agent' && (
                        <div className="w-5 h-5 rounded-md bg-black text-white flex items-center justify-center p-1 shrink-0">
                          <Icon icon={`simple-icons:${node.provider || 'openai'}`} className="w-full h-full" />
                        </div>
                      )}
                      <h3
                        className={`font-poppins text-xs font-bold ${
                          node.type === 'agent'
                            ? 'text-[#713f12]'
                            : node.type === 'output'
                            ? 'text-[#065f46]'
                            : node.type === 'files'
                            ? 'text-[#0369a1]'
                            : 'text-gray-800'
                        }`}
                      >
                        {node.title}
                      </h3>
                    </div>

                    {/* Node 3-dots Context Menu Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setContextMenu({
                          nodeId: node.id,
                          x: node.x + node.width - 10,
                          y: node.y + 30,
                        });
                      }}
                      className="p-1 hover:bg-black/5 rounded-md text-gray-500 transition-colors cursor-pointer"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Node Body Content */}
                  <div className="p-3.5 space-y-3">
                    {/* Agent Node specifics */}
                    {node.type === 'agent' && (
                      <>
                        <p className="text-[11px] text-gray-400">OpenAI Agent with tool calling</p>

                        {/* Custom Model selector dropdown matching floating dark style */}
                        <div>
                          <CustomDropdown
                            options={modelOptions}
                            value={node.model}
                            onChange={(newModel) => {
                              setNodes((prev) =>
                                prev.map((n) => (n.id === node.id ? { ...n, model: newModel } : n))
                              );
                              triggerToast(`Model updated to ${newModel}`);
                            }}
                            variant="dark"
                            icon={<Bot className="w-3.5 h-3.5 text-gray-300" />}
                            triggerClassName="w-full bg-gray-100/90 hover:bg-gray-200/80 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-800 font-poppins flex items-center justify-between border border-gray-200/80 transition-all shadow-2xs cursor-pointer"
                          />
                        </div>

                        {/* Interactive Instructions block */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-gray-500 font-poppins uppercase tracking-wider">
                              INSTRUCTIONS
                            </span>
                          </div>
                          <textarea
                            rows={3}
                            value={node.instructions}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNodes((prev) =>
                                prev.map((n) => (n.id === node.id ? { ...n, instructions: val } : n))
                              );
                            }}
                            className="w-full bg-gray-50/90 hover:bg-white focus:bg-white rounded-lg p-2 border border-gray-200 text-[11px] font-mono text-gray-800 leading-snug focus:outline-none focus:ring-1 focus:ring-black transition-all resize-none shadow-2xs"
                            placeholder="You are an AI assistant. 1) Be brief. 2) Be polite. 3) Be helpful."
                          />
                        </div>

                        {/* Interactive Prompt block */}
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-500 font-poppins uppercase tracking-wider">
                            PROMPT
                          </span>
                          <button
                            onClick={() => {
                              setSelectedNodeId('in-0');
                              triggerToast('Focused Input variable source');
                            }}
                            className="w-full flex items-center justify-between bg-gray-100/90 hover:bg-gray-200/80 px-2.5 py-1.5 rounded-lg border border-gray-200 text-[11px] text-gray-800 font-medium font-poppins transition-all cursor-pointer shadow-2xs text-left"
                          >
                            <span className="text-gray-500">User Message:</span>
                            <span className="flex items-center gap-1 font-semibold text-gray-900 bg-white px-2 py-0.5 rounded border border-gray-200 shadow-2xs">
                              <Pencil className="w-3 h-3 text-gray-500" />
                              Input
                            </span>
                          </button>
                        </div>

                        {/* Knowledge Bases section matching Image 2 */}
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-gray-500 font-poppins uppercase tracking-wider">
                              Knowledge Bases
                            </span>
                          </div>

                          {/* Display Attached Knowledge Bases if any */}
                          {node.attachedKnowledgeBases && node.attachedKnowledgeBases.length > 0 && (
                            <div className="space-y-1">
                              {node.attachedKnowledgeBases.map((kb) => (
                                <div
                                  key={kb}
                                  className="flex items-center justify-between p-2 bg-amber-50/70 border border-amber-200/80 rounded-lg text-xs font-semibold text-amber-900 font-poppins shadow-2xs"
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    <Database className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                    <span className="truncate">{kb}</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setNodes((prev) =>
                                        prev.map((n) =>
                                          n.id === node.id
                                            ? {
                                                ...n,
                                                attachedKnowledgeBases: n.attachedKnowledgeBases?.filter(
                                                  (item) => item !== kb
                                                ),
                                              }
                                            : n
                                        )
                                      );
                                      triggerToast(`Removed ${kb}`);
                                    }}
                                    className="text-amber-700 hover:text-red-600 cursor-pointer p-0.5"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          <button
                            onClick={() => {
                              setSelectedNodeId(node.id);
                              setInspectorToolType('knowledge');
                              setInspectorToolTitle('Knowledge Base');
                              setIsToolInspectorOpen(true);
                            }}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200/90 rounded-lg text-xs font-semibold text-gray-700 font-poppins transition-all hover:border-gray-300 cursor-pointer shadow-2xs"
                          >
                            <Database className="w-3.5 h-3.5 text-gray-500" />
                            <span>Add Knowledge Bases</span>
                          </button>
                        </div>

                        {/* Tools section matching Image 2 */}
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-gray-500 font-poppins uppercase tracking-wider">
                              Tools
                            </span>
                          </div>

                          {/* Display Attached Tools with Gmail and Search icons */}
                          {node.attachedTools && node.attachedTools.length > 0 && (
                            <div className="space-y-1">
                              {node.attachedTools.map((tool) => (
                                <div
                                  key={tool}
                                  className="flex items-center justify-between p-2 bg-gray-50/90 border border-gray-200/80 rounded-lg text-xs font-semibold text-gray-800 font-poppins shadow-2xs"
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    {tool.toLowerCase().includes('email') ? (
                                      <Icon icon="logos:google-gmail" className="w-3.5 h-3.5 shrink-0" />
                                    ) : tool.toLowerCase().includes('search') ? (
                                      <Globe className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                                    ) : (
                                      <Wrench className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                                    )}
                                    <span className="truncate">{tool}</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setNodes((prev) =>
                                        prev.map((n) =>
                                          n.id === node.id
                                            ? {
                                                ...n,
                                                attachedTools: n.attachedTools?.filter(
                                                  (item) => item !== tool
                                                ),
                                              }
                                            : n
                                        )
                                      );
                                      triggerToast(`Disabled tool ${tool}`);
                                    }}
                                    className="text-gray-400 hover:text-red-600 cursor-pointer p-0.5"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          <button
                            onClick={() => {
                              setTargetNodeForModal(node.id);
                              setIsToolsModalOpen(true);
                            }}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200/90 rounded-lg text-xs font-semibold text-gray-700 font-poppins transition-all hover:border-gray-300 cursor-pointer shadow-2xs"
                          >
                            <Wrench className="w-3.5 h-3.5 text-gray-500" />
                            <span>Add Tools</span>
                          </button>
                        </div>
                      </>
                    )}

                    {/* Knowledge Base / Tool Node specifics */}
                    {node.type === 'knowledge' && (
                      <div className="space-y-2 font-poppins">
                        <p className="text-[11px] text-gray-400 leading-snug">
                          {node.instructions || 'Search through your knowledge base'}
                        </p>
                        {node.promptText && (
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800 bg-gray-50/90 px-2.5 py-1.5 rounded-lg border border-gray-200/80 shadow-2xs">
                            <Database className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                            <span className="truncate">{node.promptText}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Files Node specifics */}
                    {node.type === 'files' && (
                      <div className="space-y-2.5">
                        <p className="text-[11px] text-gray-400 leading-tight">
                          Enables user to upload Files (PDF, Word, Excel)
                        </p>
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-gray-50 p-2 rounded-lg border border-gray-200 font-poppins">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Exposed as input</span>
                        </div>
                        <div className="text-[11px] text-gray-400 border border-dashed border-gray-200 p-2 rounded-lg text-center font-poppins">
                          No test files uploaded
                        </div>
                      </div>
                    )}

                    {/* Input Node specifics */}
                    {node.type === 'input' && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700 font-poppins">
                          <Pencil className="w-3.5 h-3.5 text-gray-400" />
                          <span>Text Input</span>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-2 border border-gray-200">
                          <textarea
                            rows={3}
                            value={node.inputText}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNodes((prev) =>
                                prev.map((n) => (n.id === node.id ? { ...n, inputText: val } : n))
                              );
                            }}
                            className="w-full text-xs bg-transparent focus:outline-none text-gray-800 font-inter resize-none"
                            placeholder="Enter text input..."
                          />
                        </div>
                      </div>
                    )}

                    {/* Output Node specifics - Image 2 matching */}
                    {node.type === 'output' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-md text-[10px] font-semibold font-poppins border border-gray-200/60">
                            {(['Text', 'Formatted', 'Code'] as const).map((tab) => (
                              <button
                                key={tab}
                                onClick={() => {
                                  setNodes((prev) =>
                                    prev.map((n) =>
                                      n.id === node.id ? { ...n, outputTab: tab } : n
                                    )
                                  );
                                }}
                                className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
                                  (node.outputTab || 'Text') === tab
                                    ? 'bg-white text-gray-900 shadow-2xs font-bold'
                                    : 'text-gray-500 hover:text-gray-800'
                                }`}
                              >
                                {tab}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-1 text-gray-400">
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(node.outputContent || '');
                                triggerToast('Copied output text!');
                              }}
                              title="Copy Output"
                              className="p-1.5 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setNodes((prev) =>
                                  prev.map((n) =>
                                    n.id === node.id
                                      ? { ...n, outputContent: 'Output cleared.' }
                                      : n
                                  )
                                );
                                triggerToast('Cleared output content');
                              }}
                              title="Clear / Delete Output"
                              className="p-1.5 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Tab Content Display */}
                        {node.outputTab === 'Formatted' ? (
                          <div className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-200/80 min-h-[90px] max-h-[160px] overflow-y-auto font-inter text-xs text-emerald-950 space-y-1.5">
                            <div className="font-poppins font-bold text-emerald-900 flex items-center justify-between">
                              <span>Camry AI Output Summary</span>
                              <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px]">
                                Verified
                              </span>
                            </div>
                            <p className="leading-relaxed">
                              {node.outputContent || 'Workflow output...'}
                            </p>
                            <ul className="list-disc list-inside text-[11px] space-y-0.5 text-emerald-800 font-medium pt-1">
                              <li>Status: Approved</li>
                              <li>Confidence: 99.8%</li>
                              <li>Risk Level: Low</li>
                            </ul>
                          </div>
                        ) : node.outputTab === 'Code' ? (
                          <div className="bg-gray-900 text-emerald-400 rounded-xl p-3 border border-gray-800 min-h-[90px] max-h-[160px] overflow-y-auto font-mono text-[11px] leading-relaxed relative group">
                            <div className="text-[10px] text-gray-500 font-semibold mb-1 flex items-center justify-between border-b border-gray-800 pb-1">
                              <span>JSON Response</span>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(
                                    JSON.stringify({ response: node.outputContent }, null, 2)
                                  );
                                  triggerToast('Copied JSON snippet!');
                                }}
                                className="text-gray-400 hover:text-white cursor-pointer"
                              >
                                Copy Code
                              </button>
                            </div>
                            <pre className="whitespace-pre-wrap">
{JSON.stringify(
  {
    agent: "Camry AI",
    status: "success",
    result: node.outputContent || "Workflow completed",
    tokens_used: node.tokenMetric || 131,
  },
  null,
  2
)}
                            </pre>
                          </div>
                        ) : (
                          <div className="bg-gray-50/90 rounded-xl p-2.5 border border-gray-200 min-h-[90px] max-h-[140px] overflow-y-auto font-inter text-xs text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {node.outputContent}
                          </div>
                        )}
                      </div>
                    )}

                    {/* AI Agent Operation Node Types */}
                    {node.type === 'model_dataset' && (
                      <div className="space-y-2 text-xs font-inter">
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl font-mono text-[11px] text-slate-900 space-y-1">
                          <div className="font-bold flex items-center justify-between text-slate-900 mb-1 font-poppins">
                            <span>KNOWLEDGE BASE INGESTION</span>
                            <span className="bg-slate-200 text-slate-900 text-[9px] px-1.5 py-0.5 rounded font-bold">1.2M Tokens</span>
                          </div>
                          <div className="text-gray-700 font-inter text-[11px]">Source: SharePoint Docs & PDFs</div>
                          <div className="text-gray-500 text-[10px]">Embeddings: text-embedding-3-small</div>
                        </div>
                      </div>
                    )}

                    {node.type === 'model_hyperparams' && (
                      <div className="space-y-2 text-xs font-inter">
                        <div className="bg-zinc-50 border border-zinc-200 p-3 rounded-xl font-mono text-[11px] text-zinc-900 space-y-1.5">
                          <div className="font-bold text-zinc-900 mb-1 flex justify-between items-center font-poppins">
                            <span>AGENT SYSTEM GUIDELINES</span>
                            <span className="text-[9px] bg-zinc-200 text-zinc-900 px-1.5 py-0.5 rounded font-bold">Llama 3.1 8B</span>
                          </div>
                          <div className="grid grid-cols-2 gap-1 text-[10px] bg-white p-2 rounded-lg border border-zinc-200">
                            <div>Temp: <strong className="text-gray-900 font-bold">0.2</strong></div>
                            <div>Top-P: <strong className="text-gray-900 font-bold">0.95</strong></div>
                            <div>Rules: <strong className="text-gray-900 font-bold">14</strong></div>
                            <div>Context: <strong className="text-gray-900 font-bold">8k</strong></div>
                          </div>
                        </div>
                      </div>
                    )}

                    {node.type === 'model_training' && (
                      <div className="space-y-2 text-xs font-inter">
                        <div className="bg-[#FAFAFA] border border-[#D6D3D1] p-3 rounded-xl text-[11px]">
                          <div className="font-bold font-poppins text-gray-900 flex justify-between items-center mb-1">
                            <span>AGENT RUN TESTING</span>
                            <span className="text-gray-700 text-[10px] font-mono font-bold">Test Suite 100%</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 my-2 font-mono text-[10px] bg-white p-2 rounded-lg border border-gray-200">
                            <div>
                              <span className="text-gray-500 block">Avg Response</span>
                              <span className="text-gray-900 font-bold text-xs">0.85s</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block">Accuracy Score</span>
                              <span className="text-gray-900 font-bold text-xs">98.4%</span>
                            </div>
                          </div>
                          <button onClick={() => triggerToast('Evaluating Agent cognitive loops...')} className="w-full bg-black text-white text-[10px] font-bold py-1 px-2 rounded-md hover:bg-gray-800 cursor-pointer shadow-2xs font-poppins">
                            Evaluate Agent Outputs
                          </button>
                        </div>
                      </div>
                    )}

                    {node.type === 'model_redteam' && (
                      <div className="space-y-2 text-xs font-inter">
                        <div className="bg-amber-50/80 border border-amber-200/90 p-3 rounded-xl text-[11px]">
                          <div className="font-bold font-poppins text-amber-950 flex justify-between items-center mb-1">
                            <span>AGENT SAFETY & GUARDRAILS</span>
                            <span className="bg-[#E7E5E4] text-[#292524] font-bold text-[9px] px-1.5 py-0.5 rounded">PASSED</span>
                          </div>
                          <div className="text-[10px] font-mono text-gray-800 space-y-1 my-1">
                            <div>Prompt Injection Resistance: <strong className="text-gray-950 font-bold">99.8%</strong></div>
                            <div>Hallucination Guardrail: <strong className="text-gray-950 font-bold">99.9%</strong></div>
                          </div>
                        </div>
                      </div>
                    )}

                    {node.type === 'model_launch' && (
                      <div className="space-y-2 text-xs font-inter">
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-[11px]">
                          <div className="font-bold font-poppins text-slate-900 flex justify-between items-center mb-1">
                            <span>AGENT DEPLOYMENT GATEWAY</span>
                            <span className="flex items-center gap-1 text-emerald-600 font-mono text-[10px] font-bold">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              ACTIVE
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-slate-900 bg-white p-2 rounded-lg border border-slate-200 truncate my-1">
                            https://api.aistudio.build/v1/agents/risk-assessment/trigger
                          </div>
                          <button onClick={() => triggerToast('Copied Agent Trigger Webhook URL!')} className="w-full bg-black text-white font-bold py-1 px-2 text-[10px] rounded-md hover:bg-gray-800 cursor-pointer shadow-2xs font-poppins">
                            Copy Trigger Webhook
                          </button>
                        </div>
                      </div>
                    )}

                    {node.type === 'model_telemetry' && (
                      <div className="space-y-2 text-xs font-inter">
                        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-[11px]">
                          <div className="font-bold font-poppins text-slate-900 flex justify-between items-center mb-1">
                            <span>ANALYTICS & CALL LOGS</span>
                            <span className="text-slate-500 font-mono text-[10px]">Live Monitor</span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono my-1">
                            <div className="bg-white p-1.5 rounded border border-slate-200">
                              <span className="text-gray-500 block">Total Invocations</span>
                              <span className="text-slate-900 font-bold">2,410 runs</span>
                            </div>
                            <div className="bg-white p-1.5 rounded border border-slate-200">
                              <span className="text-gray-500 block">Response Latency</span>
                              <span className="text-slate-900 font-bold">1.12 sec</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Footer Metrics */}
                    <div className="flex items-center gap-3 pt-1 text-[10px] text-gray-500 font-mono font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400" /> {node.timeMetric}</span>
                      {node.tokenMetric > 0 && <span>{node.tokenMetric} tokens</span>}
                    </div>
                  </div>

                  {/* LEFT INPUT PORT HANDLE */}
                  {node.type !== 'input' && (
                    <div
                      onMouseUp={() => {
                        if (connectingFromId && connectingFromId !== node.id) {
                          setConnections((prev) => [
                            ...prev,
                            { id: `c-${Date.now()}`, fromNodeId: connectingFromId, toNodeId: node.id },
                          ]);
                          setConnectingFromId(null);
                          triggerToast('Cable connected successfully!');
                        }
                      }}
                      className="absolute left-0 top-[110px] -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-400 hover:border-black hover:scale-125 transition-all cursor-crosshair z-20 flex items-center justify-center"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                    </div>
                  )}

                  {/* RIGHT OUTPUT PORT HANDLE */}
                  {node.type !== 'output' && (
                    <div
                      onMouseDown={(e) => {
                        e.stopPropagation();
                        setConnectingFromId(node.id);
                      }}
                      className="absolute right-0 top-[110px] translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-400 hover:border-black hover:scale-125 transition-all cursor-crosshair z-20 flex items-center justify-center"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        )}

        {/* 4. RIGHT SIDE INSPECTOR / CONFIGURATION PANEL matching Screenshots 4, 6, 7, 8, 9, 10 */}
        {isRightInspectorOpen && selectedNode && (() => {
          const nodeLog = nodeLogsMap[selectedNode.id] || {
            status: 'SUCCESS',
            latencyMs: 950,
            tokensUsed: 280,
            costUsd: 0.0005,
            executedAt: '15:30:22',
            inputPayload: {
              nodeTitle: selectedNode.title,
              nodeCode: selectedNode.nodeCode,
              type: selectedNode.type,
              provider: selectedNode.provider || 'openai',
              model: selectedNode.model || 'GPT-4o Mini',
              instructions: selectedNode.instructions || 'Default agent instructions',
              promptText: selectedNode.promptText || 'User Message: Input',
            },
            outputPayload: {
              status: 200,
              response: selectedNode.outputContent || 'Sample output payload generated by node.',
            },
            traces: [
              { id: 't1', timestamp: '15:30:22.010', level: 'info', message: '[EXEC] Node execution triggered' },
              { id: 't2', timestamp: '15:30:22.450', level: 'info', message: `[RUN] Dispatched prompt request to ${selectedNode.model || 'GPT-4o Mini'}` },
              { id: 't3', timestamp: '15:30:22.950', level: 'success', message: '[OK] Response generated successfully (200 OK)' },
            ],
          };

          return (
            <aside className={`${selectedNode.type === 'output' ? 'w-80 md:w-[460px]' : 'w-80 md:w-96'} bg-white border-l border-gray-200/90 flex flex-col z-20 shadow-xl animate-in slide-in-from-right duration-200 shrink-0 font-inter`}>
              {/* Header */}
              <div className="p-3.5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-black text-white flex items-center justify-center p-1 text-xs shrink-0">
                    <Icon icon={`simple-icons:${selectedNode.provider || 'openai'}`} className="w-full h-full" />
                  </div>
                  <div className="flex flex-col">
                    <input
                      type="text"
                      value={selectedNode.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNodes((prev) =>
                          prev.map((n) => (n.id === selectedNode.id ? { ...n, title: val } : n))
                        );
                      }}
                      className="font-poppins text-xs font-bold text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-black focus:outline-none"
                    />
                    <span className="text-[10px] font-mono font-medium text-gray-400">
                      {selectedNode.nodeCode}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsRightInspectorOpen(false)}
                    className="p-1 text-gray-400 hover:text-gray-700 rounded-md hover:bg-gray-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex items-center border-b border-gray-100 bg-gray-50/70 p-1.5 gap-1 shrink-0 font-poppins text-xs font-semibold">
                <button
                  onClick={() => setRightSidebarTab('settings')}
                  className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    rightSidebarTab === 'settings'
                      ? 'bg-white text-gray-900 shadow-2xs border border-gray-200/80 font-bold'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/60 font-medium'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5 text-gray-700" />
                  <span>Settings</span>
                </button>

                <button
                  onClick={() => setRightSidebarTab('logs')}
                  className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    rightSidebarTab === 'logs'
                      ? 'bg-white text-gray-900 shadow-2xs border border-gray-200/80 font-bold'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/60 font-medium'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Execution Logs</span>
                  {nodeLog.status === 'SUCCESS' && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  )}
                </button>
              </div>

              {/* Panel Body */}
              {rightSidebarTab === 'settings' ? (
                <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
                  {/* Temperature Slider (For Agent / LLM Nodes) */}
                  {(selectedNode.type === 'agent' || selectedNode.type === 'trigger') && (
                    <div className="space-y-1.5 bg-gray-50/80 p-3 rounded-xl border border-gray-200/80">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-semibold text-gray-700 font-poppins flex items-center gap-1">
                          <Sliders className="w-3 h-3 text-gray-500" />
                          <span>Temperature</span>
                        </label>
                        <span className="text-[11px] font-mono text-gray-700 font-bold">
                          {(selectedNode.temperature ?? 0.7).toFixed(2)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={selectedNode.temperature ?? 0.7}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setNodes((prev) =>
                            prev.map((n) =>
                              n.id === selectedNode.id ? { ...n, temperature: val } : n
                            )
                          );
                        }}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                      />
                      <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                        <span>0.0 (Precise)</span>
                        <span>1.0 (Creative)</span>
                      </div>
                    </div>
                  )}

                  {/* If Agent Node */}
                  {selectedNode.type === 'agent' && (
                    <>
                      <p className="text-[11px] text-gray-400">AI LLM Agent configuration & prompt pipeline</p>

                      {/* AI Provider Dropdown matching Screenshot 7 */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold text-gray-700 font-poppins">
                          AI Provider
                        </label>
                        <div className="space-y-1">
                          {aiProviders.slice(0, 4).map((p) => (
                            <button
                              key={p.id}
                              onClick={() => {
                                setNodes((prev) =>
                                  prev.map((n) =>
                                    n.id === selectedNode.id ? { ...n, provider: p.id } : n
                                  )
                                );
                              }}
                              className={`w-full flex items-center justify-between p-2 rounded-xl border transition-all text-left cursor-pointer ${
                                selectedNode.provider === p.id
                                  ? 'border-gray-900 bg-gray-50 text-gray-900 font-semibold'
                                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Icon icon={p.icon} className="w-4 h-4 shrink-0 text-gray-900" />
                                <div>
                                  <div className="text-xs font-poppins font-semibold">{p.label}</div>
                                  <div className="text-[10px] text-gray-400 font-normal">{p.desc}</div>
                                </div>
                              </div>
                              {selectedNode.provider === p.id && <Check className="w-3.5 h-3.5 text-black" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Custom Model Selector */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold text-gray-700 font-poppins">
                          Model
                        </label>
                        <CustomDropdown
                          options={modelOptions}
                          value={selectedNode.model}
                          onChange={(val) => {
                            setNodes((prev) =>
                              prev.map((n) => (n.id === selectedNode.id ? { ...n, model: val } : n))
                            );
                            triggerToast(`Model changed to ${val}`);
                          }}
                          variant="dark"
                          triggerClassName="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 font-poppins flex items-center justify-between shadow-2xs cursor-pointer hover:border-gray-400 transition-all"
                        />
                      </div>

                      {/* Instructions Area matching Screenshot 8 & 9 */}
                      <div className="space-y-1.5 relative">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-semibold text-gray-700 font-poppins">
                            Instructions
                          </label>
                          <button
                            onClick={() => triggerToast('Refining instructions with AI...')}
                            className="text-[11px] font-semibold text-gray-800 hover:text-black flex items-center gap-1 cursor-pointer"
                          >
                            <Bot className="w-3 h-3 text-[#44403C]" />
                            <span>Refine prompt</span>
                          </button>
                        </div>

                        <div className="bg-white border border-gray-300 rounded-xl p-2.5 focus-within:ring-1 focus-within:ring-black transition-all shadow-2xs">
                          <textarea
                            rows={5}
                            value={selectedNode.instructions}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNodes((prev) =>
                                prev.map((n) =>
                                  n.id === selectedNode.id ? { ...n, instructions: val } : n
                                )
                              );
                            }}
                            className="w-full text-xs font-mono text-gray-800 bg-transparent focus:outline-none resize-none leading-relaxed"
                            placeholder="Tell the AI how you'd like it to respond..."
                          />
                          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-gray-400">
                            <div className="flex items-center gap-2">
                              <button className="hover:text-gray-700 cursor-pointer">
                                <Mic className="w-3.5 h-3.5" />
                              </button>
                              <button className="hover:text-gray-700 cursor-pointer">
                                <Download className="w-3.5 h-3.5" />
                              </button>
                              <button className="hover:text-gray-700 cursor-pointer">
                                <Maximize className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Prompt Variable Insertion Area matching Screenshots 8, 9, 10 */}
                      <div className="space-y-1.5 relative">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-semibold text-gray-700 font-poppins">
                            Prompt
                          </label>
                          <button
                            onClick={() => setShowVariableDropdown(!showVariableDropdown)}
                            className="text-[11px] font-semibold text-gray-700 hover:text-black flex items-center gap-1 cursor-pointer"
                          >
                            <Code2 className="w-3 h-3" />
                            <span>Insert Variable</span>
                          </button>
                        </div>

                        {/* Variable autocomplete popup dropdown matching screenshot 8 & 9 */}
                        {showVariableDropdown && (
                          <div className="absolute top-7 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl z-30 p-2 text-xs font-poppins animate-in fade-in zoom-in-95 duration-150">
                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 py-1">
                              Connected Nodes
                            </div>
                            <button
                              onClick={() => {
                                setNodes((prev) =>
                                  prev.map((n) =>
                                    n.id === selectedNode.id
                                      ? {
                                          ...n,
                                          promptText: `${n.promptText} Application Documents: Files(documents)`,
                                        }
                                      : n
                                  )
                                );
                                setShowVariableDropdown(false);
                              }}
                              className="w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded-lg flex items-center justify-between cursor-pointer font-medium text-gray-800"
                            >
                              <div className="flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5 text-sky-600" />
                                <span>Files (documents)</span>
                              </div>
                              <span className="text-[10px] text-gray-400 font-mono">array</span>
                            </button>

                            <button
                              onClick={() => {
                                setNodes((prev) =>
                                  prev.map((n) =>
                                    n.id === selectedNode.id
                                      ? { ...n, promptText: `${n.promptText} Commands: Input` }
                                      : n
                                  )
                                );
                                setShowVariableDropdown(false);
                              }}
                              className="w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded-lg flex items-center justify-between cursor-pointer font-medium text-gray-800"
                            >
                              <div className="flex items-center gap-2">
                                <Pencil className="w-3.5 h-3.5 text-gray-600" />
                                <span>Input</span>
                              </div>
                            </button>
                          </div>
                        )}

                        <div className="bg-white border border-gray-300 rounded-xl p-2.5 focus-within:ring-1 focus-within:ring-black transition-all shadow-2xs">
                          <div className="flex items-center gap-1.5 flex-wrap mb-2">
                            <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-md font-semibold text-[11px] font-poppins border border-gray-200 flex items-center gap-1">
                              <Pencil className="w-3 h-3" /> User Message: Input
                            </span>
                            {selectedNode.promptText.includes('Files') && (
                              <span className="bg-sky-50 text-sky-700 px-2 py-0.5 rounded-md font-semibold text-[11px] font-poppins border border-sky-200 flex items-center gap-1">
                                <FileText className="w-3 h-3" /> Files (documents)
                              </span>
                            )}
                          </div>
                          <textarea
                            rows={3}
                            value={selectedNode.promptText}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNodes((prev) =>
                                prev.map((n) =>
                                  n.id === selectedNode.id ? { ...n, promptText: val } : n
                                )
                              );
                            }}
                            className="w-full text-xs font-mono text-gray-800 bg-transparent focus:outline-none resize-none"
                            placeholder="Start typing to add prompt instructions..."
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* If Files Node */}
                  {selectedNode.type === 'files' && (
                    <div className="space-y-4 font-poppins">
                      <div className="p-4 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 text-center space-y-2">
                        <Upload className="w-6 h-6 text-gray-400 mx-auto" />
                        <div className="text-xs font-bold text-gray-800">Upload Files</div>
                        <div className="text-[11px] text-gray-500">
                          Upload PDF, DOCX, CSV to knowledge base
                        </div>
                        <button
                          onClick={() => triggerToast('Simulated file upload complete')}
                          className="px-3 py-1.5 bg-black text-white text-xs font-semibold rounded-lg shadow-2xs hover:bg-gray-800 cursor-pointer"
                        >
                          Upload files
                        </button>
                      </div>
                    </div>
                  )}

                  {/* If Output Node -> Select an interface type (Matching uploaded screenshot) */}
                  {selectedNode.type === 'output' && (
                    <div className="space-y-6 font-sans">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base md:text-lg font-bold text-[#0C0A09] font-sans tracking-tight">
                          Select an interface type
                        </h3>
                      </div>

                      {/* USER INTERFACES */}
                      <div className="space-y-3">
                        <div className="text-[10px] font-bold text-[#78716C] uppercase tracking-[0.08em] font-sans">
                          USER INTERFACES
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: 'Form', label: 'Form', icon: 'ph:file-text' },
                            { id: 'Chat Assistant', label: 'Chat Assistant', icon: 'ph:chat-teardrop-text' },
                            { id: 'Website Chatbot', label: 'Website Chatbot', icon: 'ph:globe' },
                            { id: 'Batch', label: 'Batch', icon: 'ph:database' },
                          ].map((item) => {
                            const isSelected = (selectedNode.interfaceType || 'Form') === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => {
                                  setNodes((prev) =>
                                    prev.map((n) =>
                                      n.id === selectedNode.id ? { ...n, interfaceType: item.id } : n
                                    )
                                  );
                                  triggerToast(`Selected interface type: ${item.label}`);
                                }}
                                className={`bg-white border rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md relative group ${
                                  isSelected
                                    ? 'border-2 border-[#0C0A09] shadow-2xs bg-[#FAFAFA]'
                                    : 'border-[#D6D3D1] hover:border-[#0C0A09]'
                                }`}
                              >
                                <div className="w-14 h-14 rounded-2xl bg-[#F5F5F4] border border-[#E7E5E4] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shrink-0">
                                  <Icon icon={item.icon} className="w-7 h-7 text-[#292524]" />
                                </div>
                                <span className="font-sans font-bold text-xs md:text-sm text-[#0C0A09] leading-snug">
                                  {item.label}
                                </span>
                                {isSelected && (
                                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#0C0A09] text-white flex items-center justify-center text-[10px]">
                                    <Icon icon="ph:check-bold" className="w-2.5 h-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* API CONNECTIONS */}
                      <div className="space-y-3">
                        <div className="text-[10px] font-bold text-[#78716C] uppercase tracking-[0.08em] font-sans">
                          API CONNECTIONS
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: 'API', label: 'API', icon: 'ph:code' },
                          ].map((item) => {
                            const isSelected = selectedNode.interfaceType === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => {
                                  setNodes((prev) =>
                                    prev.map((n) =>
                                      n.id === selectedNode.id ? { ...n, interfaceType: item.id } : n
                                    )
                                  );
                                  triggerToast(`Selected interface type: ${item.label}`);
                                }}
                                className={`bg-white border rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md relative group ${
                                  isSelected
                                    ? 'border-2 border-[#0C0A09] shadow-2xs bg-[#FAFAFA]'
                                    : 'border-[#D6D3D1] hover:border-[#0C0A09]'
                                }`}
                              >
                                <div className="w-14 h-14 rounded-2xl bg-[#F5F5F4] border border-[#E7E5E4] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shrink-0">
                                  <Icon icon={item.icon} className="w-7 h-7 text-[#292524]" />
                                </div>
                                <span className="font-sans font-bold text-xs md:text-sm text-[#0C0A09] leading-snug">
                                  {item.label}
                                </span>
                                {isSelected && (
                                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#0C0A09] text-white flex items-center justify-center text-[10px]">
                                    <Icon icon="ph:check-bold" className="w-2.5 h-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* DEPRECATED INTERFACES */}
                      <div className="space-y-3">
                        <div className="text-[10px] font-bold text-[#78716C] uppercase tracking-[0.08em] font-sans">
                          DEPRECATED INTERFACES
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: 'Slack App', label: 'Slack App', icon: 'ph:chats-circle' },
                            { id: 'Microsoft Teams', label: 'Microsoft Teams', icon: 'logos:microsoft-teams' },
                          ].map((item) => {
                            const isSelected = selectedNode.interfaceType === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => {
                                  setNodes((prev) =>
                                    prev.map((n) =>
                                      n.id === selectedNode.id ? { ...n, interfaceType: item.id } : n
                                    )
                                  );
                                  triggerToast(`Selected interface type: ${item.label}`);
                                }}
                                className={`bg-white border rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md relative group ${
                                  isSelected
                                    ? 'border-2 border-[#0C0A09] shadow-2xs bg-[#FAFAFA]'
                                    : 'border-[#D6D3D1] hover:border-[#0C0A09]'
                                }`}
                              >
                                <div className="w-14 h-14 rounded-2xl bg-[#F5F5F4] border border-[#E7E5E4] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shrink-0">
                                  <Icon icon={item.icon} className="w-7 h-7 text-[#292524]" />
                                </div>
                                <span className="font-sans font-bold text-xs md:text-sm text-[#0C0A09] leading-snug">
                                  {item.label}
                                </span>
                                {isSelected && (
                                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#0C0A09] text-white flex items-center justify-center text-[10px]">
                                    <Icon icon="ph:check-bold" className="w-2.5 h-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Delete Node Section */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleDeleteNode(selectedNode.id)}
                      className="w-full py-2 px-3 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl font-poppins font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-600" />
                      <span>Delete Node</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* EXECUTION LOGS TAB PANEL */
                <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-inter">
                  {/* Status Banner */}
                  <div className="p-3 bg-slate-900 text-slate-100 rounded-2xl space-y-2 border border-slate-800 shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-poppins">
                        {nodeLog.status === 'RUNNING' || isRerunningNode ? (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1 animate-pulse">
                            <RotateCw className="w-3 h-3 animate-spin text-amber-400" />
                            RUNNING
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            SUCCESS (200 OK)
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {nodeLog.executedAt}
                      </span>
                    </div>

                    {/* Performance Metrics */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 font-mono text-[10px]">
                      <div className="bg-slate-800/60 p-1.5 rounded-lg text-center">
                        <div className="text-slate-400 text-[9px] uppercase tracking-wider">Latency</div>
                        <div className="text-slate-100 font-bold text-xs">{nodeLog.latencyMs} ms</div>
                      </div>
                      <div className="bg-slate-800/60 p-1.5 rounded-lg text-center">
                        <div className="text-slate-400 text-[9px] uppercase tracking-wider">Tokens</div>
                        <div className="text-slate-100 font-bold text-xs">{nodeLog.tokensUsed}</div>
                      </div>
                      <div className="bg-slate-800/60 p-1.5 rounded-lg text-center">
                        <div className="text-slate-400 text-[9px] uppercase tracking-wider">Est. Cost</div>
                        <div className="text-emerald-400 font-bold text-xs">${nodeLog.costUsd.toFixed(5)}</div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleRerunSingleNode(selectedNode.id)}
                      disabled={isRerunningNode}
                      className="flex-1 py-2 px-3 bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white font-poppins font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <RotateCw className={`w-3.5 h-3.5 ${isRerunningNode ? 'animate-spin' : ''}`} />
                      <span>{isRerunningNode ? 'Running...' : 'Re-run Node'}</span>
                    </button>

                    <button
                      onClick={() => {
                        const payload = JSON.stringify({ input: nodeLog.inputPayload, output: nodeLog.outputPayload, traces: nodeLog.traces }, null, 2);
                        navigator.clipboard.writeText(payload);
                        triggerToast('Execution logs copied to clipboard!');
                      }}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors cursor-pointer"
                      title="Copy Payload JSON"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Log Category Filter Tabs */}
                  <div className="flex items-center bg-gray-100 p-1 rounded-xl text-[10px] font-poppins font-semibold text-gray-600 gap-0.5">
                    {(['ALL', 'INPUTS', 'OUTPUTS', 'TRACES'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setLogFilterLevel(lvl)}
                        className={`flex-1 py-1 rounded-lg transition-all cursor-pointer ${
                          logFilterLevel === lvl ? 'bg-white text-black font-bold shadow-2xs' : 'hover:text-gray-900'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>

                  {/* Filtered Content View */}
                  {(logFilterLevel === 'ALL' || logFilterLevel === 'INPUTS') && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-gray-800 font-poppins flex items-center justify-between">
                        <span>Input Payload</span>
                        <span className="text-[9px] font-mono text-gray-400">JSON</span>
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl font-mono text-[11px] text-gray-800 overflow-x-auto leading-relaxed shadow-2xs">
                        <pre>{JSON.stringify(nodeLog.inputPayload, null, 2)}</pre>
                      </div>
                    </div>
                  )}

                  {(logFilterLevel === 'ALL' || logFilterLevel === 'OUTPUTS') && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-gray-800 font-poppins flex items-center justify-between">
                        <span>Output Payload</span>
                        <span className="text-[9px] font-mono text-gray-400">JSON</span>
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl font-mono text-[11px] text-gray-800 overflow-x-auto leading-relaxed shadow-2xs">
                        <pre>{JSON.stringify(nodeLog.outputPayload, null, 2)}</pre>
                      </div>
                    </div>
                  )}

                  {(logFilterLevel === 'ALL' || logFilterLevel === 'TRACES') && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-gray-800 font-poppins flex items-center justify-between">
                        <span>Trace Timeline</span>
                        <span className="text-[9px] font-mono text-gray-400">{nodeLog.traces.length} events</span>
                      </div>
                      <div className="space-y-1.5">
                        {nodeLog.traces.map((trace) => (
                          <div
                            key={trace.id}
                            className={`p-2 rounded-xl border text-[11px] font-mono flex items-start gap-2 ${
                              trace.level === 'success'
                                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                                : trace.level === 'error'
                                ? 'bg-rose-50/80 border-rose-200 text-rose-900'
                                : 'bg-gray-50 border-gray-200 text-gray-800'
                            }`}
                          >
                            <span className="text-[9px] text-gray-400 shrink-0 pt-0.5">{trace.timestamp}</span>
                            <span className="leading-snug">{trace.message}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </aside>
          );
        })()}

        {/* 5. CONTEXT MENU MATCHING SCREENSHOT #2 */}
        {contextMenu && (
          <div
            style={{ left: contextMenu.x, top: contextMenu.y }}
            className="fixed bg-white border border-gray-200 rounded-2xl shadow-2xl z-50 p-1.5 w-48 text-xs font-poppins animate-in fade-in zoom-in-95 duration-100 font-medium text-gray-800"
          >
            <button
              onClick={() => handleDuplicateNode(contextMenu.nodeId)}
              className="w-full text-left px-3 py-1.5 hover:bg-gray-100 rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-gray-500" />
              <span>Duplicate</span>
            </button>
            <button
              onClick={() => {
                triggerToast('Node copied to clipboard');
                setContextMenu(null);
              }}
              className="w-full text-left px-3 py-1.5 hover:bg-gray-100 rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-gray-500" />
              <span>Copy</span>
            </button>
            <button
              onClick={() => {
                triggerToast('Select replacement node');
                setContextMenu(null);
              }}
              className="w-full text-left px-3 py-1.5 hover:bg-gray-100 rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-gray-500" />
              <span>Replace node</span>
            </button>
            <button
              onClick={() => {
                triggerToast('Node skipped');
                setContextMenu(null);
              }}
              className="w-full text-left px-3 py-1.5 hover:bg-gray-100 rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <CornerDownRight className="w-3.5 h-3.5 text-gray-500" />
              <span>Skip node</span>
            </button>
            <button
              onClick={() => {
                triggerToast('Pinned output');
                setContextMenu(null);
              }}
              className="w-full text-left px-3 py-1.5 hover:bg-gray-100 rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Pin className="w-3.5 h-3.5 text-gray-500" />
              <span>Pin output</span>
            </button>

            <div className="h-px bg-gray-100 my-1" />

            <button
              onClick={() => handleDeleteNode(contextMenu.nodeId)}
              className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600 rounded-lg flex items-center gap-2 cursor-pointer font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        )}

        {/* 6. FLOATING BOTTOM CONTROL TOOLBAR matching Screenshots 1-10 */}
        <div className="absolute bottom-4 left-0 right-0 px-6 flex items-center justify-between pointer-events-none z-30">
          {/* Bottom Left Status */}
          <div className="pointer-events-auto bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-gray-200/80 shadow-2xs text-[11px] font-medium text-gray-500 font-poppins flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Auto-saved draft 1 second ago</span>
          </div>

          {/* Bottom Center Floating Toolbar */}
          <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-lg rounded-2xl p-1.5 flex items-center gap-1.5 text-gray-600">
            {/* Ask AI Prompt Button */}
            <button
              onClick={() => setIsAskAiModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins transition-colors cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-[#0C0A09]" />
              <span>Ask</span>
            </button>

            <div className="h-4 w-px bg-gray-200 mx-1" />

            {/* Auto-Align Button */}
            <button
              onClick={handleAutoAlign}
              title="Auto-Align Nodes into Grid Flow"
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-gray-700" />
              <span>Align</span>
            </button>

            <div className="h-4 w-px bg-gray-200 mx-1" />

            {/* Undo / Redo */}
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              title="Undo (Ctrl+Z)"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                historyIndex > 0
                  ? 'hover:text-gray-900 hover:bg-gray-100 text-gray-700'
                  : 'text-gray-300 cursor-not-allowed'
              }`}
            >
              <Undo className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              title="Redo (Ctrl+Y)"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                historyIndex < history.length - 1
                  ? 'hover:text-gray-900 hover:bg-gray-100 text-gray-700'
                  : 'text-gray-300 cursor-not-allowed'
              }`}
            >
              <Redo className="w-3.5 h-3.5" />
            </button>

            <div className="h-4 w-px bg-gray-200 mx-1" />

            {/* Zoom Controls */}
            <button
              onClick={() => setZoomLevel((z) => Math.max(50, z - 10))}
              title="Zoom Out"
              className="p-1.5 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono text-gray-600 px-1 font-semibold">
              {zoomLevel}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
              title="Zoom In"
              className="p-1.5 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            <div className="h-4 w-px bg-gray-200 mx-1" />

            {/* Select vs Hand Pan Tool */}
            <button
              onClick={() => setIsPanToolActive(false)}
              title="Select Tool"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                !isPanToolActive ? 'bg-gray-100 text-gray-900 font-bold' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              <MousePointer className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsPanToolActive(true)}
              title="Hand Pan Tool"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isPanToolActive ? 'bg-gray-100 text-gray-900 font-bold' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              <Hand className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setPanOffset({ x: 0, y: 0 });
                setZoomLevel(100);
                triggerToast('Centered view');
              }}
              title="Fit View"
              className="p-1.5 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            {/* Screenshot Tool */}
            <button
              onClick={() => {
                setScreenshotFlash(true);
                setTimeout(() => setScreenshotFlash(false), 300);
                triggerToast('Canvas screenshot captured & copied!');
              }}
              title="Take Canvas Screenshot"
              className="p-1.5 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Bottom: MiniMap Overlay */}
          <div className="pointer-events-auto flex items-end gap-3">
            <MiniMap
              nodes={nodes}
              connections={connections}
              panOffset={panOffset}
              zoomLevel={zoomLevel}
              onPanChange={setPanOffset}
              selectedNodeId={selectedNodeId}
              onSelectNode={(id) => {
                setSelectedNodeId(id);
                setIsRightInspectorOpen(true);
              }}
            />

            {/* Toast Notification matching screenshot #2 */}
            {showToast && (
              <div className="bg-white border border-gray-200 shadow-xl rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-gray-800 font-poppins animate-in slide-in-from-bottom-2 duration-200">
                <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                  <CheckCircle className="w-3 h-3 text-white fill-black" />
                </div>
                <span>{toastMessage}</span>
                <button
                  onClick={() => setShowToast(false)}
                  className="text-gray-400 hover:text-gray-700 ml-2 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* TOOL / KNOWLEDGE INSPECTOR DRAWER ON THE RIGHT SIDE */}
        <ToolInspectorDrawer
          isOpen={isToolInspectorOpen}
          onClose={() => setIsToolInspectorOpen(false)}
          nodeTitle={inspectorToolTitle}
          nodeType={inspectorToolType}
          onSelectKnowledgeSource={(source) => {
            setNodes((prev) =>
              prev.map((n) => {
                if (n.id === (selectedNodeId || 'llm-0')) {
                  const currentKb = n.attachedKnowledgeBases || [];
                  if (!currentKb.includes(source)) {
                    return { ...n, attachedKnowledgeBases: [...currentKb, source] };
                  }
                }
                return n;
              })
            );
            setIsToolInspectorOpen(false);
            triggerToast(`Attached ${source} knowledge base source to node`);
          }}
        />
      </div>

      {/* 7. SHARE WORKFLOW MODAL */}
      {isShareModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-2xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative font-inter">
            <button
              onClick={() => setIsShareModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-poppins text-lg font-bold text-gray-900 mb-2">Share Workflow</h3>
            <p className="text-xs text-gray-500 mb-4">
              Anyone with this link will be able to view and execute this workflow.
            </p>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2 mb-4">
              <input
                type="text"
                readOnly
                value={`https://stack-ai.com/workflow/${projectTitle.toLowerCase().replace(/\s+/g, '-')}`}
                className="w-full text-xs font-mono bg-transparent border-none text-gray-700 focus:outline-none"
              />
              <button
                onClick={() => triggerToast('Share link copied to clipboard!')}
                className="px-3 py-1.5 bg-black text-white rounded-lg text-xs font-semibold hover:bg-gray-800 font-poppins shrink-0 cursor-pointer"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. ASK AI GENERATOR MODAL - CAMRY AI ASSISTANT */}
      {isAskAiModalOpen && (
        <div className="fixed inset-0 bg-[#0C0A09]/20 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 shadow-panel relative font-sans border border-[#D6D3D1]">
            <button
              onClick={() => setIsAskAiModalOpen(false)}
              className="absolute top-5 right-5 text-[#78716C] hover:text-[#0C0A09] p-2 rounded-md hover:bg-[#F5F5F4] cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header with CAMRY AI Assistant Icon & Info */}
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-[#0C0A09] text-white flex items-center justify-center shadow-xs shrink-0">
                  <Icon icon="ph:robot" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-sans text-sm font-semibold text-[#0C0A09]">CAMRY AI Assistant</h3>
                    <span className="bg-[#E7E5E4] text-[#292524] text-[10px] font-mono px-2 py-0.5 rounded-sm font-semibold border border-[#D6D3D1] flex items-center gap-1">
                      <Icon icon="ph:cpu" className="w-3 h-3 text-[#57534E]" />
                      <span>CAMRY AI Agent Architecture</span>
                    </span>
                  </div>
                  <p className="text-xs text-[#57534E] font-sans">
                    Synthesize autonomous agent workflows, integrate knowledge bases, and orchestrate action tools.
                  </p>
                </div>
              </div>
            </div>

            {/* AI Assistant Capability Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-[#F5F5F4] p-1 rounded-md mb-4 text-xs font-semibold font-sans border border-[#D6D3D1]">
              {[
                { id: 'agent', label: 'Build Agent', icon: 'ph:robot', action: () => setAskAiPrompt('Synthesize Loan Underwriting Agent graph with Document OCR and Output validation') },
                { id: 'tools', label: 'Orchestrate Tools', icon: 'ph:wrench', action: () => setAskAiPrompt('Integrate custom API connectors, web search actions, and automated email trigger tools') },
                { id: 'knowledge', label: 'RAG Knowledge', icon: 'ph:database', action: () => setAskAiPrompt('Configure semantic search and vector embeddings over secure Google Workspace folder paths') },
                { id: 'safety', label: 'Safety Guardrails', icon: 'ph:shield-alert', action: () => setAskAiPrompt('Configure human-in-the-loop validation checkpoints and automated PII redaction guardrails') },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={tab.action}
                  className="py-1.5 px-2 text-center rounded-sm transition-all cursor-pointer bg-white hover:bg-[#F5F5F4] text-[#0C0A09] shadow-2xs font-semibold text-[11px] border border-[#D6D3D1] truncate flex items-center justify-center gap-1.5"
                >
                  <Icon icon={tab.icon} className="w-3.5 h-3.5 text-[#57534E] shrink-0" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* AI Floating Prompt Card */}
            <div className="bg-white border border-[#D6D3D1] focus-within:border-[#A8A29E] focus-within:ring-2 focus-within:ring-[#E7E5E4] rounded-md p-3.5 shadow-card transition-all space-y-2 mb-4">
              <textarea
                rows={3}
                placeholder="Ask CAMRY AI Assistant to synthesize a full multi-node agent workflow or custom tool integration..."
                value={askAiPrompt}
                onChange={(e) => setAskAiPrompt(e.target.value)}
                className="w-full bg-transparent text-xs font-sans focus:outline-none placeholder-gray-400 resize-none leading-relaxed text-[#0C0A09]"
              />

              {/* Prompt Card Actions */}
              <div className="flex items-center justify-between border-t border-[#E7E5E4] pt-2 font-sans">
                <div className="flex items-center gap-1 text-[#57534E]">
                  <button
                    onClick={() => triggerToast('Attached dataset / document file to prompt')}
                    title="Attach File"
                    className="p-1.5 hover:text-[#0C0A09] hover:bg-[#F5F5F4] rounded-sm transition-colors cursor-pointer"
                  >
                    <Icon icon="ph:paperclip" className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => triggerToast('Microphone input active. Listening...')}
                    title="Voice Input"
                    className="p-1.5 hover:text-[#0C0A09] hover:bg-[#F5F5F4] rounded-sm transition-colors cursor-pointer"
                  >
                    <Icon icon="ph:microphone" className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setAskAiPrompt((prev) => prev ? `${prev} [Enhanced by CAMRY AI: Include error recovery and validation logs]` : 'Synthesize autonomous agent with error handling')}
                    title="Refine Prompt"
                    className="p-1.5 hover:text-[#0C0A09] hover:bg-[#F5F5F4] rounded-sm transition-colors cursor-pointer"
                  >
                    <Icon icon="ph:pencil-line" className="w-4 h-4 text-[#57534E]" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsAskAiModalOpen(false);
                    const promptLower = askAiPrompt.toLowerCase();
                    if (promptLower.includes('knowledge') || promptLower.includes('sharepoint')) {
                      handleAddNode('knowledge', 'SharePoint Store');
                      triggerToast('CAMRY AI integrated SharePoint Knowledge Base onto canvas!');
                    } else if (promptLower.includes('tools') || promptLower.includes('api') || promptLower.includes('email')) {
                      handleAddNode('agent', 'Custom API Core');
                      triggerToast('CAMRY AI integrated API custom tool connector onto canvas!');
                    } else {
                      handleAddNode('agent', askAiPrompt.trim() ? askAiPrompt.slice(0, 24) : 'Agent Node');
                      triggerToast('CAMRY AI Assistant synthesized agent workflow onto canvas!');
                    }
                    setAskAiPrompt('');
                  }}
                  className="bg-[#0C0A09] hover:bg-[#1C1917] text-white text-xs font-semibold rounded-md px-4 py-2 shadow-card transition-all flex items-center gap-2 cursor-pointer font-sans"
                >
                  <Icon icon="ph:cpu" className="w-4 h-4 text-white" />
                  <span>Synthesize Agent</span>
                </button>
              </div>
            </div>

            {/* Suggested Camry AI Prompts */}
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-[#78716C] font-sans uppercase tracking-wider">
                Suggested CAMRY AI Agent Prompts:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { title: 'Customer Support Router Agent', desc: 'Triages customer emails with sentiment analysis and auto-generates draft replies', action: () => handleAddNode('agent', 'Customer Support Agent') },
                  { title: 'Loan Underwriting Agent Graph', desc: 'Performs document extraction, credit policy checks, and score evaluation', action: () => handleAddNode('agent', 'Loan Underwriting Agent') },
                  { title: 'SharePoint RAG Knowledge Base', desc: 'Connects secure document stores directly to autonomous agent reasoning nodes', action: () => handleAddNode('knowledge', 'SharePoint Store') },
                  { title: 'Database Tool Execution Agent', desc: 'Synthesizes structured SQL queries from natural language to fetch analytics', action: () => handleAddNode('agent', 'Database Query Agent') },
                ].map((chip) => (
                  <button
                    key={chip.title}
                    onClick={() => {
                      chip.action();
                      setIsAskAiModalOpen(false);
                    }}
                    className="p-2.5 bg-[#FAFAFA] hover:bg-[#F5F5F4] border border-[#D6D3D1] hover:border-[#A8A29E] rounded-md transition-all cursor-pointer font-sans text-left group shadow-card"
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-sans text-xs font-semibold text-[#0C0A09] group-hover:text-black">
                        {chip.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#57534E] group-hover:text-black animate-none" />
                    </div>
                    <p className="text-[10px] text-[#57534E] line-clamp-1">{chip.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. ADD KNOWLEDGE BASES MODAL */}
      {isKnowledgeModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative font-inter border border-gray-100">
            <button
              onClick={() => setIsKnowledgeModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-1">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-poppins text-lg font-bold text-gray-900">Add Knowledge Bases</h3>
                <p className="text-xs text-gray-500">Attach document sources to ground agent responses</p>
              </div>
            </div>

            {/* Search and Upload Bar */}
            <div className="my-4 space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search knowledge bases..."
                  value={kbSearchQuery}
                  onChange={(e) => setKbSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            {/* Documents Checkbox List */}
            <div className="space-y-2 max-h-60 overflow-y-auto my-3 pr-1">
              {[
                { name: 'Loan_Underwriting_Guidelines_2026.pdf', size: '1.4 MB', source: 'PDF Document' },
                { name: 'Camry_AI_Product_Architecture.pdf', size: '2.8 MB', source: 'PDF Document' },
                { name: 'Customer_Support_FAQ_Database.csv', size: '850 KB', source: 'CSV Dataset' },
                { name: 'Financial_Terms_Glossary.docx', size: '420 KB', source: 'Word Doc' },
                { name: 'SharePoint_Underwriting_Folder', size: '12 Files', source: 'Microsoft SharePoint' },
              ]
                .filter((doc) => doc.name.toLowerCase().includes(kbSearchQuery.toLowerCase()))
                .map((doc) => {
                  const targetNode = nodes.find((n) => n.id === targetNodeForModal);
                  const isAttached = targetNode?.attachedKnowledgeBases?.includes(doc.name);

                  return (
                    <label
                      key={doc.name}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                        isAttached
                          ? 'bg-amber-50/60 border-amber-200 text-amber-950 shadow-2xs'
                          : 'bg-gray-50 hover:bg-gray-100/80 border-gray-200 text-gray-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={!!isAttached}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setNodes((prev) =>
                              prev.map((n) => {
                                if (n.id === targetNodeForModal) {
                                  const current = n.attachedKnowledgeBases || [];
                                  return {
                                    ...n,
                                    attachedKnowledgeBases: checked
                                      ? [...current, doc.name]
                                      : current.filter((item) => item !== doc.name),
                                  };
                                }
                                return n;
                              })
                            );
                          }}
                          className="w-4 h-4 rounded text-black focus:ring-black cursor-pointer"
                        />
                        <div>
                          <div className="text-xs font-semibold font-poppins">{doc.name}</div>
                          <div className="text-[10px] text-gray-500">{doc.source} • {doc.size}</div>
                        </div>
                      </div>
                      {isAttached && (
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                          Attached
                        </span>
                      )}
                    </label>
                  );
                })}
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-4 font-poppins">
              <button
                onClick={() => triggerToast('Select a file to upload as knowledge base')}
                className="text-xs font-semibold text-gray-700 hover:text-black flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Upload New File</span>
              </button>
              <button
                onClick={() => {
                  setIsKnowledgeModalOpen(false);
                  triggerToast('Knowledge bases saved successfully!');
                }}
                className="px-4 py-2 bg-black hover:bg-gray-800 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. ADD TOOLS MODAL */}
      {isToolsModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative font-inter border border-gray-100">
            <button
              onClick={() => setIsToolsModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-1">
              <div className="p-2 rounded-xl bg-gray-100 text-gray-700 border border-gray-200">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-poppins text-lg font-bold text-gray-900">Agent Tools Integration</h3>
                <p className="text-xs text-gray-500">Enable capabilities and APIs for your AI Agent</p>
              </div>
            </div>

            {/* Search Input */}
            <div className="my-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tools & integrations..."
                  value={toolSearchQuery}
                  onChange={(e) => setToolSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl mb-3 text-xs font-semibold font-poppins">
              {[
                { id: 'all', label: 'All Tools' },
                { id: 'search', label: 'Search & Data' },
                { id: 'code', label: 'Code & Math' },
                { id: 'apps', label: 'Workspace APIs' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveToolCategory(cat.id)}
                  className={`flex-1 py-1 text-center rounded-lg transition-all cursor-pointer ${
                    activeToolCategory === cat.id
                      ? 'bg-white text-gray-900 shadow-2xs font-bold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Tools List */}
            <div className="space-y-2 max-h-60 overflow-y-auto my-3 pr-1">
              {[
                { name: 'Web Search', desc: 'Google Search Grounding for up-to-date facts', cat: 'search' },
                { name: 'Python Interpreter', desc: 'Execute code and data calculations in sandbox', cat: 'code' },
                { name: 'Calculator & Math Engine', desc: 'High precision numerical formulas', cat: 'code' },
                { name: 'Google Drive Connector', desc: 'Access and search files in Google Workspace', cat: 'apps' },
                { name: 'Gmail Automator', desc: 'Draft and send emails automatically', cat: 'apps' },
                { name: 'SQL Executor', desc: 'Query databases and extract tables', cat: 'search' },
                { name: 'PDF OCR Parser', desc: 'Extract structured text from document images', cat: 'search' },
              ]
                .filter(
                  (tool) =>
                    (activeToolCategory === 'all' || tool.cat === activeToolCategory) &&
                    tool.name.toLowerCase().includes(toolSearchQuery.toLowerCase())
                )
                .map((tool) => {
                  const targetNode = nodes.find((n) => n.id === targetNodeForModal);
                  const isEnabled = targetNode?.attachedTools?.includes(tool.name);

                  return (
                    <div
                      key={tool.name}
                      onClick={() => {
                        setNodes((prev) =>
                          prev.map((n) => {
                            if (n.id === targetNodeForModal) {
                              const current = n.attachedTools || [];
                              return {
                                ...n,
                                attachedTools: isEnabled
                                  ? current.filter((item) => item !== tool.name)
                                  : [...current, tool.name],
                              };
                            }
                            return n;
                          })
                        );
                      }}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                        isEnabled
                          ? 'bg-gray-100 border-gray-300 text-gray-900 shadow-2xs font-semibold'
                          : 'bg-gray-50 hover:bg-gray-100/80 border-gray-200 text-gray-800'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold font-poppins flex items-center gap-1.5">
                          <span>{tool.name}</span>
                          {isEnabled && (
                            <span className="text-[10px] font-bold text-black bg-gray-200 px-1.5 py-0.2 rounded">
                              Active
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-gray-500 mt-0.5">{tool.desc}</div>
                      </div>

                      <div
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                          isEnabled ? 'bg-black' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full transition-transform ${
                            isEnabled ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t border-gray-100 pt-4 font-poppins">
              <button
                onClick={() => {
                  setIsToolsModalOpen(false);
                  triggerToast('Tool configuration updated!');
                }}
                className="px-4 py-2 bg-black hover:bg-gray-800 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* TOOL PROVIDERS MODAL (Screenshots 1 & 2) */}
      <ToolProvidersModal
        isOpen={isToolsModalOpen}
        onClose={() => setIsToolsModalOpen(false)}
        onSelectProvider={(provider: ProviderItem) => {
          setIsToolsModalOpen(false);
          setInspectorToolTitle(provider.name);
          setInspectorToolType('tool');
          setIsToolInspectorOpen(true);
          setIsRightInspectorOpen(false);
          triggerToast(`Opened configuration for ${provider.name}`);
        }}
      />

      {/* PUBLISHED TOAST MATCHING SCREENSHOT 8 */}
      {showPublishedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-950/95 text-white p-4 rounded-2xl shadow-2xl border border-gray-800 flex items-center gap-4 animate-in slide-in-from-bottom-5 duration-200 font-inter">
          <div>
            <div className="font-poppins text-xs font-bold text-white">Project published</div>
            <div className="text-[11px] text-gray-300">This project is now published</div>
          </div>
          <button
            onClick={() => setShowPublishedToast(false)}
            className="px-3 py-1.5 bg-white text-black font-poppins text-xs font-bold rounded-xl hover:bg-gray-100 transition-colors cursor-pointer shadow-xs"
          >
            Okay
          </button>
        </div>
      )}

      {/* SHARE MODAL */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        projectTitle={projectTitle}
        collaborators={[
          { id: 'c1', name: 'Ed Drobashenko', email: 'edrobashenko@stack-ai.com', avatar: 'E', color: 'bg-emerald-700', role: 'Owner' },
          { id: 'c2', name: 'Sarah Chen', email: 'sarah.chen@acme.com', avatar: 'S', color: 'bg-blue-600', role: 'Editor' },
          { id: 'c3', name: 'Alex Rivera', email: 'arivera@acme.com', avatar: 'A', color: 'bg-purple-600', role: 'Viewer' },
        ]}
      />
    </div>
  );
};
