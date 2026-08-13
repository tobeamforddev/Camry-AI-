import React, { useState } from 'react';
import { CamryLogo } from './CamryLogo';
import {
  ChevronLeft,
  LogOut,
  UserCheck,
  Settings,
  User,
} from 'lucide-react';
import {
  ProjectsGlyph,
  BotAgentGlyph,
  SearchGlyph,
  BellGlyph,
  HelpGlyph
} from './AnimatedGlyphs';

interface IconSidebarProps {
  activeTab?: string;
  onTabSelect?: (tab: string) => void;
  isFolderSidebarOpen?: boolean;
  onToggleFolderSidebar?: () => void;
  onLogout?: () => void;
  userEmail?: string;
  onOpenNotifications?: () => void;
  onOpenHelp?: () => void;
  onOpenSettings?: () => void;
}

export const IconSidebar: React.FC<IconSidebarProps> = ({
  activeTab = 'projects',
  onTabSelect,
  isFolderSidebarOpen = true,
  onToggleFolderSidebar,
  onLogout,
  userEmail = 'Tobeamford@gmail.com',
  onOpenNotifications,
  onOpenHelp,
  onOpenSettings,
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navItems = [
    { id: 'projects', glyph: ProjectsGlyph, label: 'Projects & Workflows' },
    { id: 'agents', glyph: BotAgentGlyph, label: 'AI Agents' },
    { id: 'templates', glyph: SearchGlyph, label: 'Templates' },
  ];

  return (
    <aside className="w-14 h-screen bg-white border-r border-[#D6D3D1] flex flex-col items-center justify-between py-3 shrink-0 z-20 relative font-sans">
      {/* Top Logo */}
      <div className="flex flex-col items-center gap-5 w-full">
        <button
          onClick={() => onTabSelect?.('projects')}
          title="Camry AI"
          className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <CamryLogo className="w-8 h-8" />
        </button>

        {/* Navigation items */}
        <nav className="flex flex-col items-center gap-1.5 w-full px-2">
          {navItems.map((item) => {
            const GlyphComponent = item.glyph;
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => onTabSelect?.(item.id)}
                title={item.label}
                className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200 cursor-pointer group ${
                  isActive ? 'bg-gray-100 text-black font-semibold shadow-2xs' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <GlyphComponent className="w-5 h-5" isActive={isActive} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Icons & Avatar */}
      <div className="flex flex-col items-center gap-2.5 w-full px-2 relative">
        <button
          onClick={onOpenNotifications}
          title="Notifications Center"
          className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors relative cursor-pointer group"
        >
          <BellGlyph className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#0C0A09] rounded-full animate-pulse" />
        </button>

        <button
          onClick={onOpenHelp}
          title="Help & Documentation"
          className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer group"
        >
          <HelpGlyph className="w-5 h-5" />
        </button>

        {onToggleFolderSidebar && (
          <button
            onClick={onToggleFolderSidebar}
            title={isFolderSidebarOpen ? 'Collapse Folders' : 'Expand Folders'}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform duration-200 ${!isFolderSidebarOpen ? 'rotate-180' : ''}`} />
          </button>
        )}

        {/* User Avatar with Dropdown */}
        <div className="mt-1 relative">
          <button
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            title={`Account Settings: ${userEmail}`}
            className="w-8 h-8 rounded-md bg-[#0C0A09] text-white flex items-center justify-center cursor-pointer hover:bg-[#1C1917] transition-all shadow-2xs"
          >
            <User className="w-4 h-4 text-white" />
          </button>

          {isProfileMenuOpen && (
            <div className="absolute bottom-0 left-12 w-56 bg-white border border-[#D6D3D1] rounded-xl shadow-xl p-3 z-50 font-space animate-in fade-in duration-150">
              <div className="flex items-center gap-2.5 pb-2 mb-2 border-b border-[#E7E5E4]">
                <div className="w-7 h-7 rounded-md bg-[#0C0A09] text-white flex items-center justify-center shrink-0">
                  <User className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-gray-900 font-space truncate">Tobe Amford</div>
                  <div className="text-[10px] text-gray-500 font-mono truncate">{userEmail}</div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#292524] font-medium px-2 py-1.5 rounded-md bg-[#E7E5E4] mb-1 border border-[#D6D3D1]">
                  <UserCheck className="w-3.5 h-3.5 text-[#292524]" />
                  <span>Workspace Auth Active</span>
                </div>

                {onOpenSettings && (
                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      onOpenSettings();
                    }}
                    className="w-full flex items-center gap-2 text-xs font-medium text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors cursor-pointer text-left"
                  >
                    <Settings className="w-3.5 h-3.5 text-gray-500" />
                    <span>Workspace Settings</span>
                  </button>
                )}

                {onLogout && (
                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 text-xs font-medium text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors cursor-pointer text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

