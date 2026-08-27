import React, { useState, useEffect, useMemo } from 'react';
import { CamryLogo } from './CamryLogo';
import { Icon } from '@iconify/react';
import {
  ArrowLeft,
  Cpu,
  Shield,
  Play,
  Square,
  Copy,
  Sliders,
  Database,
  Server,
  Zap,
  ZoomIn,
  ZoomOut,
  Maximize2,
  LayoutGrid,
  X
} from 'lucide-react';

interface ModelStudioPageProps {
  modelTitle: string;
  onBack: () => void;
}

interface ModelNode {
  id: string;
  type: 'dataset' | 'architecture' | 'training' | 'safety' | 'deploy' | 'playground';
  title: string;
  x: number;
  y: number;
  width: number;
  status: 'READY' | 'TRAINING' | 'SUCCESS' | 'ERROR';
  details: Record<string, any>;
}

interface Connection {
  id: string;
  fromNodeId: string;
  toNodeId: string;
}

export const ModelStudioPage: React.FC<ModelStudioPageProps> = ({ modelTitle, onBack }) => {
  const [viewMode, setViewMode] = useState<'canvas' | 'overview'>('canvas');
  const [modelMode] = useState<'fine-tune' | 'from-scratch'>('fine-tune');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Guided Mode & Steps State
  const [isGuidedMode, setIsGuidedMode] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [hasPreprocess, setHasPreprocess] = useState(false);
  const [hasCompare, setHasCompare] = useState(false);

  // Validation overrides for the config "Next Step" gating
  const [datasetValidated, setDatasetValidated] = useState(true);
  const [preprocessValidated, setPreprocessValidated] = useState(true);
  const [modelArchValidated, setModelArchValidated] = useState(true);
  const [configValidated, setConfigValidated] = useState(true);
  const [compareValidated, setCompareValidated] = useState(true);
  const [evaluationValidated, setEvaluationValidated] = useState(true);
  const [deployValidated, setDeployValidated] = useState(true);

  // Canvas Pan & Zoom State
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 120, y: 150 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('ds-node');
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Define steps list dynamically
  const steps = useMemo(() => {
    return [
      { id: 'dataset', label: 'Dataset', nodeId: 'ds-node' },
      ...(hasPreprocess ? [{ id: 'preprocess', label: 'Preprocess', nodeId: 'prep-node' }] : []),
      { id: 'model', label: 'Model', nodeId: 'arch-node' },
      { id: 'config', label: 'Config', nodeId: 'arch-node' },
      { id: 'train', label: 'Train', nodeId: 'train-node' },
      ...(hasCompare ? [{ id: 'compare', label: 'Compare', nodeId: 'compare-node' }] : []),
      { id: 'evaluate', label: 'Evaluate', nodeId: 'eval-node' },
      { id: 'deploy', label: 'Deploy', nodeId: 'deploy-node' },
    ];
  }, [hasPreprocess, hasCompare]);

  // Agent Operations Nodes for Canvas Graph
  const [nodes, setNodes] = useState<ModelNode[]>([
    {
      id: 'ds-node',
      type: 'dataset',
      title: 'Agent Knowledge Ingestion',
      x: 60,
      y: 160,
      width: 280,
      status: 'SUCCESS',
      details: {
        source: 'SharePoint: Financial PDFs',
        tokens: '1.2M Tokens',
        vocab: 'Embeddings (3-small)',
        split: '80% Docs / 20% FAQs',
        seqLen: '8,192 Context',
      },
    },
    {
      id: 'arch-node',
      type: 'architecture',
      title: 'Agent Cognitive Model',
      x: 390,
      y: 160,
      width: 300,
      status: 'READY',
      details: {
        baseModel: 'Llama 3.1 8B Instruct (1M Context)',
        loraRank: 14,
        loraAlpha: 32,
        quantization: '4-bit NormalFloat (NF4)',
        learningRate: '2e-4',
        epochs: 3,
      },
    },
    {
      id: 'train-node',
      type: 'training',
      title: 'Agent Performance Simulator',
      x: 740,
      y: 160,
      width: 310,
      status: 'TRAINING',
      details: {
        cluster: 'Simulation Platform Server',
        step: 820,
        totalSteps: 1000,
        currentLoss: 0.184,
        tflops: '845 TFLOPS',
        vram: '68.4 / 80.0 GB',
      },
    },
    {
      id: 'eval-node',
      type: 'safety',
      title: 'Agent Safety & Guardrails',
      x: 1100,
      y: 80,
      width: 290,
      status: 'READY',
      details: {
        toxicityScore: '0.02% Violation (Pass)',
        hallucinationIndex: '0.1%',
        policyCheck: 'Compliant',
        redTeamSuite: 'Secured',
      },
    },
    {
      id: 'deploy-node',
      type: 'deploy',
      title: 'Agent Integration Gateway',
      x: 1100,
      y: 340,
      width: 290,
      status: 'SUCCESS',
      details: {
        endpoint: 'https://api.aistudio.build/v1/agents/risk-assessment/trigger',
        latency: '1.12s',
        throughput: '120 calls/min',
        authKey: 'sk_live_agent_98a72f019b84c30d',
      },
    },
    {
      id: 'play-node',
      type: 'playground',
      title: 'Agent Testing Playground',
      x: 1440,
      y: 210,
      width: 310,
      status: 'READY',
      details: {
        temperature: 0.2,
        topP: 0.95,
        maxTokens: 512,
        lastResponseTime: '1.12s',
      },
    },
  ]);

  // Dynamic Nodes derived state
  const currentNodes = useMemo(() => {
    let list = [...nodes];
    const hasPrepNode = list.some((n) => n.id === 'prep-node');
    if (hasPreprocess && !hasPrepNode) {
      list.push({
        id: 'prep-node',
        type: 'preprocess',
        title: 'Agent Data Preprocessor',
        x: 220,
        y: 280,
        width: 260,
        status: 'SUCCESS',
        details: {
          cleanStrategy: 'Dedup & Lowercase',
          embeddingModel: 'Text-Embedding-3-Small',
          chunkSize: 512,
          overlap: 64,
        } as any,
      });
    } else if (!hasPreprocess && hasPrepNode) {
      list = list.filter((n) => n.id !== 'prep-node');
    }

    const hasCompareNode = list.some((n) => n.id === 'compare-node');
    if (hasCompare && !hasCompareNode) {
      list.push({
        id: 'compare-node',
        type: 'compare',
        title: 'Agent Compare Engine',
        x: 900,
        y: 300,
        width: 280,
        status: 'SUCCESS',
        details: {
          experiments: 'Active (3 runs)',
          bestModel: 'Camry-3.5-Turbo-v2',
          metric: 'Win Rate: 84.2%',
        } as any,
      });
    } else if (!hasCompare && hasCompareNode) {
      list = list.filter((n) => n.id !== 'compare-node');
    }

    return list;
  }, [nodes, hasPreprocess, hasCompare]);

  // Dynamic Connections derived state
  const connections = useMemo(() => {
    let conns = [
      { id: 'c1', fromNodeId: 'ds-node', toNodeId: 'arch-node' },
      { id: 'c2', fromNodeId: 'arch-node', toNodeId: 'train-node' },
      { id: 'c3', fromNodeId: 'train-node', toNodeId: 'eval-node' },
      { id: 'c4', fromNodeId: 'train-node', toNodeId: 'deploy-node' },
      { id: 'c5', fromNodeId: 'deploy-node', toNodeId: 'play-node' },
    ];

    if (hasPreprocess) {
      conns = conns.filter((c) => c.id !== 'c1');
      conns.push({ id: 'c-prep-1', fromNodeId: 'ds-node', toNodeId: 'prep-node' });
      conns.push({ id: 'c-prep-2', fromNodeId: 'prep-node', toNodeId: 'arch-node' });
    }

    if (hasCompare) {
      conns = conns.filter((c) => c.id !== 'c3');
      conns.push({ id: 'c-comp-1', fromNodeId: 'train-node', toNodeId: 'compare-node' });
      conns.push({ id: 'c-comp-2', fromNodeId: 'compare-node', toNodeId: 'eval-node' });
    }

    return conns;
  }, [hasPreprocess, hasCompare]);

  // Training Execution State
  const [isTraining, setIsTraining] = useState(false);
  const [trainingStep, setTrainingStep] = useState(820);
  const [currentLoss, setCurrentLoss] = useState(0.184);

  // Playground Output State
  const [playgroundPrompt, setPlaygroundPrompt] = useState('Analyze Q3 balance sheet risks for high leverage and debt maturities.');
  const [playgroundOutput, setPlaygroundOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Camera Pan helper to center on a node
  const panToNode = (nodeId: string) => {
    const node = currentNodes.find((n) => n.id === nodeId);
    if (node) {
      const targetX = Math.round(300 - node.x * zoom);
      const targetY = Math.round(140 - node.y * zoom);
      setPan({ x: targetX, y: targetY });
    }
  };

  // Step clicking handler - auto-creates node if missing
  const handleStepClick = (index: number) => {
    const step = steps[index];
    if (!step) return;

    if (isGuidedMode) {
      const maxUnlockedIdx = completedSteps.length;
      if (index > maxUnlockedIdx) {
        triggerToast(`Step ${index + 1} locked: Complete Step ${maxUnlockedIdx + 1} first.`);
        return;
      }
    }

    // Auto-create/enable node if it doesn't exist yet
    if (step.id === 'preprocess' && !hasPreprocess) {
      setHasPreprocess(true);
      triggerToast('Preprocess node created & connected!');
    } else if (step.id === 'compare' && !hasCompare) {
      setHasCompare(true);
      triggerToast('Compare node created & connected!');
    }

    setCurrentStepIndex(index);
    setSelectedNodeId(step.nodeId);
    setTimeout(() => panToNode(step.nodeId), 60);
    triggerToast(`Active Step ${index + 1}: ${step.label}`);
  };

  // Check if current step is fully validated to move forward
  const isCurrentStepValid = useMemo(() => {
    const currentStep = steps[currentStepIndex];
    if (!currentStep) return false;
    
    switch (currentStep.id) {
      case 'dataset':
        return datasetValidated;
      case 'preprocess':
        return preprocessValidated;
      case 'model':
        return modelArchValidated;
      case 'config':
        return configValidated;
      case 'train':
        return trainingStep >= 1000;
      case 'compare':
        return compareValidated;
      case 'evaluate':
        return evaluationValidated;
      case 'deploy':
        return deployValidated;
      default:
        return true;
    }
  }, [
    currentStepIndex,
    steps,
    datasetValidated,
    preprocessValidated,
    modelArchValidated,
    configValidated,
    trainingStep,
    compareValidated,
    evaluationValidated,
    deployValidated,
  ]);

  // Click handler to advance steps
  const handleNextStep = () => {
    if (!isCurrentStepValid) {
      if (steps[currentStepIndex]?.id === 'train') {
        triggerToast('Please wait until training/simulation runs to 1000 steps!');
      } else {
        triggerToast('Please complete current step validation criteria first.');
      }
      return;
    }

    const currentStep = steps[currentStepIndex];
    
    if (!completedSteps.includes(currentStep.id)) {
      setCompletedSteps((prev) => [...prev, currentStep.id]);
    }

    if (currentStepIndex < steps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      const nextStep = steps[nextIdx];
      setSelectedNodeId(nextStep.nodeId);
      setTimeout(() => panToNode(nextStep.nodeId), 50);
      triggerToast(`Step Completed! Advanced to: ${nextStep.label}`);
    } else {
      triggerToast('All guided deployment pipeline steps are fully complete!');
    }
  };

  // Helper to dynamically insert preprocess step
  const handleInsertPreprocess = () => {
    if (hasPreprocess) return;
    setHasPreprocess(true);
    triggerToast('Optional step Preprocess inserted between Dataset and Model.');
  };

  // Helper to dynamically insert compare step
  const handleInsertCompare = () => {
    if (hasCompare) return;
    setHasCompare(true);
    triggerToast('Optional step Compare inserted between Train and Evaluate.');
  };

  // Simulate training loop
  useEffect(() => {
    if (!isTraining) return;
    const interval = setInterval(() => {
      setTrainingStep((prev) => {
        if (prev >= 1000) {
          setIsTraining(false);
          triggerToast('Training completed successfully! Final Eval Loss: 0.178');
          return 1000;
        }
        const nextStep = prev + 10;
        const newLoss = Math.max(0.15, currentLoss - 0.003 + (Math.random() * 0.002 - 0.001));
        setCurrentLoss(Number(newLoss.toFixed(3)));
        return nextStep;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [isTraining, currentLoss]);

  const handleRunInference = () => {
    setIsGenerating(true);
    setPlaygroundOutput('');
    const mockResponse = `[MODEL INFERENCE RESULT]
Based on the provided Q3 balance sheet metrics:
1. Debt-to-Equity Ratio: 2.14x (exceeds conservative threshold of 1.5x).
2. Interest Coverage Ratio: 3.8x (healthy cash flow backing current debt service).
3. Near-Term Maturities: $42M due within 12 months requires refinancing risk mitigation.
Recommendation: Proceed with conditional underwriting approval pending debt-service reserve account covenant.`;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < mockResponse.length) {
        setPlaygroundOutput(mockResponse.slice(0, currentIndex + 12));
        currentIndex += 12;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        triggerToast('Inference generated in 240ms (485 tokens/sec)');
      }
    }, 40);
  };

  // Pan canvas handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
    } else if (draggingNodeId) {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === draggingNodeId
            ? {
                ...n,
                x: Math.max(0, (e.clientX - pan.x) / zoom - dragOffset.x),
                y: Math.max(0, (e.clientY - pan.y) / zoom - dragOffset.y),
              }
            : n
        )
      );
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    setDraggingNodeId(null);
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#FAFAFA] text-[#0C0A09] font-sans overflow-hidden select-none">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 right-6 z-50 bg-black text-white px-4 py-2.5 rounded-md shadow-xl flex items-center gap-2 font-sans text-xs font-semibold animate-in slide-in-from-top-3 duration-200">
          <Zap className="w-4 h-4 text-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="h-13 bg-white border-b border-[#D6D3D1] px-4 flex items-center justify-between z-30 shrink-0 gap-3">
        {/* Left: Back & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 hover:bg-[#F5F5F4] rounded-md text-[#57534E] hover:text-[#0C0A09] transition-colors flex items-center gap-1.5 text-xs font-semibold font-sans cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Projects</span>
          </button>
          <span className="text-[#D6D3D1]">|</span>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-white border border-[#D6D3D1] flex items-center justify-center shadow-xs">
              <CamryLogo className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-sans text-sm font-semibold text-[#0C0A09] leading-none">
                  {modelTitle}
                </h1>
                <span className="bg-[#E7E5E4] border border-[#D6D3D1] text-[#292524] text-[10px] font-sans px-2 py-0.5 rounded-sm font-medium">
                  {modelMode === 'fine-tune' ? 'Cognitive Prompt Routing' : 'Multi-Agent Orchestrator'}
                </span>
              </div>
              <p className="text-[10px] text-[#78716C] font-mono mt-0.5">
                v1.0.4-agent • Simulation {trainingStep}/1000 • Gateway Live
              </p>
            </div>
          </div>
        </div>

        {/* Center: View Switcher & Guided Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-[#F5F5F4] p-0.5 rounded-md border border-[#D6D3D1] font-sans text-xs font-semibold">
            <button
              onClick={() => setViewMode('canvas')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-sm transition-all cursor-pointer ${
                viewMode === 'canvas' ? 'bg-white text-[#0C0A09] shadow-2xs font-semibold' : 'text-[#57534E] hover:text-[#0C0A09]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Agent Canvas Graph</span>
            </button>
            <button
              onClick={() => setViewMode('overview')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-sm transition-all cursor-pointer ${
                viewMode === 'overview' ? 'bg-white text-[#0C0A09] shadow-2xs font-semibold' : 'text-[#57534E] hover:text-[#0C0A09]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Stage Overview</span>
            </button>
          </div>

          {/* Segmented Control: Guided | Freeform (32px height, gray-100 track) */}
          <div className="flex items-center bg-[#E7E5E4] p-0.5 rounded-md border border-[#D6D3D1] font-sans text-xs font-semibold h-8">
            <button
              onClick={() => {
                setIsGuidedMode(true);
                triggerToast('Guided Mode Enabled: pipeline stages gated & synchronized.');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 h-7 rounded-sm transition-all cursor-pointer ${
                isGuidedMode
                  ? 'bg-[#0C0A09] text-white shadow-2xs font-semibold'
                  : 'text-[#57534E] hover:text-[#0C0A09] bg-transparent'
              }`}
              title="Guided Mode: structured linear pipeline steps with step gating"
            >
              <span>Guided</span>
            </button>
            <button
              onClick={() => {
                setIsGuidedMode(false);
                triggerToast('Freeform Mode Enabled: pipeline stages fully unlocked.');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 h-7 rounded-sm transition-all cursor-pointer ${
                !isGuidedMode
                  ? 'bg-[#0C0A09] text-white shadow-2xs font-semibold'
                  : 'text-[#57534E] hover:text-[#0C0A09] bg-transparent'
              }`}
              title="Freeform Mode: edit any node in any order without step gating"
            >
              <span>Freeform</span>
            </button>
          </div>

          {/* Auto-Align button */}
          <button
            onClick={() => {
              setNodes((prev) =>
                prev.map((n, idx) => ({
                  ...n,
                  x: 60 + idx * 310,
                  y: idx % 2 === 0 ? 160 : 200,
                }))
              );
              setPan({ x: 80, y: 140 });
              triggerToast('Canvas nodes auto-aligned!');
            }}
            className="h-8 px-2.5 bg-white border border-[#D6D3D1] hover:bg-[#F5F5F4] text-[#57534E] hover:text-[#0C0A09] rounded-md text-xs font-semibold font-sans transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
            title="Auto-align canvas nodes layout"
          >
            <Icon icon="ph:magic-wand" className="w-3.5 h-3.5 text-[#57534E]" />
            <span>Auto-Align</span>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTraining(!isTraining)}
            className="px-3 py-1.5 rounded-md text-xs font-semibold font-sans transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs bg-[#0C0A09] hover:bg-[#1C1917] text-white"
          >
            {isTraining ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isTraining ? 'Pause Simulation' : 'Run Simulation'}</span>
          </button>

          <button
            onClick={handleRunInference}
            className="px-3 py-1.5 bg-white border border-[#D6D3D1] hover:bg-[#F5F5F4] text-[#0C0A09] rounded-md text-xs font-semibold font-sans transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
          >
            <Zap className="w-3.5 h-3.5 text-[#0C0A09]" />
            <span>Test Agent Trigger</span>
          </button>
        </div>
      </header>

      {/* PERSISTENT STEP RAIL */}
      {viewMode === 'canvas' && (
        <div className="h-14 bg-white border-b border-[#D6D3D1] px-6 flex items-center justify-between shrink-0 relative z-20 select-none">
          {/* Left side running count in IBM Plex Mono */}
          <div className="w-36 flex items-center shrink-0">
            <span className="font-mono text-xs text-[#57534E] font-medium select-none">
              Step {String(currentStepIndex + 1).padStart(2, '0')} of {String(steps.length).padStart(2, '0')}
            </span>
          </div>

          {/* Center progress track */}
          <div className="flex-1 max-w-3xl mx-auto relative flex items-center justify-between h-full px-4">
            {/* Background line connecting badge centers */}
            <div className="absolute left-6 right-6 top-[20px] h-[2px] bg-[#E7E5E4] z-0" />

            {/* Active progress fill */}
            <div
              className="absolute left-6 top-[20px] h-[2px] bg-[#0C0A09] z-0 transition-all duration-300"
              style={{
                width: `calc((100% - 48px) * ${
                  steps.length > 1
                    ? Math.min(completedSteps.length, steps.length - 1) / (steps.length - 1)
                    : 0
                })`,
              }}
            />

            {steps.map((step, idx) => {
              const isCompleted = completedSteps.includes(step.id);
              const isCurrent = currentStepIndex === idx;

              return (
                <div
                  key={step.id}
                  onClick={() => handleStepClick(idx)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  {/* Badge */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono transition-all duration-200 border ${
                      isCurrent
                        ? 'bg-[#0C0A09] border-[#0C0A09] text-white font-bold scale-105 ring-2 ring-offset-2 ring-[#0C0A09]/20'
                        : isCompleted
                        ? 'bg-[#0C0A09] border-[#0C0A09] text-white'
                        : 'bg-white border-[#D6D3D1] text-[#78716C] group-hover:border-[#A8A29E]'
                    }`}
                  >
                    {isCompleted ? (
                      <Icon icon="ph:check-bold" className="w-3 h-3 text-white" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>

                  {/* Label (eyebrow style: 10px uppercase, +0.08em) */}
                  <span
                    className={`mt-1 whitespace-nowrap text-[10px] uppercase tracking-[0.08em] font-semibold font-sans transition-colors ${
                      isCurrent
                        ? 'text-[#0C0A09] font-bold'
                        : isCompleted
                        ? 'text-[#57534E]'
                        : 'text-[#78716C] group-hover:text-[#0C0A09]'
                    }`}
                  >
                    {step.label}
                  </span>

                  {/* Interactive Dynamic Optional Step insert affordance on hover over connector segment */}
                  {idx < steps.length - 1 && (
                    <div className="absolute top-[3px] left-[calc(50%+18px)] z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden lg:block pointer-events-auto">
                      {step.id === 'dataset' && !hasPreprocess && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInsertPreprocess();
                          }}
                          className="w-4 h-4 rounded-full bg-white border border-[#D6D3D1] hover:border-[#0C0A09] text-[#78716C] hover:text-[#0C0A09] shadow-2xs flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                          title="Insert Preprocess step"
                        >
                          <Icon icon="ph:plus" className="w-3 h-3" />
                        </button>
                      )}
                      {step.id === 'train' && !hasCompare && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInsertCompare();
                          }}
                          className="w-4 h-4 rounded-full bg-white border border-[#D6D3D1] hover:border-[#0C0A09] text-[#78716C] hover:text-[#0C0A09] shadow-2xs flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                          title="Insert Compare step"
                        >
                          <Icon icon="ph:plus" className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right side options or indicators */}
          <div className="w-36 flex items-center gap-2 justify-end shrink-0">
            {hasPreprocess && (
              <span className="text-[9px] bg-[#F5F5F4] border border-[#D6D3D1] text-[#292524] font-semibold px-1.5 py-0.5 rounded-sm uppercase tracking-wider font-sans">
                Prep
              </span>
            )}
            {hasCompare && (
              <span className="text-[9px] bg-[#F5F5F4] border border-[#D6D3D1] text-[#292524] font-semibold px-1.5 py-0.5 rounded-sm uppercase tracking-wider font-sans">
                Compare
              </span>
            )}
          </div>
        </div>
      )}

      {/* MAIN VIEW AREA */}
      {viewMode === 'canvas' ? (
        <div className="flex-1 flex overflow-hidden relative">
          {/* Canvas Graph Window */}
          <div
            className="flex-1 bg-[#FAFAFA] relative overflow-hidden cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          >
            {/* SVG Grid Background */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <defs>
                <pattern id="grid-pattern" width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="12" cy="12" r="1" fill="#D6D3D1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern)" />
            </svg>

            {/* Transform Container */}
            <div
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: '0 0',
              }}
              className="absolute inset-0 transition-transform duration-75"
            >
              {/* SVG Connecting Cables */}
              <svg className="absolute inset-0 w-[3000px] h-[3000px] pointer-events-none overflow-visible z-0">
                {connections.map((conn) => {
                  const fromNode = currentNodes.find((n) => n.id === conn.fromNodeId);
                  const toNode = currentNodes.find((n) => n.id === conn.toNodeId);
                  if (!fromNode || !toNode) return null;

                  const x1 = fromNode.x + fromNode.width;
                  const y1 = fromNode.y + 60;
                  const x2 = toNode.x;
                  const y2 = toNode.y + 60;
                  const dx = Math.abs(x2 - x1) * 0.5;

                  const pathData = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

                  const getNodeStepIndex = (nodeId: string) => {
                    if (nodeId === 'play-node') return steps.length - 1;
                    const idx = steps.findIndex((s) => s.nodeId === nodeId);
                    return idx === -1 ? 99 : idx;
                  };

                  const isConnDimmed = isGuidedMode && (getNodeStepIndex(conn.fromNodeId) > currentStepIndex || getNodeStepIndex(conn.toNodeId) > currentStepIndex);

                  return (
                    <g key={conn.id} className={isConnDimmed ? 'opacity-15' : 'opacity-100'}>
                      <path
                        d={pathData}
                        fill="none"
                        stroke="#A8A29E"
                        strokeWidth="3"
                        strokeDasharray="6 4"
                        className="opacity-70"
                      />
                      <path
                        d={pathData}
                        fill="none"
                        stroke="#0C0A09"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Model Nodes */}
              {currentNodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                
                const getNodeStepIndex = (nodeId: string) => {
                  if (nodeId === 'play-node') return steps.length - 1;
                  const idx = steps.findIndex((s) => s.nodeId === nodeId);
                  return idx === -1 ? 99 : idx;
                };

                const isDimmed = isGuidedMode && getNodeStepIndex(node.id) > currentStepIndex;
                const isCurrentNode = isGuidedMode && steps[currentStepIndex]?.nodeId === node.id;

                return (
                  <div
                    key={node.id}
                    onClick={() => {
                      if (isDimmed) {
                        const stepIndex = getNodeStepIndex(node.id);
                        triggerToast(`Step ${stepIndex + 1} is locked. Complete previous steps to unlock.`);
                        return;
                      }
                      setSelectedNodeId(node.id);
                    }}
                    onMouseDown={(e) => {
                      if (isDimmed) {
                        e.stopPropagation();
                        return;
                      }
                      e.stopPropagation();
                      setSelectedNodeId(node.id);
                      setDraggingNodeId(node.id);
                      setDragOffset({
                        x: (e.clientX - pan.x) / zoom - node.x,
                        y: (e.clientY - pan.y) / zoom - node.y,
                      });
                    }}
                    style={{
                      left: `${node.x}px`,
                      top: `${node.y}px`,
                      width: `${node.width}px`,
                    }}
                    className={`absolute bg-white border rounded-lg shadow-card transition-all duration-200 cursor-pointer z-10 font-sans ${
                      isDimmed
                        ? 'opacity-30 pointer-events-none'
                        : isCurrentNode
                        ? 'border-2 border-[#0C0A09] ring-4 ring-[#0C0A09]/10 shadow-panel'
                        : isSelected
                        ? 'border-[#0C0A09] ring-2 ring-[#0C0A09]/10 shadow-panel'
                        : 'border-[#D6D3D1] hover:border-[#A8A29E]'
                    }`}
                  >
                    {/* Node Header */}
                    <div className="p-3.5 border-b border-[#E7E5E4] flex items-center justify-between bg-[#F5F5F4] rounded-t-lg">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-sm bg-[#0C0A09] text-white">
                          {node.type === 'dataset' && <Database className="w-3.5 h-3.5" />}
                          {node.type === 'architecture' && <Sliders className="w-3.5 h-3.5" />}
                          {node.type === 'training' && <Cpu className="w-3.5 h-3.5" />}
                          {node.type === 'safety' && <Shield className="w-3.5 h-3.5" />}
                          {node.type === 'deploy' && <Server className="w-3.5 h-3.5" />}
                          {node.type === 'playground' && <Zap className="w-3.5 h-3.5" />}
                        </div>
                        <h3 className="font-sans text-xs font-semibold text-[#0C0A09]">
                          {node.title}
                        </h3>
                      </div>

                      <span
                        className="text-[9px] font-bold px-2 py-0.5 rounded-sm border border-[#D6D3D1] bg-white text-[#292524] uppercase tracking-wider"
                      >
                        {node.type === 'training' && isTraining ? 'TRAINING' : node.status}
                      </span>
                    </div>

                    {/* Node Summary Body */}
                    <div className="p-3.5 space-y-2 text-xs">
                      {node.type === 'dataset' && (
                        <div className="space-y-1 text-[11px]">
                          <div className="text-[#57534E] font-medium truncate">{node.details.source}</div>
                          <div className="flex justify-between text-[#292524]">
                            <span>Corpus:</span>
                            <strong className="font-mono">{node.details.tokens}</strong>
                          </div>
                          <div className="flex justify-between text-[#292524]">
                            <span>Split:</span>
                            <strong className="font-sans font-medium">{node.details.split}</strong>
                          </div>
                        </div>
                      )}

                      {node.type === 'architecture' && (
                        <div className="space-y-1 text-[11px]">
                          <div className="text-[#0C0A09] font-semibold truncate">{node.details.baseModel}</div>
                          <div className="flex justify-between text-[#292524]">
                            <span>LoRA Rank / Alpha:</span>
                            <strong className="font-mono">r={node.details.loraRank}, α={node.details.loraAlpha}</strong>
                          </div>
                          <div className="text-[#57534E] text-[10px]">{node.details.quantization}</div>
                        </div>
                      )}

                      {node.type === 'training' && (
                        <div className="space-y-2 text-[11px]">
                          <div className="flex justify-between text-[#292524] font-semibold">
                            <span>Progress: Step {trainingStep}/1000</span>
                            <span className="font-mono text-[#0C0A09]">Loss: {currentLoss}</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#E7E5E4] rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-[#0C0A09] transition-all duration-300"
                              style={{ width: `${(trainingStep / 1000) * 100}%` }}
                            />
                          </div>
                          <div className="text-[10px] text-[#78716C] font-mono">{node.details.cluster}</div>
                        </div>
                      )}

                      {node.type === 'safety' && (
                        <div className="space-y-1 text-[11px]">
                          <div className="flex justify-between text-[#292524]">
                            <span>Toxicity Score:</span>
                            <strong className="font-mono text-[#0C0A09]">{node.details.toxicityScore}</strong>
                          </div>
                          <div className="flex justify-between text-[#292524]">
                            <span>Hallucination:</span>
                            <strong className="font-mono text-[#0C0A09]">{node.details.hallucinationIndex}</strong>
                          </div>
                        </div>
                      )}

                      {node.type === 'deploy' && (
                        <div className="space-y-1 text-[11px]">
                          <div className="text-[#57534E] font-sans truncate">{node.details.endpoint}</div>
                          <div className="flex justify-between text-[#292524]">
                            <span>Latency / Throughput:</span>
                            <strong className="text-[#0C0A09] font-mono">{node.details.latency} • {node.details.throughput}</strong>
                          </div>
                        </div>
                      )}

                      {node.type === 'playground' && (
                        <div className="space-y-1 text-[11px]">
                          <div className="text-[#292524] font-medium">Ready for streaming inference prompt execution.</div>
                          <div className="text-[10px] text-[#78716C] font-mono">Temp: {node.details.temperature} • TopP: {node.details.topP}</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Left Zoom Controls */}
            <div className="absolute bottom-6 left-6 z-20 flex items-center bg-white border border-[#D6D3D1] rounded-md p-1 shadow-card gap-1 font-sans text-xs font-bold">
              <button
                onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}
                className="p-2 hover:bg-[#F5F5F4] rounded-sm transition-colors cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 text-[#44403C]" />
              </button>
              <span className="px-2 font-mono text-[#0C0A09] text-xs font-semibold">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
                className="p-2 hover:bg-[#F5F5F4] rounded-sm transition-colors cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 text-[#44403C]" />
              </button>
              <button
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 40, y: 40 });
                }}
                className="p-2 hover:bg-[#F5F5F4] rounded-sm transition-colors cursor-pointer"
                title="Reset Frame"
              >
                <Maximize2 className="w-4 h-4 text-[#44403C]" />
              </button>
            </div>
          </div>

          {/* Right Node Inspector Drawer */}
          {selectedNode && (
            <aside className="w-96 bg-white border-l border-[#D6D3D1] flex flex-col z-30 shadow-panel animate-in slide-in-from-right duration-200 font-sans">
              {/* Drawer Header */}
              <div className="p-4 border-b border-[#D6D3D1] flex items-center justify-between bg-[#F5F5F4]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-sm bg-[#0C0A09] text-white">
                    {selectedNode.type === 'dataset' && <Database className="w-4 h-4" />}
                    {selectedNode.type === 'architecture' && <Sliders className="w-4 h-4" />}
                    {selectedNode.type === 'training' && <Cpu className="w-4 h-4" />}
                    {selectedNode.type === 'safety' && <Shield className="w-4 h-4" />}
                    {selectedNode.type === 'deploy' && <Server className="w-4 h-4" />}
                    {selectedNode.type === 'playground' && <Zap className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="font-sans text-xs font-semibold text-[#0C0A09]">{selectedNode.title}</h3>
                    <p className="text-[10px] text-[#78716C] uppercase tracking-[0.08em] font-semibold font-sans">
                      {selectedNode.type} Node Settings
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedNodeId(null)}
                  className="p-1.5 hover:bg-[#F5F5F4] rounded-md text-[#57534E] hover:text-[#0C0A09] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
                {selectedNode.type === 'dataset' && (
                  <div className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="font-semibold text-[#292524] font-sans">Dataset Source Repository</span>
                      <input
                        type="text"
                        defaultValue={selectedNode.details.source}
                        className="w-full p-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-sans text-[#0C0A09]"
                      />
                    </label>

                    <div className="p-3 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md space-y-2">
                      <div className="flex justify-between text-[#292524]">
                        <span>Total Corpus Tokens:</span>
                        <strong className="font-mono">{selectedNode.details.tokens}</strong>
                      </div>
                      <div className="flex justify-between text-[#292524]">
                        <span>Tokenizer Vocab:</span>
                        <strong className="font-mono">{selectedNode.details.vocab}</strong>
                      </div>
                      <div className="flex justify-between text-[#292524]">
                        <span>Sequence Length:</span>
                        <strong className="font-mono">{selectedNode.details.seqLen}</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => triggerToast('Dataset re-indexed & tokenized!')}
                      className="w-full py-2.5 bg-[#0C0A09] hover:bg-[#1C1917] text-white rounded-md font-sans font-medium text-xs transition-all shadow-2xs"
                    >
                      Re-tokenize Corpus
                    </button>
                  </div>
                )}

                {selectedNode.type === 'architecture' && (
                  <div className="space-y-4 font-sans">
                    <label className="block space-y-1.5">
                      <span className="font-semibold text-[#292524] font-sans">Base Cognitive LLM</span>
                      <select className="w-full p-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-sans text-[#0C0A09] focus:outline-none">
                        <option>Meta Llama 3.1 8B Instruct (1M Context)</option>
                        <option>Meta Llama 3.1 70B Instruct</option>
                        <option>Gemini 1.5 Flash</option>
                        <option>Gemini 1.5 Pro</option>
                      </select>
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                      <label className="space-y-1">
                        <span className="font-semibold text-[#292524] font-sans">System Rules Count</span>
                        <input
                          type="number"
                          defaultValue={14}
                          className="w-full p-2 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-mono text-[#0C0A09]"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="font-semibold text-[#292524] font-sans">Memory Window</span>
                        <input
                          type="number"
                          defaultValue={8192}
                          className="w-full p-2 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-mono text-[#0C0A09]"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="font-semibold text-[#292524] font-sans">Agent Routing Mode</span>
                      <select className="w-full p-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-sans text-[#0C0A09] focus:outline-none">
                        <option>Single-Step Prompt (Low Latency)</option>
                        <option>CoT Reasoning (Multi-Step)</option>
                        <option>Dynamic Router (Auto-select)</option>
                      </select>
                    </label>
                  </div>
                )}

                {selectedNode.type === 'training' && (
                  <div className="space-y-4">
                    <div className="p-3.5 bg-[#0C0A09] text-white rounded-md space-y-2">
                      <div className="flex justify-between font-semibold font-sans text-xs text-[#E7E5E4]">
                        <span>Agent Success Accuracy</span>
                        <span className="text-[#FAFAFA] font-mono">98.4%</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-[#A8A29E]">
                        <span>Completed Runs:</span>
                        <span className="font-mono">{trainingStep} / 1000</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-[#A8A29E]">
                        <span>Simulation Latency:</span>
                        <span className="font-mono">0.85s avg</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="font-semibold text-[#292524] font-sans">Simulator Configuration</span>
                      <select className="w-full p-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-sans text-[#0C0A09] focus:outline-none">
                        <option>Standard Adversarial Prompts</option>
                        <option>High-Throughput Parallel Suite</option>
                        <option>Hallucination Stress Test</option>
                      </select>
                    </div>

                    <button
                      onClick={() => setIsTraining(!isTraining)}
                      className="w-full py-2.5 rounded-md text-xs font-medium font-sans transition-all shadow-2xs flex items-center justify-center gap-2 bg-[#0C0A09] hover:bg-[#1C1917] text-white cursor-pointer"
                    >
                      {isTraining ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      <span>{isTraining ? 'Pause Pipeline Execution' : 'Run Pipeline Execution'}</span>
                    </button>
                  </div>
                )}

                {selectedNode.type === 'deploy' && (
                  <div className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="font-semibold text-[#292524] font-sans">vLLM Inference API Endpoint</span>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          readOnly
                          value={selectedNode.details.endpoint}
                          className="w-full p-2 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-mono text-[#0C0A09]"
                        />
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(selectedNode.details.endpoint);
                            triggerToast('Endpoint URL copied!');
                          }}
                          className="p-2 bg-[#E7E5E4] hover:bg-[#D6D3D1] rounded-md text-[#0C0A09] transition-colors cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </label>

                    <div className="p-3 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md space-y-2 text-xs">
                      <div className="flex justify-between text-[#292524]">
                        <span>API Latency:</span>
                        <strong className="text-[#0C0A09] font-mono">{selectedNode.details.latency}</strong>
                      </div>
                      <div className="flex justify-between text-[#292524]">
                        <span>Throughput:</span>
                        <strong className="text-[#0C0A09] font-mono">{selectedNode.details.throughput}</strong>
                      </div>
                    </div>
                  </div>
                )}

                {selectedNode.type === 'playground' && (
                  <div className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="font-semibold text-[#292524] font-sans">Test Prompt Input</span>
                      <textarea
                        rows={3}
                        value={playgroundPrompt}
                        onChange={(e) => setPlaygroundPrompt(e.target.value)}
                        className="w-full p-2.5 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md text-xs font-sans text-[#0C0A09] focus:outline-none focus:ring-1 focus:ring-[#A8A29E]"
                      />
                    </label>

                    <button
                      onClick={handleRunInference}
                      disabled={isGenerating}
                      className="w-full py-2.5 bg-[#0C0A09] hover:bg-[#1C1917] text-white rounded-md text-xs font-medium font-sans transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>{isGenerating ? 'Generating Response...' : 'Execute Test Inference'}</span>
                    </button>

                    {playgroundOutput && (
                      <div className="p-3 bg-[#0C0A09] text-[#FAFAFA] rounded-md text-xs font-mono leading-relaxed whitespace-pre-wrap border border-[#D6D3D1]">
                        {playgroundOutput}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Drawer Footer with Next Step validation */}
              <div className="p-4 border-t border-[#D6D3D1] bg-[#FAFAFA] space-y-3 shrink-0">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#57534E] font-medium font-sans">
                    Current Stage Status:
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isCurrentStepValid ? 'bg-[#0C0A09] animate-pulse' : 'bg-[#78716C]'
                      }`}
                    />
                    <span className={isCurrentStepValid ? 'text-[#0C0A09]' : 'text-[#78716C]'}>
                      {isCurrentStepValid ? 'READY TO ADVANCE' : 'VALIDATION REQUIRED'}
                    </span>
                  </div>
                </div>

                {/* Validation Info Checkboxes */}
                <div className="bg-white border border-[#E7E5E4] rounded-md p-2.5 space-y-1.5 text-[10px] text-[#57534E] font-sans">
                  {steps[currentStepIndex]?.id === 'dataset' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={datasetValidated}
                        onChange={(e) => setDatasetValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Dataset fully indexed & schema validated</span>
                    </label>
                  )}
                  {steps[currentStepIndex]?.id === 'preprocess' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={preprocessValidated}
                        onChange={(e) => setPreprocessValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Features cleansed & normalization active</span>
                    </label>
                  )}
                  {steps[currentStepIndex]?.id === 'model' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={modelArchValidated}
                        onChange={(e) => setModelArchValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Cognitive LLM backbone assigned</span>
                    </label>
                  )}
                  {steps[currentStepIndex]?.id === 'config' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={configValidated}
                        onChange={(e) => setConfigValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Agent Routing Mode & System Rules set</span>
                    </label>
                  )}
                  {steps[currentStepIndex]?.id === 'train' && (
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                          trainingStep >= 1000 ? 'bg-[#0C0A09] border-[#0C0A09]' : 'border-[#D6D3D1]'
                        }`}
                      >
                        {trainingStep >= 1000 && <Icon icon="ph:check-bold" className="w-2.5 h-2.5 text-white" />}
                      </div>
                      <span>
                        Simulation execution: {trainingStep}/1000 runs ({Math.min(100, Math.round(trainingStep / 10))}% complete)
                      </span>
                    </div>
                  )}
                  {steps[currentStepIndex]?.id === 'compare' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={compareValidated}
                        onChange={(e) => setCompareValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Multi-agent experiment runs approved</span>
                    </label>
                  )}
                  {steps[currentStepIndex]?.id === 'evaluate' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={evaluationValidated}
                        onChange={(e) => setEvaluationValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Performance stress testing suite passed</span>
                    </label>
                  )}
                  {steps[currentStepIndex]?.id === 'deploy' && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={deployValidated}
                        onChange={(e) => setDeployValidated(e.target.checked)}
                        className="rounded border-[#D6D3D1] text-[#0C0A09] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-black"
                      />
                      <span>Deployment endpoints synchronized & live</span>
                    </label>
                  )}
                </div>

                <button
                  onClick={handleNextStep}
                  disabled={!isCurrentStepValid}
                  className={`w-full py-2.5 rounded-md font-sans font-medium text-xs transition-all shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer ${
                    isCurrentStepValid
                      ? 'bg-black text-white hover:bg-neutral-800'
                      : 'bg-[#F5F5F4] border border-[#D6D3D1] text-[#A8A29E] cursor-not-allowed'
                  }`}
                >
                  <span>
                    {currentStepIndex < steps.length - 1
                      ? `Complete Step ${currentStepIndex + 1} & Advance`
                      : 'All Pipeline Steps Complete!'}
                  </span>
                  <Icon icon="ph:arrow-right-bold" className="w-3.5 h-3.5" />
                </button>
              </div>
            </aside>
          )}
        </div>
      ) : (
        /* Stage Overview Mode */
        <main className="flex-1 overflow-y-auto p-6 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="bg-white border border-[#D6D3D1] rounded-lg p-6 shadow-card space-y-6">
              <h2 className="text-sm font-semibold font-sans text-[#0C0A09] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#44403C]" />
                <span>Agent Pipeline Architecture Overview</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md space-y-2">
                  <div className="font-semibold font-sans text-xs text-[#0C0A09]">Cognitive LLM Backbone</div>
                  <div className="text-xs text-[#57534E] font-sans">Meta Llama 3.1 8B Instruct</div>
                </div>

                <div className="p-4 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md space-y-2">
                  <div className="font-semibold font-sans text-xs text-[#0C0A09]">Simulation Success Rate</div>
                  <div className="text-xs text-[#0C0A09] font-bold font-mono">98.4% (Simulation {trainingStep}/1000)</div>
                </div>

                <div className="p-4 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md space-y-2">
                  <div className="font-semibold font-sans text-xs text-[#0C0A09]">Agent Gateway Webhook</div>
                  <div className="text-xs text-[#57534E] font-sans">Live Trigger Integration Active</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
