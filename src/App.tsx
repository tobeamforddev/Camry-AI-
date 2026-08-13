import { useState, useMemo } from 'react';
import { FolderItem, ProjectItem, ViewMode, SortOption, TypeFilter, PageType } from './types';
import { INITIAL_FOLDERS, INITIAL_PROJECTS } from './data/mockData';
import { LoginPage } from './components/LoginPage';
import { IconSidebar } from './components/IconSidebar';
import { FolderSidebar } from './components/FolderSidebar';
import { MainContentHeader } from './components/MainContentHeader';
import { ProjectCard } from './components/ProjectCard';
import { ProjectListRow } from './components/ProjectListRow';
import { NewProjectModal } from './components/NewProjectModal';
import { NewFolderModal } from './components/NewFolderModal';
import { CreateAgentPage } from './components/CreateAgentPage';
import { TemplatesPage } from './components/TemplatesPage';
import { CanvasPage } from './components/CanvasPage';
import { ModelStudioPage } from './components/ModelStudioPage';
import { AgentsPage } from './components/AgentsPage';
import { SettingsPage } from './components/SettingsPage';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { HelpDrawer } from './components/HelpDrawer';
import { FolderPlus, Layers } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('login');
  const [userEmail, setUserEmail] = useState<string>('Tobeamford@gmail.com');
  const [activeProjectTitle, setActiveProjectTitle] = useState('Loan Underwriting Agent (1)');
  const [folders, setFolders] = useState<FolderItem[]>(INITIAL_FOLDERS);
  const [selectedFolderId, setSelectedFolderId] = useState<string>('my-projects');
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);

  // Filters & Controls state
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('lastViewed');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [isFolderSidebarOpen, setIsFolderSidebarOpen] = useState(true);

  // Drawers & Modals state
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);

  // Sidebar Tab selection
  const handleTabSelect = (tab: string) => {
    if (tab === 'agents') {
      setCurrentPage('agents');
    } else if (tab === 'templates') {
      setCurrentPage('templates');
    } else if (tab === 'settings') {
      setCurrentPage('settings');
    } else {
      setCurrentPage('dashboard');
    }
  };

  // Current selected folder
  const currentFolder = useMemo(() => {
    return folders.find((f) => f.id === selectedFolderId) || folders[0];
  }, [folders, selectedFolderId]);

  // Filtered and sorted projects
  const filteredProjects = useMemo(() => {
    let result = projects.filter((p) => p.folderId === selectedFolderId);

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.type && p.type.toLowerCase().includes(q))
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter((p) => p.type === typeFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'nodes') {
        return b.nodeCount - a.nodeCount;
      }
      return 0;
    });

    return result;
  }, [projects, selectedFolderId, searchQuery, typeFilter, sortBy]);

  // Actions
  const handleAddFolder = (folderName: string) => {
    const newId = folderName.toLowerCase().replace(/\s+/g, '-');
    const newFolder: FolderItem = {
      id: newId,
      name: folderName,
    };
    setFolders([...folders, newFolder]);
    setSelectedFolderId(newId);
  };

  const handleAddProject = (newProjData: Omit<ProjectItem, 'id'>) => {
    const newProj: ProjectItem = {
      ...newProjData,
      id: `proj-${Date.now()}`,
    };
    setProjects([newProj, ...projects]);
    setActiveProjectTitle(newProj.title);
    setCurrentPage('canvas');
  };

  const handleOpenProject = (project: ProjectItem) => {
    setActiveProjectTitle(project.title);
    if (project.type === 'AI Agent Pipeline') {
      setCurrentPage('model-studio');
    } else {
      setCurrentPage('canvas');
    }
  };

  const handleCreateAgentFromTemplate = (title: string, type: string) => {
    const isModel = type === 'AI Agent Pipeline' || type === 'AI Model' || type === 'Model';
    const isForm = type === 'Form';
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title,
      type: isModel ? 'AI Agent Pipeline' : isForm ? 'Form' : 'Chat Assistant',
      isPublished: true,
      nodeCount: title.includes('Workflow') ? 4 : title.includes('Live') ? 3 : 2,
      nodeIcons: title.includes('Workflow')
        ? ['openai', 'doc', 'db', 'refresh']
        : title.includes('Live')
        ? ['chat', 'openai', 'anthropic']
        : ['openai', 'doc'],
      authorBadge: 'E',
      authorBadgeColor: 'bg-emerald-700',
      updatedAt: 'Just now',
      folderId: selectedFolderId,
    };
    setProjects([newProj, ...projects]);
    setActiveProjectTitle(title);
    if (isModel) {
      setCurrentPage('model-studio');
    } else {
      setCurrentPage('canvas');
    }
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleDuplicateProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;

    const dup: ProjectItem = {
      ...target,
      id: `proj-${Date.now()}`,
      title: `${target.title} (Copy)`,
      updatedAt: 'Just now',
    };
    setProjects([dup, ...projects]);
  };

  const handleTogglePublish = (id: string) => {
    setProjects(
      projects.map((p) =>
        p.id === id ? { ...p, isPublished: !p.isPublished } : p
      )
    );
  };

  // Page 1: Sign in with Google
  if (currentPage === 'login') {
    return (
      <LoginPage
        onSignIn={(email) => {
          setUserEmail(email);
          setCurrentPage('dashboard');
        }}
      />
    );
  }

  // If viewing the canvas page, render full screen Canvas
  if (currentPage === 'canvas') {
    return (
      <CanvasPage
        projectTitle={activeProjectTitle}
        onBack={() => setCurrentPage('dashboard')}
      />
    );
  }

  // If viewing the AI Agent Pipeline Studio page
  if (currentPage === 'model-studio') {
    return (
      <ModelStudioPage
        modelTitle={activeProjectTitle}
        onBack={() => setCurrentPage('dashboard')}
      />
    );
  }

  return (
    <div className="flex h-screen bg-[#FAFAFA] text-[#0C0A09] overflow-hidden font-sans">
      {/* 1. Leftmost Icon Sidebar */}
      <IconSidebar
        activeTab={
          currentPage === 'templates'
            ? 'templates'
            : currentPage === 'agents'
            ? 'agents'
            : currentPage === 'settings'
            ? 'settings'
            : 'projects'
        }
        onTabSelect={handleTabSelect}
        isFolderSidebarOpen={isFolderSidebarOpen}
        onToggleFolderSidebar={() => setIsFolderSidebarOpen(!isFolderSidebarOpen)}
        onLogout={() => setCurrentPage('login')}
        userEmail={userEmail}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenSettings={() => setCurrentPage('settings')}
      />

      {/* 2. Middle Folder Navigation Panel (shown on dashboard) */}
      {isFolderSidebarOpen && currentPage === 'dashboard' && (
        <FolderSidebar
          folders={folders}
          selectedFolderId={selectedFolderId}
          onSelectFolder={(id) => {
            setSelectedFolderId(id);
            setCurrentPage('dashboard');
          }}
          onOpenNewFolderModal={() => setIsNewFolderModalOpen(true)}
        />
      )}

      {/* 3. Main Workspace Area */}
      {currentPage === 'templates' ? (
        <TemplatesPage
          onClose={() => setCurrentPage('dashboard')}
          onSelectTemplate={(title, type) => {
            handleCreateAgentFromTemplate(title, type);
          }}
        />
      ) : currentPage === 'create-agent' ? (
        <CreateAgentPage
          onBack={() => setCurrentPage('dashboard')}
          onOpenTemplates={() => setCurrentPage('templates')}
          onCreateAgent={handleCreateAgentFromTemplate}
        />
      ) : currentPage === 'agents' ? (
        <AgentsPage
          onOpenCanvas={(title) => {
            setActiveProjectTitle(title);
            setCurrentPage('canvas');
          }}
          onCreateAgent={() => setCurrentPage('create-agent')}
        />
      ) : currentPage === 'settings' ? (
        <SettingsPage
          userEmail={userEmail}
          onBackToDashboard={() => setCurrentPage('dashboard')}
        />
      ) : (
        <main className="flex-1 h-screen overflow-y-auto px-6 py-5 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto">
            {/* Main Content Header */}
            <MainContentHeader
              folderName={currentFolder?.name || 'Projects'}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortBy={sortBy}
              onSortChange={setSortBy}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              onOpenNewProjectModal={() => setCurrentPage('create-agent')}
            />

            {/* Projects Content Grid / List */}
            {filteredProjects.length > 0 ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pb-12">
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onOpenProject={handleOpenProject}
                      onDelete={handleDeleteProject}
                      onDuplicate={handleDuplicateProject}
                      onTogglePublish={handleTogglePublish}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-2.5 pb-12">
                  {filteredProjects.map((project) => (
                    <ProjectListRow
                      key={project.id}
                      project={project}
                      onOpenProject={handleOpenProject}
                      onDelete={handleDeleteProject}
                      onDuplicate={handleDuplicateProject}
                      onTogglePublish={handleTogglePublish}
                    />
                  ))}
                </div>
              )
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-[#D6D3D1] rounded-lg p-8 text-center my-4 shadow-2xs">
                <div className="w-12 h-12 rounded-md bg-[#F5F5F4] flex items-center justify-center text-[#57534E] mb-3 border border-[#D6D3D1]">
                  <Layers className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-sans text-base font-semibold text-[#0C0A09] mb-1">
                  No projects found in {currentFolder.name}
                </h3>
                <p className="text-xs text-[#78716C] max-w-sm mb-5 font-sans">
                  {searchQuery
                    ? `No projects matching "${searchQuery}". Try clearing search filters.`
                    : 'Start building intelligent AI Agent workflows, Chat Assistants, or Forms.'}
                </p>
                <button
                  onClick={() => setCurrentPage('create-agent')}
                  className="flex items-center gap-2 bg-[#B45309] hover:bg-[#92400E] text-white text-[13px] leading-[16px] font-medium px-4 py-2.5 rounded-md transition-all font-sans shadow-2xs cursor-pointer"
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>Create New AI Agent</span>
                </button>
              </div>
            )}
          </div>
        </main>
      )}

      {/* Modals */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onAddProject={handleAddProject}
        currentFolderId={selectedFolderId}
      />

      <NewFolderModal
        isOpen={isNewFolderModalOpen}
        onClose={() => setIsNewFolderModalOpen(false)}
        onAddFolder={handleAddFolder}
      />

      {/* Drawers */}
      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onNavigateToAgent={() => {
          setCurrentPage('agents');
        }}
      />

      <HelpDrawer
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
}


