import React, { useState, useRef, useEffect } from 'react';
import { ProjectItem } from '../types';
import { NodeIcon } from './NodeIcon';
import { ShareModal } from './ShareModal';
import { deriveProjectTags } from '../utils/tagUtils';
import {
  Check,
  MoreVertical,
  LayoutGrid,
  MessageSquare,
  FormInput,
  Copy,
  Trash2,
  FolderOutput,
  ExternalLink,
  Share2,
  UserPlus,
  Tag,
  Activity,
  Play,
  Clock,
  Sparkles,
  Zap,
} from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenProject?: (project: ProjectItem) => void;
  onDelete?: (id: string) => void;
  onDuplicate?: (id: string) => void;
  onTogglePublish?: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenProject,
  onDelete,
  onDuplicate,
  onTogglePublish,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const collaborators = project.collaborators || [
    { id: 'owner', name: 'Ed Drobashenko', email: 'edrobashenko@stack-ai.com', avatar: project.authorBadge || 'E', color: 'bg-[#0C0A09]', role: 'Owner' as const }
  ];

  const tags = deriveProjectTags(project.nodeIcons, project.title, project.description, project.tags);
  const lastLog = project.lastLog || {
    status: 'success',
    latency: '1.10s',
    timestamp: '5 mins ago',
    tokens: '1,200 tokens',
  };
  const summaryText = project.summary || `${project.nodeCount} active nodes configured. Inputs processed via model reasoning pipeline.`;

  return (
    <>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onOpenProject?.(project)}
        className="bg-white border border-[#D6D3D1] rounded-lg p-4 flex flex-col justify-between min-h-[190px] hover:border-[#A8A29E] transition-all duration-200 relative group font-sans cursor-pointer shadow-[0_1px_2px_rgba(12,10,9,0.04)]"
      >
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-sans text-[14px] leading-[20px] font-semibold text-[#0C0A09] truncate tracking-tight group-hover:text-black" title={project.title}>
              {project.title}
            </h3>
            {project.type && (
              <div className="flex items-center gap-1.2 mt-0.5 text-xs text-[#57534E] font-normal">
                {project.type === 'Form' ? (
                  <FormInput className="w-3.5 h-3.5 text-[#78716C]" />
                ) : (
                  <MessageSquare className="w-3.5 h-3.5 text-[#78716C]" />
                )}
                <span>{project.type}</span>
              </div>
            )}
          </div>

          {/* Right Actions, Share & Status */}
          <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
            {/* Share Button */}
            <button
              onClick={() => setIsShareOpen(true)}
              title="Share Project"
              className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#44403C] hover:text-[#0C0A09] hover:bg-[#F5F5F4] rounded-md transition-colors border border-transparent hover:border-[#D6D3D1] font-sans"
            >
              <Share2 className="w-3.5 h-3.5 text-[#57534E]" />
              <span>Share</span>
            </button>

            {/* Status badge */}
            <button
              onClick={() => onTogglePublish?.(project.id)}
              title={project.isPublished ? 'Published (Click to unpublish)' : 'Draft (Click to publish)'}
              className="focus:outline-none"
            >
              {project.isPublished ? (
                <div className="w-5 h-5 rounded-md bg-[#E7E5E4] text-[#0C0A09] flex items-center justify-center border border-[#D6D3D1] shadow-2xs">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-md border border-[#D6D3D1] flex items-center justify-center bg-[#F5F5F4] text-[#78716C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8A29E]" />
                </div>
              )}
            </button>

            {/* More actions menu */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-7 w-40 bg-white border border-gray-200 rounded-xl shadow-xl py-1 z-30 text-xs font-medium text-gray-700 animate-in fade-in zoom-in-95 duration-100">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenProject?.(project);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    <span>Open Flow</span>
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setIsShareOpen(true);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-gray-400" />
                    <span>Invite Team</span>
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onDuplicate?.(project.id);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Copy className="w-3.5 h-3.5 text-gray-400" />
                    <span>Duplicate</span>
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onTogglePublish?.(project.id);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Check className="w-3.5 h-3.5 text-gray-400" />
                    <span>{project.isPublished ? 'Unpublish' : 'Publish'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      alert(`Moving ${project.title} to another folder`);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <FolderOutput className="w-3.5 h-3.5 text-gray-400" />
                    <span>Move Folder</span>
                  </button>
                  <div className="my-1 border-t border-gray-100" />
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onDelete?.(project.id);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600 flex items-center gap-2"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Middle Row: Auto-derived Tags & Node Icons */}
        <div className="space-y-2 my-2">
          {/* Node Icons */}
          <div className="flex items-center gap-1">
            {project.nodeIcons.map((nodeType, index) => (
              <NodeIcon key={index} type={nodeType} />
            ))}
          </div>

          {/* Auto-tagging Badges */}
          <div className="flex flex-wrap items-center gap-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 bg-[#E7E5E4] hover:bg-[#D6D3D1] text-[#292524] px-2 py-0.5 rounded-sm text-[10px] font-medium font-sans transition-colors border border-[#D6D3D1]"
              >
                <Tag className="w-2.5 h-2.5 text-[#57534E]" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Metadata Footer with Collaborators Avatars */}
        <div className="flex items-center justify-between text-xs text-[#78716C] pt-2 border-t border-[#E7E5E4]">
          <div className="flex items-center gap-1.5 text-[#57534E] font-medium text-[11px] font-sans">
            <LayoutGrid className="w-3.5 h-3.5 text-[#78716C]" />
            <span><strong className="font-mono text-xs">{project.nodeCount}</strong> {project.nodeCount === 1 ? 'Node' : 'Nodes'}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Collaborators Avatar Stack */}
            <div className="flex items-center -space-x-1 overflow-hidden">
              {collaborators.slice(0, 3).map((collab, i) => (
                <div
                  key={collab.id || i}
                  className="w-5 h-5 rounded-md bg-[#0C0A09] text-white flex items-center justify-center text-[10px] font-sans font-bold ring-2 ring-white shadow-2xs cursor-pointer"
                  title={`${collab.name} (${collab.role || 'Member'}) - ${collab.email}`}
                >
                  {collab.avatar || collab.name[0].toUpperCase()}
                </div>
              ))}
              {collaborators.length > 3 && (
                <div
                  className="w-5 h-5 rounded-md bg-[#44403C] text-white flex items-center justify-center text-[9px] font-sans font-bold ring-2 ring-white shadow-2xs cursor-pointer"
                  title={`${collaborators.length - 3} more collaborators`}
                >
                  +{collaborators.length - 3}
                </div>
              )}
            </div>

            <span className="text-[11px] text-[#78716C] font-mono font-normal">{project.updatedAt}</span>
          </div>
        </div>

        {/* HOVER-ACTIVATED EXPANDABLE TOPOLOGY SUMMARY INSIDE CARD */}
        {isHovered && !menuOpen && (
          <div className="mt-4 pt-3.5 border-t border-[#D6D3D1] bg-[#F5F5F4] -mx-4 -mb-4 p-4 rounded-b-md animate-in fade-in slide-in-from-top-1 duration-150 space-y-2.5 text-xs font-sans">
            <div className="flex items-center justify-between">
              <span className="font-sans font-semibold text-xs text-[#0C0A09] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#57534E] shrink-0" />
                <span>Topology Summary</span>
              </span>
              <span className="bg-[#E7E5E4] text-[#0C0A09] border border-[#D6D3D1] text-[10px] px-2 py-0.5 rounded-sm font-mono font-semibold flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C0A09] animate-pulse" />
                {lastLog.status.toUpperCase()}
              </span>
            </div>

            <p className="text-xs text-[#44403C] leading-relaxed">
              {summaryText}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#D6D3D1] text-[11px] font-mono text-[#57534E]">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#78716C] shrink-0" />
                <span>Latency: <strong className="text-[#0C0A09] font-semibold">{lastLog.latency}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#78716C] shrink-0" />
                <span>Tokens: <strong className="text-[#0C0A09] font-semibold">{lastLog.tokens || '1,200'}</strong></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        projectTitle={project.title}
        collaborators={collaborators}
      />
    </>
  );
};

