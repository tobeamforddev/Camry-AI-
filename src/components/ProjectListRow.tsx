import React, { useState, useRef, useEffect } from 'react';
import { ProjectItem } from '../types';
import { NodeIcon } from './NodeIcon';
import { ShareModal } from './ShareModal';
import { Check, MoreVertical, LayoutGrid, MessageSquare, FormInput, Copy, Trash2, ExternalLink, Share2, UserPlus } from 'lucide-react';

interface ProjectListRowProps {
  project: ProjectItem;
  onOpenProject?: (project: ProjectItem) => void;
  onDelete?: (id: string) => void;
  onDuplicate?: (id: string) => void;
  onTogglePublish?: (id: string) => void;
}

export const ProjectListRow: React.FC<ProjectListRowProps> = ({
  project,
  onOpenProject,
  onDelete,
  onDuplicate,
  onTogglePublish,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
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

  return (
    <>
      <div
        onClick={() => onOpenProject?.(project)}
        className="bg-white border border-[#D6D3D1] rounded-lg px-4 py-3 flex items-center justify-between gap-4 hover:border-[#A8A29E] transition-all font-sans cursor-pointer group shadow-[0_1px_2px_rgba(12,10,9,0.04)]"
      >
        {/* Left: Title & Type */}
        <div className="flex items-center gap-3 min-w-[240px] max-w-[320px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePublish?.(project.id);
            }}
            className="shrink-0 focus:outline-none"
          >
            {project.isPublished ? (
              <div className="w-5 h-5 rounded-md bg-[#E7E5E4] text-[#0C0A09] flex items-center justify-center border border-[#D6D3D1]">
                <Check className="w-3 h-3 stroke-[2.5]" />
              </div>
            ) : (
              <div className="w-5 h-5 rounded-md border border-[#D6D3D1] flex items-center justify-center bg-[#F5F5F4] text-[#78716C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8A29E]" />
              </div>
            )}
          </button>

          <div className="truncate">
            <h3 className="font-sans text-[14px] leading-[20px] font-semibold text-[#0C0A09] truncate group-hover:text-black" title={project.title}>
              {project.title}
            </h3>
            {project.type && (
              <div className="flex items-center gap-1 text-xs text-[#57534E]">
                {project.type === 'Form' ? (
                  <FormInput className="w-3 h-3 text-[#78716C]" />
                ) : (
                  <MessageSquare className="w-3 h-3 text-[#78716C]" />
                )}
                <span>{project.type}</span>
              </div>
            )}
          </div>
        </div>

        {/* Center: Node Stack */}
        <div className="flex items-center gap-1.5 shrink-0">
          {project.nodeIcons.map((nodeType, index) => (
            <NodeIcon key={index} type={nodeType} />
          ))}
        </div>

        {/* Right: Nodes count, Collaborators, Timestamp & Actions */}
        <div className="flex items-center gap-5 text-xs text-[#57534E] shrink-0">
          <div className="flex items-center gap-1 font-medium text-[#44403C] min-w-[70px]">
            <LayoutGrid className="w-3.5 h-3.5 text-[#78716C]" />
            <span><strong className="font-mono text-xs">{project.nodeCount}</strong> {project.nodeCount === 1 ? 'Node' : 'Nodes'}</span>
          </div>

          {/* Collaborator Avatars */}
          <div className="flex items-center -space-x-1 overflow-hidden">
            {collaborators.slice(0, 3).map((collab, i) => (
              <div
                key={collab.id || i}
                className="w-5 h-5 rounded-md bg-[#0C0A09] text-white flex items-center justify-center text-[10px] font-sans font-semibold ring-2 ring-white shadow-2xs"
                title={`${collab.name} (${collab.role || 'Member'}) - ${collab.email}`}
              >
                {collab.avatar || collab.name[0].toUpperCase()}
              </div>
            ))}
          </div>

          <span className="text-[#78716C] font-mono font-normal min-w-[70px] text-right">{project.updatedAt}</span>

          {/* Share Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsShareOpen(true);
            }}
            className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-[#F5F5F4] text-[#44403C] rounded-md text-[13px] font-medium font-sans border border-[#D6D3D1] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#57534E]" />
            <span>Share</span>
          </button>

          {/* Menu */}
          <div className="relative" ref={menuRef} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-8 w-40 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30 text-xs font-medium text-gray-700 animate-in fade-in zoom-in-95 duration-100">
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

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        projectTitle={project.title}
        collaborators={collaborators}
      />
    </>
  );
};
