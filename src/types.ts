export type NodeType = 'doc' | 'chat' | 'db' | 'openai' | 'claude' | 'kimi' | 'sharepoint' | 'gdrive' | 'python' | 'anthropic' | 'snowflake' | 'refresh' | 'mail' | 'form';

export interface Collaborator {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  color?: string;
  role?: 'Owner' | 'Editor' | 'Viewer';
}

export interface ProjectItem {
  id: string;
  title: string;
  type?: 'Form' | 'Chat Assistant' | string;
  isPublished: boolean;
  nodeCount: number;
  nodeIcons: NodeType[];
  authorBadge: string;
  authorBadgeColor?: string; // e.g. green, blue
  updatedAt: string;
  folderId: string;
  description?: string;
  collaborators?: Collaborator[];
  tags?: string[];
  summary?: string;
  lastLog?: {
    status: 'success' | 'failed' | 'pending';
    latency: string;
    timestamp: string;
    tokens?: string;
  };
}

export interface FolderItem {
  id: string;
  name: string;
  isDefault?: boolean;
}

export type ViewMode = 'grid' | 'list';
export type SortOption = 'lastViewed' | 'name' | 'nodes';
export type TypeFilter = 'all' | 'Form' | 'Chat Assistant' | 'AI Agent' | 'AI Agent Pipeline';
export type PageType = 'login' | 'dashboard' | 'agents' | 'create-agent' | 'templates' | 'canvas' | 'model-studio' | 'settings';
