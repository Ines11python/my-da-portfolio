import React, { useState } from 'react';
import { NoteNode } from '../types';
import { ChevronRight, ChevronDown, FileText, Folder, FolderOpen } from 'lucide-react';

interface FileTreeProps {
  nodes: NoteNode[];
  activeFileId: string | null;
  onSelectFile: (node: NoteNode) => void;
  level?: number;
}

const FileTree: React.FC<FileTreeProps> = ({ nodes, activeFileId, onSelectFile, level = 0 }) => {
  return (
    <div className="flex flex-col">
      {nodes.map((node) => (
        <FileTreeNode 
          key={node.id} 
          node={node} 
          activeFileId={activeFileId} 
          onSelectFile={onSelectFile} 
          level={level} 
        />
      ))}
    </div>
  );
};

interface FileTreeNodeProps {
  node: NoteNode;
  activeFileId: string | null;
  onSelectFile: (node: NoteNode) => void;
  level: number;
}

const FileTreeNode: React.FC<FileTreeNodeProps> = ({ node, activeFileId, onSelectFile, level }) => {
  const [isOpen, setIsOpen] = useState(node.isOpen || false);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.type === 'folder') {
      setIsOpen(!isOpen);
    } else {
      onSelectFile(node);
    }
  };

  const isActive = activeFileId === node.id;
  const paddingLeft = `${level * 16 + 12}px`;

  return (
    <div>
      <div 
        onClick={handleToggle}
        className={`
          flex items-center py-1.5 pr-2 cursor-pointer text-sm select-none transition-colors
          ${isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}
        `}
        style={{ paddingLeft }}
      >
        <span className="mr-1.5 opacity-70">
          {node.type === 'folder' ? (
            isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : (
             <div className="w-[14px]" /> // Spacer for alignment
          )}
        </span>
        
        <span className="mr-2 text-gray-500">
          {node.type === 'folder' ? (
            isOpen ? <FolderOpen size={16} /> : <Folder size={16} />
          ) : (
            <FileText size={16} />
          )}
        </span>
        
        <span className={`truncate ${isActive ? 'font-medium' : 'font-normal'}`}>
          {node.name}
        </span>
      </div>

      {node.type === 'folder' && isOpen && node.children && (
        <FileTree 
          nodes={node.children} 
          activeFileId={activeFileId} 
          onSelectFile={onSelectFile} 
          level={level + 1} 
        />
      )}
    </div>
  );
};

export default FileTree;