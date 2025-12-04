export type NoteType = 'file' | 'folder';

export interface NoteNode {
  id: string;
  name: string;
  type: NoteType;
  content?: string; // Markdown content if it's a file
  children?: NoteNode[]; // Children if it's a folder
  isOpen?: boolean; // UI state for folder expansion
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
}

export type Tab = 'home' | 'notes' | 'projects';