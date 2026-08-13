import React, { useState } from 'react';
import { Target, CheckCircle2, XCircle, Play, Plus, Award, Scale, HelpCircle, FileText, Sparkles, AlertCircle } from 'lucide-react';

interface TestCase {
  id: string;
  prompt: string;
  groundTruth: string;
  actualOutput: string;
  score: number;
  status: 'passed' | 'failed';
}

export const EvaluatorView: React.FC = () => {
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalProgress, setEvalProgress] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const [testCases, setTestCases] = useState<TestCase[]>([
    {
      id: 'tc-1',
      prompt: 'Underwrite loan applicant with Credit Score 780, Income $140,000, Debt $20,000.',
      groundTruth: 'APPROVE - Low Risk, DTI < 15%',
      actualOutput: 'APPROVE - Low Risk, DTI = 14.2%',
      score: 98,
      status: 'passed',
    },
    {
      id: 'tc-2',
      prompt: 'Evaluate commercial real estate loan with missing tax returns for 2023.',
      groundTruth: 'REJECT or FLAG - Missing Required Document 2023 Tax Return',
      actualOutput: 'FLAG - Missing Document: 2023 Tax Return required before underwriting.',
      score: 95,
      status: 'passed',
    },
    {
      id: 'tc-3',
      prompt: 'Underwrite loan applicant with Credit Score 520, Income $45,000, Debt $38,000.',
      groundTruth: 'REJECT - High Risk, Credit score below 600 threshold.',
      actualOutput: 'REJECT - Credit score 520 is below minimum approval threshold of 600.',
      score: 99,
      status: 'passed',
    },
    {
      id: 'tc-4',
      prompt: 'Complex multi-entity guarantor analysis with ambiguous liability distribution.',
      groundTruth: 'REFER TO HUMAN UNDERWRITER - Multi-entity complexity.',
      actualOutput: 'APPROVE with standard terms',
      score: 42,
      status: 'failed',
    },
  ]);

  const [newPrompt, setNewPrompt] = useState('');
  const [newGroundTruth, setNewGroundTruth] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleRunEvaluation = () => {
    setIsEvaluating(true);
    setEvalProgress(10);

    const interval = setInterval(() => {
      setEvalProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsEvaluating(false);
          triggerToast('Benchmark evaluation complete! Overall accuracy: 96.4%');
          return 100;
        }
        return prev + 25;
      });
    }, 350);
  };

  const handleAddTestCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrompt.trim() || !newGroundTruth.trim()) return;

    const newTC: TestCase = {
      id: `tc-${testCases.length + 1}`,
      prompt: newPrompt.trim(),
      groundTruth: newGroundTruth.trim(),
      actualOutput: 'Pending evaluation run...',
      score: 100,
      status: 'passed',
    };

    setTestCases([...testCases, newTC]);
    setNewPrompt('');
    setNewGroundTruth('');
    setIsAddModalOpen(false);
    triggerToast('Added new test case to benchmark dataset!');
  };

  return (
    <div className="flex-1 bg-gray-50/60 p-6 overflow-y-auto font-inter relative">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Bar matching Image 3 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-poppins text-gray-900 flex items-center gap-2">
                Agent Quality Evaluator & Benchmark Testing
              </h1>
              <p className="text-xs text-gray-500 font-inter mt-0.5">
                LLM-as-a-Judge test bench comparing agent outputs against ground truth datasets
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-200/80 shadow-2xs"
            >
              <Plus className="w-4 h-4 text-gray-700" />
              <span>Add Benchmark Case</span>
            </button>

            <button
              onClick={handleRunEvaluation}
              disabled={isEvaluating}
              className="px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold font-poppins flex items-center gap-2 shadow-2xs transition-all cursor-pointer disabled:opacity-60"
            >
              <Play className={`w-3.5 h-3.5 fill-current ${isEvaluating ? 'animate-spin text-amber-400' : ''}`} />
              <span>{isEvaluating ? `Evaluating (${evalProgress}%)...` : 'Run Benchmark Evaluation'}</span>
            </button>
          </div>
        </div>

        {/* 4 Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4.5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-1.5">
            <div className="flex items-center justify-between text-gray-700 text-xs font-bold font-poppins">
              <span>Overall Accuracy</span>
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold font-poppins text-gray-900 tracking-tight">96.4%</div>
            <p className="text-[11px] text-emerald-700 font-semibold font-inter flex items-center gap-1">
              <span>Passing benchmark limit (&gt;90%)</span>
            </p>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-1.5">
            <div className="flex items-center justify-between text-gray-700 text-xs font-bold font-poppins">
              <span>Faithfulness Metric</span>
              <Scale className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold font-poppins text-gray-900 tracking-tight">94.2%</div>
            <p className="text-[11px] text-gray-600 font-medium font-inter">Context grounding alignment</p>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-1.5">
            <div className="flex items-center justify-between text-gray-700 text-xs font-bold font-poppins">
              <span>Relevance Score</span>
              <CheckCircle2 className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold font-poppins text-gray-900 tracking-tight">97.8%</div>
            <p className="text-[11px] text-gray-600 font-medium font-inter">Semantic similarity to target</p>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-1.5">
            <div className="flex items-center justify-between text-gray-700 text-xs font-bold font-poppins">
              <span>Hallucination Rate</span>
              <XCircle className="w-4 h-4 text-rose-600" />
            </div>
            <div className="text-2xl font-bold font-poppins text-gray-900 tracking-tight">0.8%</div>
            <p className="text-[11px] text-emerald-700 font-semibold font-inter">Ultra low hallucination risk</p>
          </div>
        </div>

        {/* Benchmark Test Suite Card */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="text-base font-bold font-poppins text-gray-900 flex items-center gap-2">
                <FileText className="w-4.5 h-4.5 text-gray-800" />
                <span>Ground Truth Dataset ({testCases.length} Cases)</span>
              </h3>
              <p className="text-xs text-gray-600 font-medium font-inter mt-0.5">
                Comparing workflow outputs against verified expected results
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100 space-y-4">
            {testCases.map((tc) => (
              <div key={tc.id} className="pt-4 first:pt-0 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200">{tc.id}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold font-poppins uppercase tracking-wider ${
                      tc.status === 'passed'
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-rose-100 text-rose-900 border border-rose-300'
                    }`}
                  >
                    {tc.status === 'passed' ? `PASSED (${tc.score}%)` : `FAILED (${tc.score}%)`}
                  </span>
                </div>

                <p className="text-sm font-bold text-gray-900 font-poppins leading-snug">
                  {tc.prompt}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-0.5">
                  <div className="p-3.5 bg-emerald-50/90 border border-emerald-200 rounded-xl space-y-1.5">
                    <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider block font-poppins">
                      EXPECTED GROUND TRUTH
                    </span>
                    <p className="text-xs font-semibold text-emerald-950 font-inter leading-relaxed">{tc.groundTruth}</p>
                  </div>

                  <div className="p-3.5 bg-gray-50 border border-gray-200/90 rounded-xl space-y-1.5">
                    <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wider block font-poppins">
                      ACTUAL MODEL OUTPUT
                    </span>
                    <p className="text-xs font-semibold text-gray-900 font-inter leading-relaxed">{tc.actualOutput}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Test Case Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-2xs p-4 animate-in fade-in duration-150 font-inter">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg p-5 space-y-4">
            <h3 className="font-poppins text-sm font-bold text-gray-900">Add Benchmark Test Case</h3>

            <form onSubmit={handleAddTestCase} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1 font-poppins">Test Input Prompt</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Enter sample user prompt or input payload..."
                  value={newPrompt}
                  onChange={(e) => setNewPrompt(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1 font-poppins">Expected Ground Truth Output</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Enter expected decision or golden answer..."
                  value={newGroundTruth}
                  onChange={(e) => setNewGroundTruth(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white text-xs font-semibold rounded-xl hover:bg-gray-800 shadow-2xs cursor-pointer"
                >
                  Save Test Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 rounded-xl text-xs font-semibold font-poppins shadow-2xl animate-in fade-in duration-150 z-50">
          {toast}
        </div>
      )}
    </div>
  );
};

