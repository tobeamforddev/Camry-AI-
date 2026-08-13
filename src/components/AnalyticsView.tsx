import React, { useState } from 'react';
import { Activity, Clock, CheckCircle2, AlertCircle, DollarSign, Cpu, BarChart3, ArrowUpRight, ArrowDownRight, RefreshCw, Filter, Search, ChevronRight } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | '90d'>('7d');
  const [logFilter, setLogFilter] = useState<'all' | 'success' | 'failed'>('all');
  const [searchLog, setSearchLog] = useState('');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const logs = [
    {
      id: 'exec-8912',
      timestamp: '2 mins ago',
      status: 'success',
      latency: '1.14s',
      tokens: '1,420',
      cost: '$0.0028',
      trigger: 'REST API',
      input: '{"applicantName": "John Doe", "creditScore": 740, "loanAmount": 250000}',
      output: '{"recommendation": "APPROVE", "riskScore": "LOW", "maxCreditLimit": 300000}',
    },
    {
      id: 'exec-8911',
      timestamp: '8 mins ago',
      status: 'success',
      latency: '0.98s',
      tokens: '980',
      cost: '$0.0019',
      trigger: 'Web Form',
      input: '{"applicantName": "Sarah Jenkins", "creditScore": 680, "loanAmount": 120000}',
      output: '{"recommendation": "REVIEW", "riskScore": "MEDIUM", "flag": "DTI > 42%"}',
    },
    {
      id: 'exec-8910',
      timestamp: '15 mins ago',
      status: 'failed',
      latency: '2.45s',
      tokens: '2,100',
      cost: '$0.0042',
      trigger: 'Webhook',
      input: '{"applicantName": "Invalid Corp", "taxId": "00-000000"}',
      output: 'Error: Rate limit exceeded on OpenAI GPT-4o node connection.',
    },
    {
      id: 'exec-8909',
      timestamp: '24 mins ago',
      status: 'success',
      latency: '1.22s',
      tokens: '1,650',
      cost: '$0.0033',
      trigger: 'REST API',
      input: '{"applicantName": "Apex Tech LLC", "annualRevenue": 4500000}',
      output: '{"recommendation": "APPROVE", "riskScore": "LOW", "underwritingNote": "Strong cashflow"}',
    },
    {
      id: 'exec-8908',
      timestamp: '1 hour ago',
      status: 'success',
      latency: '1.05s',
      tokens: '1,120',
      cost: '$0.0022',
      trigger: 'Web Form',
      input: '{"applicantName": "Michael Scott", "creditScore": 790, "loanAmount": 500000}',
      output: '{"recommendation": "APPROVE", "riskScore": "VERY LOW"}',
    },
  ];

  const filteredLogs = logs.filter((log) => {
    if (logFilter !== 'all' && log.status !== logFilter) return false;
    if (searchLog.trim()) {
      const q = searchLog.toLowerCase();
      return (
        log.id.toLowerCase().includes(q) ||
        log.trigger.toLowerCase().includes(q) ||
        log.input.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="flex-1 bg-gray-50/50 p-6 overflow-y-auto font-inter">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
          <div>
            <h1 className="text-lg font-bold font-poppins text-gray-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              <span>Workflow Execution Analytics</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Real-time monitoring for execution volume, node latency, token consumption & costs
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl border border-gray-200 text-xs font-semibold font-poppins">
            {(['24h', '7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  timeRange === range
                    ? 'bg-white text-gray-900 shadow-2xs font-bold'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-gray-500 text-xs font-medium font-poppins">
              <span>Total Executions</span>
              <Activity className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold font-poppins text-gray-900">14,280</span>
              <span className="flex items-center text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                <ArrowUpRight className="w-3 h-3" />
                12.4%
              </span>
            </div>
            <p className="text-[11px] text-gray-400">Avg. 2,040 requests / day</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-gray-500 text-xs font-medium font-poppins">
              <span>Avg. Latency</span>
              <Clock className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold font-poppins text-gray-900">1.18s</span>
              <span className="flex items-center text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                <ArrowDownRight className="w-3 h-3" />
                8.2% faster
              </span>
            </div>
            <p className="text-[11px] text-gray-400">p95 latency: 2.10s</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-gray-500 text-xs font-medium font-poppins">
              <span>Success Rate</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold font-poppins text-gray-900">99.4%</span>
              <span className="flex items-center text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                <ArrowUpRight className="w-3 h-3" />
                +0.3%
              </span>
            </div>
            <p className="text-[11px] text-gray-400">86 failed runs in 7d</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-gray-500 text-xs font-medium font-poppins">
              <span>Est. API Cost</span>
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold font-poppins text-gray-900">$18.42</span>
              <span className="flex items-center text-[11px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                $0.0012/run
              </span>
            </div>
            <p className="text-[11px] text-gray-400">Total Tokens: 18.2M</p>
          </div>
        </div>

        {/* Model Token Breakdown Bar */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold font-poppins text-gray-900 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-600" />
              <span>Token Consumption & Node Model Breakdown</span>
            </h3>
            <span className="text-xs text-gray-400">Last 7 days</span>
          </div>

          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden flex">
            <div className="bg-purple-600 h-full w-[55%]" title="Claude 3.5 Sonnet (55%)" />
            <div className="bg-blue-600 h-full w-[30%]" title="OpenAI GPT-4o (30%)" />
            <div className="bg-emerald-500 h-full w-[15%]" title="Pinecone Vector DB (15%)" />
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-gray-600 pt-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
              <span className="font-medium">Claude 3.5 Sonnet:</span>
              <span className="font-semibold text-gray-900">10.0M tokens ($11.20)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span className="font-medium">OpenAI GPT-4o:</span>
              <span className="font-semibold text-gray-900">5.4M tokens ($5.80)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="font-medium">Pinecone Vector RAG:</span>
              <span className="font-semibold text-gray-900">2.8M vectors ($1.42)</span>
            </div>
          </div>
        </div>

        {/* Recent Execution Logs Table */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-bold font-poppins text-gray-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-gray-700" />
                <span>Execution Logs</span>
              </h3>
              <p className="text-[11px] text-gray-400">Inspect real-time invocation payloads and model responses</p>
            </div>

            <div className="flex items-center gap-2">
              {/* Search Log Input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by ID or input..."
                  value={searchLog}
                  onChange={(e) => setSearchLog(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              {/* Status Filter */}
              <select
                value={logFilter}
                onChange={(e) => setLogFilter(e.target.value as 'all' | 'success' | 'failed')}
                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="success">Success</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          {/* Logs Table */}
          <div className="border border-gray-200/80 rounded-xl overflow-hidden divide-y divide-gray-100">
            {filteredLogs.map((log) => (
              <div key={log.id} className="bg-white hover:bg-gray-50/80 transition-colors">
                <div
                  onClick={() => setExpandedLogId(expandedLogId === log.id ? null : log.id)}
                  className="p-3.5 flex items-center justify-between cursor-pointer gap-4"
                >
                  <div className="flex items-center gap-3 min-w-[200px]">
                    {log.status === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                    <div>
                      <span className="font-mono text-xs font-bold text-gray-900">{log.id}</span>
                      <span className="text-[10px] text-gray-400 block">{log.timestamp} • {log.trigger}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-xs text-gray-600">
                    <span className="font-mono font-medium">{log.latency}</span>
                    <span className="text-gray-400 hidden sm:inline">{log.tokens} tokens</span>
                    <span className="font-mono text-gray-700">{log.cost}</span>
                    <ChevronRight
                      className={`w-4 h-4 text-gray-400 transition-transform ${
                        expandedLogId === log.id ? 'rotate-90 text-gray-900' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded Payload Detail */}
                {expandedLogId === log.id && (
                  <div className="p-4 bg-gray-50 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-poppins block mb-1">
                        Input Payload
                      </span>
                      <pre className="p-3 bg-gray-900 text-emerald-400 rounded-xl text-[11px] font-mono overflow-x-auto">
                        {log.input}
                      </pre>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-poppins block mb-1">
                        Output Result
                      </span>
                      <pre className="p-3 bg-gray-900 text-blue-300 rounded-xl text-[11px] font-mono overflow-x-auto">
                        {log.output}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
