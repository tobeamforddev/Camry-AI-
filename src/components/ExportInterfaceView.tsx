import React, { useState } from 'react';
import {
  FileText,
  MessageSquare,
  Globe,
  Database,
  Code,
  MessageCircle,
  Send,
  Upload,
  Check,
  Copy,
  CheckCircle2,
  Lock,
  ShieldCheck,
  ExternalLink,
  Pencil,
  Trash2,
  FileCheck,
  Link as LinkIcon,
  RotateCcw,
  Sparkles,
  Bot,
  Play,
} from 'lucide-react';
import { Icon } from '@iconify/react';

export const ExportInterfaceView: React.FC = () => {
  const [selectedInterface, setSelectedInterface] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showPublishedToast, setShowPublishedToast] = useState(true);

  // Form Editor Mode vs Live Form Runner Mode State
  const [formMode, setFormMode] = useState<'editor' | 'runner'>('editor');

  // Form Editor Settings
  const [customSubdomain, setCustomSubdomain] = useState('acme.stack-ai.com');
  const [allowedUrls, setAllowedUrls] = useState('https://mywebsite.com/');
  const [enablePassword, setEnablePassword] = useState(false);
  const [enableSso, setEnableSso] = useState(false);
  const [savedSettings, setSavedSettings] = useState(false);

  // Form Runner Execution State (Images 6, 7, 8)
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([
    'Bank Statement.pdf',
    'ID.pdf',
    'Proof of Income.pdf',
  ]);
  const [runnerInput, setRunnerInput] = useState('Respond in bullet points');
  const [isRunning, setIsRunning] = useState(false);
  const [runProgress, setRunProgress] = useState(0);
  const [hasRun, setHasRun] = useState(true); // Default loaded with example output as in Image 7/8
  const [showSources, setShowSources] = useState(true);

  // Chat Assistant State
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: 'Hello! I am your Loan Underwriting Assistant. Upload your loan application documents or ask me any underwriting questions.',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const publishedUrl = 'https://www.stack-ai.com/ai-webpage/693233661a6e239463d7ebb4-7LHsF58aWRtfRk4JZ8TPeX';

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(publishedUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleRunForm = () => {
    setIsRunning(true);
    setRunProgress(15);
    setHasRun(false);

    const interval = setInterval(() => {
      setRunProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          setIsRunning(false);
          setHasRun(true);
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };

  const handleSendChat = () => {
    if (!inputMsg.trim()) return;
    const userText = inputMsg;
    setChatMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setInputMsg('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Underwriting Analysis for "${userText}": Risk Level Low. Credit Score 760 verified. Loan approval recommended up to $300,000 based on Guidelines 2026.`,
        },
      ]);
    }, 1000);
  };

  const interfaceOptions = [
    { id: 'Form', label: 'Form', desc: 'Web form interface for user input', icon: FileText, category: 'user' },
    { id: 'Chat Assistant', label: 'Chat Assistant', desc: 'Conversational chat assistant interface', icon: MessageSquare, category: 'user' },
    { id: 'Website Chatbot', label: 'Website Chatbot', desc: 'Embeddable widget for external websites', icon: Globe, category: 'user' },
    { id: 'Batch', label: 'Batch', desc: 'Process multiple CSV rows in batch', icon: Database, category: 'user' },
    { id: 'API', label: 'API', desc: 'REST API & Python/JS SDKs', icon: Code, category: 'api' },
    { id: 'Slack App', label: 'Slack App', desc: 'Slack bot integration', icon: MessageCircle, category: 'deprecated' },
    { id: 'Microsoft Teams', label: 'Microsoft Teams', desc: 'Teams bot integration', icon: Icon, logo: 'logos:microsoft-teams', category: 'deprecated' },
  ];

  return (
    <div className="flex flex-1 h-full w-full bg-[#fafafa] font-inter overflow-hidden relative">
      {/* 1. LEFT CANVAS / INTERFACE VIEW AREA */}
      <div className="flex-1 h-full flex flex-col relative overflow-y-auto">
        {!selectedInterface ? (
          /* CONCENTRIC GRAPHIC RINGS MATCHING SCREENSHOT 4 */
          <div className="flex-1 flex flex-col items-center justify-center text-center relative p-8 my-auto animate-in fade-in duration-300">
            {/* Concentric Background Rings */}
            <div className="absolute w-[500px] h-[500px] rounded-full border border-gray-200/50 pointer-events-none" />
            <div className="absolute w-[380px] h-[380px] rounded-full border border-gray-200/70 pointer-events-none" />
            <div className="absolute w-[260px] h-[260px] rounded-full border border-gray-200 pointer-events-none" />

            {/* Central Fan Cards Graphic */}
            <div className="relative z-10 mb-8 flex items-center justify-center gap-2">
              <div className="w-20 h-14 bg-white rounded-xl shadow-lg border border-gray-100 p-2 transform -rotate-12 translate-x-4 opacity-70">
                <div className="w-3 h-3 rounded-full bg-gray-200 mb-1" />
                <div className="w-12 h-1 bg-gray-100 rounded" />
              </div>

              <div className="w-24 h-16 bg-white rounded-xl shadow-xl border border-gray-200 p-2.5 z-10 transform translate-y-1">
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-black" />
                  <div className="w-8 h-1 bg-gray-200 rounded" />
                </div>
                <div className="w-14 h-1 bg-gray-100 rounded mb-1" />
                <div className="w-10 h-1 bg-gray-100 rounded" />
              </div>

              <div className="w-20 h-14 bg-white rounded-xl shadow-lg border border-gray-100 p-2 transform rotate-12 -translate-x-4 opacity-70">
                <div className="w-4 h-1 bg-gray-200 rounded mb-1" />
                <div className="w-10 h-1 bg-gray-100 rounded" />
              </div>
            </div>

            <h3 className="font-poppins text-base font-bold text-gray-900 z-10">
              You haven't chosen an interface yet.
            </h3>
            <p className="text-xs text-gray-500 mt-1 max-w-xs z-10">
              Select an interface type from the right panel to test and publish your agent.
            </p>
          </div>
        ) : selectedInterface === 'Form' && formMode === 'editor' ? (
          /* FORM INTERFACE EDITOR MODE MATCHING SCREENSHOT 5 */
          <div className="flex-1 flex flex-col h-full bg-[#f3f4f6] p-6 overflow-y-auto animate-in fade-in duration-200">
            {/* Top Published Interface Bar */}
            <div className="bg-white rounded-2xl border border-gray-200 p-3 mb-4 shadow-2xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-xs font-semibold text-gray-500 font-poppins shrink-0">Published Interface</span>
                <input
                  type="text"
                  readOnly
                  value={publishedUrl}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-mono text-gray-700 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleCopyUrl}
                  className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold font-poppins"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  onClick={() => setFormMode('runner')}
                  className="px-3.5 py-1.5 bg-black hover:bg-gray-800 text-white rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold font-poppins shadow-2xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Live Form</span>
                </button>
              </div>
            </div>

            {/* Draft Preview Canvas */}
            <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-xl p-8 max-w-3xl mx-auto w-full flex flex-col justify-between">
              <div>
                {/* Form Logo & Editable Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white shadow-md">
                    <Icon icon="ph:cube-bold" className="w-7 h-7" />
                  </div>
                  <button className="p-1 text-gray-400 hover:text-black rounded-lg">
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <h2 className="font-poppins text-2xl font-bold text-gray-900">Loan</h2>
                  <button className="p-1 text-gray-400 hover:text-black">
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed mb-6">
                  To add an input or output, click inside the editor and select one from the side panel.
                  <br />
                  To <span className="font-bold text-gray-900">run your workflow</span>, just press "Submit" on the bottom right corner!
                </p>

                {/* Inputs Section */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-poppins text-sm font-bold text-gray-900">Inputs</h4>
                  <p className="text-xs text-gray-500">You can edit the properties of an input by clicking the pencil icon on the top right corner of the block.</p>

                  <div className="border border-gray-200 rounded-2xl p-4 bg-gray-50/50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-gray-800 font-poppins">Files</span>
                      <div className="flex items-center gap-2">
                        <button className="text-xs font-semibold text-gray-500 hover:text-black flex items-center gap-1">
                          <Pencil className="w-3 h-3" /> Edit
                        </button>
                        <button className="text-xs text-rose-500 hover:text-rose-700">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center bg-white flex flex-col items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 mb-2">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold text-gray-900 font-poppins mb-0.5">Choose or drag and drop here</div>
                      <div className="text-[10px] text-gray-400 mb-3">Maximum file size of 20Mb</div>
                      <button className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-200">
                        <Upload className="w-3.5 h-3.5" />
                        Upload
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Rich Text Toolbar & Submit */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono font-bold bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
                  <span className="cursor-pointer hover:text-black">B</span>
                  <span className="italic cursor-pointer hover:text-black">I</span>
                  <span className="cursor-pointer hover:text-black">H1</span>
                  <span className="cursor-pointer hover:text-black">H2</span>
                  <span className="cursor-pointer hover:text-black">H3</span>
                  <span className="cursor-pointer hover:text-black">≡</span>
                  <span className="cursor-pointer hover:text-black flex items-center"><LinkIcon className="w-3 h-3" /></span>
                </div>

                <button
                  onClick={() => setFormMode('runner')}
                  className="px-6 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold font-poppins shadow-sm transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        ) : selectedInterface === 'Form' && formMode === 'runner' ? (
          /* LIVE PUBLISHED FORM RUNNER MODE MATCHING SCREENSHOTS 6, 7, 8 */
          <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] p-6 overflow-y-auto font-inter animate-in fade-in duration-200">
            {/* Header Switcher back to Editor */}
            <div className="max-w-4xl mx-auto w-full mb-4 flex items-center justify-between">
              <button
                onClick={() => setFormMode('editor')}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 font-poppins shadow-2xs transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Back to Form Settings</span>
              </button>

              <span className="text-xs font-mono text-gray-400">Live Production Preview Mode</span>
            </div>

            {/* Runner Container */}
            <div className="max-w-4xl mx-auto w-full bg-white rounded-2xl border border-gray-200 shadow-2xl p-8 space-y-6">
              {/* Logo & Title Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                <div className="w-10 h-10 bg-black text-white rounded-2xl flex items-center justify-center font-bold shadow-md">
                  <Icon icon="ph:cube-bold" className="w-6 h-6" />
                </div>
                <h1 className="font-poppins text-xl font-bold text-gray-900">Loan Underwriting Agent</h1>
              </div>

              {/* Inputs */}
              <div className="space-y-4">
                <h3 className="font-poppins text-sm font-bold text-gray-900">Inputs</h3>

                {/* Files */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 font-poppins block">Files</label>

                  {uploadedFiles.length > 0 ? (
                    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                      <div className="p-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-800 font-poppins">Uploaded Files</span>
                        <button
                          onClick={() => setUploadedFiles([...uploadedFiles, `Document_${uploadedFiles.length + 1}.pdf`])}
                          className="px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-[11px] font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Upload className="w-3 h-3" />
                          <span>Upload</span>
                        </button>
                      </div>

                      <div className="divide-y divide-gray-100">
                        {uploadedFiles.map((f, i) => (
                          <div key={i} className="p-3 flex items-center justify-between text-xs hover:bg-gray-50/60 transition-colors">
                            <div className="flex items-center gap-2.5">
                              <Icon icon="ph:file-pdf-bold" className="w-4 h-4 text-rose-600" />
                              <span className="font-medium text-gray-800">{f}</span>
                            </div>
                            <button
                              onClick={() => setUploadedFiles(uploadedFiles.filter((_, idx) => idx !== i))}
                              className="text-gray-400 hover:text-rose-600 p-1 rounded-md transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center bg-gray-50/50 flex flex-col items-center justify-center">
                      <Upload className="w-5 h-5 text-gray-400 mb-1" />
                      <div className="text-xs font-semibold text-gray-800 font-poppins">Choose or drag and drop here</div>
                      <div className="text-[10px] text-gray-400 mb-2">Maximum file size of 20Mb</div>
                      <button
                        onClick={() => setUploadedFiles(['Bank Statement.pdf', 'ID.pdf', 'Proof of Income.pdf'])}
                        className="px-3.5 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-gray-800 hover:bg-gray-50 shadow-2xs cursor-pointer"
                      >
                        Upload Sample Files
                      </button>
                    </div>
                  )}
                </div>

                {/* Input Textarea */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 font-poppins block">Input</label>
                  <textarea
                    rows={2}
                    value={runnerInput}
                    onChange={(e) => setRunnerInput(e.target.value)}
                    placeholder="Type something..."
                    className="w-full p-3 bg-white border border-gray-200 rounded-2xl text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black shadow-2xs resize-none"
                  />
                </div>
              </div>

              {/* Outputs Section */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-poppins text-sm font-bold text-gray-900">Outputs</h3>
                  <span className="text-[10px] text-gray-400 font-mono">Output 1</span>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 bg-white shadow-2xs space-y-4">
                  {isRunning ? (
                    <div className="space-y-3 py-4">
                      <div className="flex items-center justify-between text-xs text-gray-600 font-medium">
                        <span>Generating Underwriting Findings...</span>
                        <span>{runProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-black h-2 rounded-full transition-all duration-300"
                          style={{ width: `${runProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : hasRun ? (
                    /* RICH STREAMING OUTPUT WITH CITATIONS MATCHING SCREENSHOT 7 & 8 */
                    <div className="space-y-3 text-xs text-gray-800 leading-relaxed font-inter">
                      <ul className="space-y-2 list-disc pl-4">
                        <li>
                          <span className="font-semibold text-gray-900">Name:</span> Elias Rowan Carter{' '}
                          <sup className="bg-gray-200 text-gray-700 px-1 rounded text-[9px] font-mono">1</sup>
                        </li>
                        <li>
                          <span className="font-semibold text-gray-900">Loan Amount:</span> Not specified in provided documents (missing)
                        </li>
                        <li>
                          <span className="font-semibold text-gray-900">Application Date:</span> Not specified in provided documents (missing)
                        </li>
                        <li>
                          <span className="font-semibold text-gray-900">Yearly Income:</span> Estimated $92,100 based on documented January 2025 gross income of $7,675 x 12 months{' '}
                          <sup className="bg-gray-200 text-gray-700 px-1 rounded text-[9px] font-mono">2</sup>
                        </li>
                        <li>
                          <span className="font-semibold text-gray-900">Summary of the user profile:</span> 33-year-old self-employed freelance UX Designer operating as Carter Digital Solutions LLC{' '}
                          <sup className="bg-gray-200 text-gray-700 px-1 rounded text-[9px] font-mono">3</sup>. January 2025 income from three client invoices totaling $7,675{' '}
                          <sup className="bg-gray-200 text-gray-700 px-1 rounded text-[9px] font-mono">4, 5, 6</sup>.
                        </li>
                        <li>
                          <span className="font-semibold text-gray-900">Potential Risks:</span> Limited income history provided (only 1 month of Proof of Income){' '}
                          <sup className="bg-gray-200 text-gray-700 px-1 rounded text-[9px] font-mono">10</sup>. Self-employment volatility{' '}
                          <sup className="bg-gray-200 text-gray-700 px-1 rounded text-[9px] font-mono">11</sup>.
                        </li>
                      </ul>

                      {/* Sources Cards Grid matching Screenshot 8 */}
                      <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-gray-900 font-poppins flex items-center gap-1.5">
                            <FileCheck className="w-3.5 h-3.5 text-gray-700" />
                            Sources
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                          <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-2">
                            <div className="font-semibold text-gray-900 truncate">ID.pdf</div>
                            <div className="flex items-center justify-between text-[10px] text-gray-500">
                              <div className="flex gap-1 font-mono">
                                <span className="bg-white border px-1 rounded">1</span>
                                <span className="bg-white border px-1 rounded">3</span>
                                <span className="bg-white border px-1 rounded">9</span>
                              </div>
                              <Icon icon="ph:file-pdf-bold" className="w-3.5 h-3.5 text-rose-600" />
                            </div>
                          </div>

                          <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-2">
                            <div className="font-semibold text-gray-900 truncate">Proof_of_Income.pdf</div>
                            <div className="flex items-center justify-between text-[10px] text-gray-500">
                              <div className="flex gap-1 font-mono">
                                <span className="bg-white border px-1 rounded">2</span>
                                <span className="bg-white border px-1 rounded">4</span>
                                <span className="bg-white border px-1 rounded">10</span>
                              </div>
                              <Icon icon="ph:file-pdf-bold" className="w-3.5 h-3.5 text-rose-600" />
                            </div>
                          </div>

                          <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-2">
                            <div className="font-semibold text-gray-900 truncate">Bank_Statement.pdf</div>
                            <div className="flex items-center justify-between text-[10px] text-gray-500">
                              <div className="flex gap-1 font-mono">
                                <span className="bg-white border px-1 rounded">5</span>
                                <span className="bg-white border px-1 rounded">7</span>
                                <span className="bg-white border px-1 rounded">13</span>
                              </div>
                              <Icon icon="ph:file-pdf-bold" className="w-3.5 h-3.5 text-rose-600" />
                            </div>
                          </div>

                          <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-2">
                            <div className="font-semibold text-gray-900 truncate">designwithcarter.com</div>
                            <div className="flex items-center justify-between text-[10px] text-gray-500">
                              <div className="flex gap-1 font-mono">
                                <span className="bg-white border px-1 rounded">15</span>
                              </div>
                              <LinkIcon className="w-3.5 h-3.5 text-amber-600" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-gray-400 italic text-center py-6">
                      Click Submit below to execute the loan underwriting workflow.
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-200">
                  <RotateCcw className="w-3.5 h-3.5" />
                  Result History
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedInterface('Chat Assistant');
                    }}
                    className="px-3.5 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-semibold font-poppins flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Chat with workflow results
                  </button>

                  <button
                    onClick={handleRunForm}
                    disabled={isRunning}
                    className="px-6 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold font-poppins transition-all cursor-pointer shadow-sm disabled:opacity-50"
                  >
                    {isRunning ? 'Running...' : 'Submit'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : selectedInterface === 'Chat Assistant' ? (
          /* CHAT ASSISTANT PREVIEW */
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col h-[580px] overflow-hidden animate-in zoom-in-95 duration-200 font-inter">
              {/* Header */}
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold font-poppins text-xs shadow-2xs">
                    <Bot className="w-4 h-4 text-[#FAFAFA]" />
                  </div>
                  <div>
                    <h4 className="font-poppins text-xs font-bold text-gray-900">Loan Underwriting Assistant</h4>
                    <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Online • StackAI Agent
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedInterface(null)}
                  className="text-xs font-semibold text-gray-500 hover:text-black font-poppins cursor-pointer"
                >
                  Change Interface
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50/40">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed shadow-2xs ${
                        msg.role === 'user'
                          ? 'bg-black text-white rounded-br-none'
                          : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none text-xs text-gray-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                )}
              </div>

              {/* Input Bar */}
              <div className="p-3 border-t border-gray-100 bg-white">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendChat();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="Ask a loan question or describe applicant details..."
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-black hover:bg-gray-800 text-white rounded-xl transition-all cursor-pointer shadow-2xs"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        ) : (
          /* API / OTHER INTERFACE PREVIEW */
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 font-inter animate-in zoom-in-95 duration-200 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div>
                  <h4 className="font-poppins text-sm font-bold text-gray-900">{selectedInterface} Integration</h4>
                  <p className="text-xs text-gray-500">Connect this agent workflow directly to your environment</p>
                </div>
                <button onClick={() => setSelectedInterface(null)} className="text-xs font-semibold text-gray-400 hover:text-black">
                  Close
                </button>
              </div>

              <div className="bg-gray-900 text-gray-100 rounded-xl p-4 font-mono text-xs overflow-x-auto relative">
                <pre className="text-emerald-400 font-mono text-[11px] leading-relaxed">
{`curl -X POST "https://api.stack-ai.com/v1/workflows/loan-underwriter/run" \\
  -H "Authorization: Bearer sk-stack-9921" \\
  -H "Content-Type: application/json" \\
  -d '{
    "inputs": {
      "prompt": "Check loan underwriting risk for Jane Smith ($250,000)"
    }
  }'`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* PROJECT PUBLISHED TOAST MATCHING SCREENSHOT 4 */}
        {showPublishedToast && (
          <div className="absolute bottom-6 left-6 z-50 bg-white border border-gray-200 text-gray-900 p-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-200 font-inter">
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold font-poppins">Project published</div>
              <div className="text-[11px] text-gray-500">This project is now published</div>
            </div>
            <button
              onClick={() => setShowPublishedToast(false)}
              className="ml-2 px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins transition-colors cursor-pointer"
            >
              Okay
            </button>
          </div>
        )}
      </div>

      {/* 2. RIGHT SIDEBAR: SELECT AN INTERFACE TYPE OR FORM SECURITY SETTINGS */}
      <div className="w-80 md:w-96 bg-white border-l border-gray-200/90 p-5 flex flex-col h-full z-20 shadow-lg shrink-0 overflow-y-auto font-inter select-none">
        {selectedInterface === 'Form' ? (
          /* FORM RIGHT CONFIGURATION PANEL MATCHING SCREENSHOT 5 */
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="font-poppins text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-black" />
                <span>Form</span>
              </div>

              <button
                onClick={() => setFormMode(formMode === 'editor' ? 'runner' : 'editor')}
                className="text-[11px] font-semibold text-gray-600 hover:text-black font-poppins cursor-pointer bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded-lg transition-colors"
              >
                {formMode === 'editor' ? 'Preview Live' : 'Edit Form'}
              </button>
            </div>

            {/* Security Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 font-poppins">Security</span>
              </div>

              {/* Password Protection */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-700 font-medium">Enable Password protection</span>
                </div>
                <input
                  type="password"
                  placeholder="No password set"
                  value={enablePassword ? '••••••••' : ''}
                  onChange={(e) => setEnablePassword(!!e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              {/* SSO Protection Toggle */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-gray-700 font-medium">Enable SSO Protection</span>
                <button
                  type="button"
                  onClick={() => setEnableSso(!enableSso)}
                  className={`w-8 h-4.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                    enableSso ? 'bg-black' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                      enableSso ? 'translate-x-3.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Allowed Source URLs */}
              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-medium text-gray-700 block">Allowed source URLs</label>
                <div className="relative">
                  <input
                    type="text"
                    value={allowedUrls}
                    onChange={(e) => setAllowedUrls(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-inter focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
                <p className="text-[10px] text-gray-400 leading-tight">
                  No allowed source URLs configured. Add URLs above to restrict access to specific domains.
                </p>
              </div>
            </div>

            {/* Custom Subdomain Section */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-900 font-poppins block">Custom Subdomain</span>

              <div className="space-y-2">
                <input
                  type="text"
                  value={customSubdomain}
                  onChange={(e) => setCustomSubdomain(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-black"
                />

                <div className="flex items-center justify-between">
                  {savedSettings && (
                    <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Saved!
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setSavedSettings(true);
                      setTimeout(() => setSavedSettings(false), 2000);
                    }}
                    className="ml-auto px-4 py-1.5 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold font-poppins shadow-2xs transition-colors cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* DEFAULT SELECT AN INTERFACE TYPE MATCHING SCREENSHOT */
          <div className="space-y-6 font-sans">
            <h3 className="font-sans text-[#0C0A09] text-base md:text-lg font-bold tracking-tight">Select an interface type</h3>

            {/* User Interfaces Category */}
            <div className="space-y-3">
              <div className="text-[10px] font-bold text-[#78716C] uppercase tracking-[0.08em] font-sans">
                USER INTERFACES
              </div>

              <div className="grid grid-cols-2 gap-3">
                {interfaceOptions
                  .filter((opt) => opt.category === 'user')
                  .map((opt) => {
                    const IconComp = opt.icon;
                    const isSelected = selectedInterface === opt.id;

                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedInterface(opt.id)}
                        className={`bg-white border rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md relative group ${
                          isSelected
                            ? 'border-2 border-[#0C0A09] shadow-2xs bg-[#FAFAFA]'
                            : 'border-[#D6D3D1] hover:border-[#0C0A09]'
                        }`}
                      >
                        <div className="w-14 h-14 rounded-2xl bg-[#F5F5F4] border border-[#E7E5E4] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shrink-0 text-[#292524]">
                          <IconComp className="w-7 h-7" />
                        </div>
                        <span className="font-sans text-xs md:text-sm font-bold text-[#0C0A09] leading-snug">{opt.label}</span>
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

            {/* API Connections Category */}
            <div className="space-y-3">
              <div className="text-[10px] font-bold text-[#78716C] uppercase tracking-[0.08em] font-sans">
                API CONNECTIONS
              </div>

              <div className="grid grid-cols-2 gap-3">
                {interfaceOptions
                  .filter((opt) => opt.category === 'api')
                  .map((opt) => {
                    const IconComp = opt.icon;
                    const isSelected = selectedInterface === opt.id;

                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedInterface(opt.id)}
                        className={`bg-white border rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md relative group ${
                          isSelected
                            ? 'border-2 border-[#0C0A09] shadow-2xs bg-[#FAFAFA]'
                            : 'border-[#D6D3D1] hover:border-[#0C0A09]'
                        }`}
                      >
                        <div className="w-14 h-14 rounded-2xl bg-[#F5F5F4] border border-[#E7E5E4] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shrink-0 text-[#292524]">
                          <IconComp className="w-7 h-7" />
                        </div>
                        <span className="font-sans text-xs md:text-sm font-bold text-[#0C0A09] leading-snug">{opt.label}</span>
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

            {/* Deprecated Interfaces Category */}
            <div className="space-y-3">
              <div className="text-[10px] font-bold text-[#78716C] uppercase tracking-[0.08em] font-sans">
                DEPRECATED INTERFACES
              </div>

              <div className="grid grid-cols-2 gap-3">
                {interfaceOptions
                  .filter((opt) => opt.category === 'deprecated')
                  .map((opt) => {
                    const isSelected = selectedInterface === opt.id;

                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedInterface(opt.id)}
                        className={`bg-white border rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md relative group ${
                          isSelected
                            ? 'border-2 border-[#0C0A09] shadow-2xs bg-[#FAFAFA]'
                            : 'border-[#D6D3D1] hover:border-[#0C0A09]'
                        }`}
                      >
                        <div className="w-14 h-14 rounded-2xl bg-[#F5F5F4] border border-[#E7E5E4] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shrink-0 text-[#292524]">
                          {opt.logo ? (
                            <Icon icon={opt.logo} className="w-7 h-7" />
                          ) : (
                            <MessageCircle className="w-7 h-7 text-[#292524]" />
                          )}
                        </div>
                        <span className="font-sans text-xs md:text-sm font-bold text-[#0C0A09] leading-snug">{opt.label}</span>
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
      </div>
    </div>
  );
};
