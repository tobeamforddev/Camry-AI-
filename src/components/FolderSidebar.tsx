import React, { useState } from 'react';
import { FolderItem } from '../types';
import { Plus, Search, SlidersHorizontal, Folder } from 'lucide-react';

interface FolderSidebarProps {
  folders: FolderItem[];
  selectedFolderId: string;
  onSelectFolder: (folderId: string) => void;
  onOpenNewFolderModal: () => void;
}

export const FolderSidebar: React.FC<FolderSidebarProps> = ({
  folders,
  selectedFolderId,
  onSelectFolder,
  onOpenNewFolderModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFolders = folders.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-60 h-screen bg-white border-r border-[#D6D3D1] flex flex-col shrink-0 font-sans select-none">
      {/* Top Header */}
      <div className="p-4 pb-2 flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-wider text-[#78716C] uppercase font-sans">
            Camry AI
          </div>
          <h2 className="font-sans text-lg font-bold text-[#0C0A09] tracking-tight">Folders</h2>
        </div>
      </div>

      {/* New Folder Button */}
      <div className="px-4 py-1.5">
        <button
          onClick={onOpenNewFolderModal}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#0C0A09] bg-white border border-[#D6D3D1] rounded-lg hover:bg-[#F5F5F4] hover:border-[#A8A29E] transition-all font-medium text-left shadow-2xs"
        >
          <Plus className="w-4 h-4 text-[#44403C]" />
          <span>New Folder</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search folders"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 text-xs bg-[#F5F5F4] border border-[#D6D3D1] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#A8A29E] focus:bg-white transition-all text-[#0C0A09] placeholder-[#78716C]"
          />
          <button className="absolute right-2.5 text-[#78716C] hover:text-[#0C0A09]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Folder List */}
      <div className="flex-1 overflow-y-auto px-2 py-1 space-y-0.5">
        {filteredFolders.map((folder) => {
          const isSelected = folder.id === selectedFolderId;
          return (
            <button
              key={folder.id}
              onClick={() => onSelectFolder(folder.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-xs rounded-lg transition-colors text-left truncate ${
                isSelected
                  ? 'bg-[#E7E5E4] text-[#0C0A09] font-semibold'
                  : 'text-[#44403C] hover:bg-[#F5F5F4] hover:text-[#0C0A09]'
              }`}
            >
              <Folder className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#0C0A09]' : 'text-[#78716C]'}`} />
              <span className="truncate">{folder.name}</span>
            </button>
          );
        })}

        {filteredFolders.length === 0 && (
          <div className="px-3 py-4 text-center text-xs text-[#78716C]">
            No folders found
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="border-t border-[#E7E5E4] px-4 py-2.5 flex items-center justify-between text-xs text-[#57534E] bg-white font-sans">
        <span className="text-[11px] font-semibold text-[#78716C] uppercase tracking-wider flex items-center gap-1">
          <span className="font-mono text-xs">{folders.length}</span> {folders.length === 1 ? 'Folder' : 'Folders'}
        </span>
        <button
          onClick={onOpenNewFolderModal}
          className="text-xs font-semibold text-[#292524] hover:text-[#0C0A09] transition-colors cursor-pointer"
        >
          + Add
        </button>
      </div>
    </div>
  );
};
