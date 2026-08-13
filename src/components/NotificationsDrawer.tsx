import React from 'react';
import { X, CheckCircle2, AlertTriangle, Bell, Zap, Database, ArrowUpRight, Check } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToAgent?: () => void;
}

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  type: 'success' | 'alert' | 'info';
  message: string;
  read: boolean;
}

const SAMPLE_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Loan Underwriting Agent Run Complete',
    time: '2 minutes ago',
    type: 'success',
    message: 'Processed application #9821. Financial metrics extracted and risk guidelines verified against PDF.',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Google Drive RAG Re-indexed',
    time: '1 hour ago',
    type: 'info',
    message: 'Updated 24 documents in folder "Underwriting Guidelines 2026". Vector embeddings refreshed.',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Google Workspace OAuth Token Active',
    time: '3 hours ago',
    type: 'success',
    message: 'User authentication session verified for Tobeamford@gmail.com on Cloud Run ingress.',
    read: true,
  },
  {
    id: 'notif-4',
    title: 'Claude 3.5 Sonnet Rate Limit Warning',
    time: 'Yesterday',
    type: 'alert',
    message: 'Usage reached 80% of configured per-minute threshold (96 / 120 RPM). Guardrails active.',
    read: true,
  },
];

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateToAgent,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex justify-end animate-in fade-in duration-200 font-geist">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-gray-200">
        {/* Header */}
        <div className="p-4 border-b border-gray-200/90 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-black text-white rounded-xl">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 font-geist">
                Notifications Center
              </h3>
              <p className="text-[11px] text-gray-500 font-inter">Real-time agent execution & system alerts</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50/50 font-inter">
          {SAMPLE_NOTIFICATIONS.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-xl border transition-all bg-white ${
                !n.read ? 'border-gray-300 shadow-2xs ring-1 ring-black/5' : 'border-gray-200/80 opacity-90'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  {n.type === 'success' && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {n.type === 'alert' && (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  )}
                  {n.type === 'info' && (
                    <Database className="w-4 h-4 text-blue-600 shrink-0" />
                  )}
                  <h4 className="text-xs font-bold text-gray-900 font-geist">{n.title}</h4>
                </div>
                <span className="text-[10px] text-gray-400 shrink-0">{n.time}</span>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed font-inter pl-6 mb-2">
                {n.message}
              </p>

              {n.type === 'success' && onNavigateToAgent && (
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToAgent();
                  }}
                  className="pl-6 text-[11px] font-semibold text-black hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>View Deployed Agents</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200/90 bg-white text-center shrink-0">
          <span className="text-[11px] text-gray-400 font-inter">
            All notifications synced with Enterprise Cloud Run logs
          </span>
        </div>
      </div>
    </div>
  );
};
