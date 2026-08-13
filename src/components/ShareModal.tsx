import React, { useState } from 'react';
import { Collaborator } from '../types';
import { X, UserPlus, Link as LinkIcon, Check, Shield, Trash2, Mail } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
  collaborators?: Collaborator[];
  onInvite?: (email: string, role: 'Editor' | 'Viewer') => void;
  onRemove?: (id: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  projectTitle,
  collaborators = [],
  onInvite,
  onRemove,
}) => {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Editor' | 'Viewer'>('Editor');
  const [copiedLink, setCopiedLink] = useState(false);
  const [localCollaborators, setLocalCollaborators] = useState<Collaborator[]>(collaborators);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !inviteEmail.includes('@')) {
      triggerToast('Please enter a valid email address.');
      return;
    }

    const email = inviteEmail.trim();
    const initials = email.split('@')[0].slice(0, 2).toUpperCase();
    const colors = ['bg-blue-600', 'bg-purple-600', 'bg-emerald-600', 'bg-indigo-600', 'bg-rose-600', 'bg-amber-600'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newCollaborator: Collaborator = {
      id: `collab-${Date.now()}`,
      name: email.split('@')[0],
      email,
      avatar: initials[0],
      color: randomColor,
      role: inviteRole,
    };

    setLocalCollaborators((prev) => [...prev, newCollaborator]);
    onInvite?.(email, inviteRole);
    setInviteEmail('');
    triggerToast(`Invitation sent to ${email} as ${inviteRole}!`);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/project/${projectTitle.toLowerCase().replace(/\s+/g, '-')}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    triggerToast('Project URL copied to clipboard!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleRemove = (id: string, name: string) => {
    setLocalCollaborators((prev) => prev.filter((c) => c.id !== id));
    onRemove?.(id);
    triggerToast(`Removed ${name} from project.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-150 font-inter">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col relative animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-bold shadow-2xs">
              <UserPlus className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-poppins text-sm font-bold text-gray-900 truncate max-w-[280px]">
                Share "{projectTitle}"
              </h3>
              <p className="text-[11px] text-gray-500 font-normal">
                Invite team members and manage collaboration permissions
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5">
          {/* Invite Form */}
          <form onSubmit={handleSendInvite} className="space-y-2">
            <label className="text-xs font-semibold text-gray-700 font-poppins block">
              Invite by Email
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="colleague@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-black focus:bg-white transition-all"
                />
              </div>

              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as 'Editor' | 'Viewer')}
                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
              >
                <option value="Editor">Can edit</option>
                <option value="Viewer">Can view</option>
              </select>

              <button
                type="submit"
                className="px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-semibold font-poppins shadow-2xs transition-all cursor-pointer whitespace-nowrap"
              >
                Send Invite
              </button>
            </div>
          </form>

          {/* Collaborators List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900 font-poppins">
                Collaborators ({localCollaborators.length})
              </span>
              <span className="text-[10px] text-gray-400">Team Workspace Access</span>
            </div>

            <div className="divide-y divide-gray-100 border border-gray-200/90 rounded-xl max-h-48 overflow-y-auto bg-white">
              {localCollaborators.length > 0 ? (
                localCollaborators.map((c) => (
                  <div key={c.id} className="p-3 flex items-center justify-between hover:bg-gray-50/80 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-full ${c.color || 'bg-emerald-700'} text-white font-poppins font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs`}
                      >
                        {c.avatar || c.name[0].toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-gray-900 truncate font-poppins">
                          {c.name}
                        </div>
                        <div className="text-[10px] text-gray-400 truncate">{c.email}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                          c.role === 'Owner'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : c.role === 'Editor'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}
                      >
                        {c.role || 'Member'}
                      </span>

                      {c.role !== 'Owner' && (
                        <button
                          type="button"
                          onClick={() => handleRemove(c.id, c.name)}
                          title="Remove collaborator"
                          className="p-1 text-gray-300 hover:text-rose-600 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-gray-400 italic">
                  No collaborators added yet.
                </div>
              )}
            </div>
          </div>

          {/* Copy Link Footer Row */}
          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span>Anyone with link can view</span>
            </div>

            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold font-poppins flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-200"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <LinkIcon className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied Link!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-1.5 rounded-xl text-xs font-medium font-poppins shadow-xl animate-in fade-in zoom-in-95 duration-150 z-50 whitespace-nowrap">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
};
