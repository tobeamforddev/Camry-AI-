import React from 'react';
import { ViewMode, SortOption, TypeFilter } from '../types';
import {
  Plus,
  ChevronDown,
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import { CustomDropdown } from './CustomDropdown';

interface MainContentHeaderProps {
  folderName: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  typeFilter: TypeFilter;
  onTypeFilterChange: (type: TypeFilter) => void;
  onOpenNewProjectModal: () => void;
}

export const MainContentHeader: React.FC<MainContentHeaderProps> = ({
  folderName,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  typeFilter,
  onTypeFilterChange,
  onOpenNewProjectModal,
}) => {
  const sortOptions = [
    { value: 'lastViewed', label: 'Last Viewed' },
    { value: 'name', label: 'Name' },
    { value: 'nodes', label: 'Nodes Count' },
  ];

  const typeFilterOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'Form', label: 'Form' },
    { value: 'Chat Assistant', label: 'Chat Assistant' },
  ];

  return (
    <div className="flex flex-col gap-4 mb-5 font-sans select-none">
      {/* Top Title & Primary CTA */}
      <div className="flex items-center justify-between">
        <h1 className="font-sans text-[22px] leading-[28px] font-semibold text-[#0C0A09] tracking-[-0.01em]">
          {folderName}
        </h1>

        {/* New Project CTA */}
        <div className="flex items-center">
          <button
            onClick={onOpenNewProjectModal}
            className="flex items-center gap-1.5 bg-[#B45309] hover:bg-[#92400E] text-white text-[13px] leading-[16px] font-medium px-3.5 py-2 rounded-md transition-all shadow-2xs cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Project</span>
            <ChevronDown className="w-3.5 h-3.5 text-orange-200 ml-0.5" />
          </button>
        </div>
      </div>

      {/* Control Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {/* Left: Search Bar */}
        <div className="relative flex-1 min-w-[200px] max-w-xl">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-[13px] bg-white border border-[#D6D3D1] rounded-md focus:outline-none focus:ring-1 focus:ring-[#A8A29E] transition-all text-[#0C0A09] placeholder-[#78716C] shadow-2xs"
          />
        </div>

        {/* Right: Controls & Dropdowns */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-[#F5F5F4] p-0.5 border border-[#D6D3D1] rounded-md">
            <button
              onClick={() => onViewModeChange('grid')}
              title="Grid View"
              className={`p-1.5 rounded-md transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#0C0A09] shadow-2xs font-medium'
                  : 'text-[#44403C] hover:text-[#0C0A09]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              title="List View"
              className={`p-1.5 rounded-md transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-[#0C0A09] shadow-2xs font-medium'
                  : 'text-[#44403C] hover:text-[#0C0A09]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Custom Sort By Selector */}
          <div className="w-36">
            <CustomDropdown
              options={sortOptions}
              value={sortBy}
              onChange={(val) => onSortChange(val as SortOption)}
              variant="dark"
              triggerClassName="w-full bg-white border border-[#D6D3D1] hover:border-[#A8A29E] text-[#292524] text-[13px] font-medium px-3 py-2 rounded-md flex items-center justify-between shadow-2xs cursor-pointer"
            />
          </div>

          {/* Custom Type Filter Selector */}
          <div className="w-36">
            <CustomDropdown
              options={typeFilterOptions}
              value={typeFilter}
              onChange={(val) => onTypeFilterChange(val as TypeFilter)}
              variant="dark"
              triggerClassName="w-full bg-white border border-[#D6D3D1] hover:border-[#A8A29E] text-[#292524] text-[13px] font-medium px-3 py-2 rounded-md flex items-center justify-between shadow-2xs cursor-pointer"
            />
          </div>

          {/* Filters Button */}
          <button className="flex items-center gap-1.5 bg-white border border-[#D6D3D1] hover:bg-[#F5F5F4] text-[#44403C] text-[13px] font-medium px-3 py-2 rounded-md transition-all shadow-2xs cursor-pointer">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#57534E]" />
            <span>Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};
