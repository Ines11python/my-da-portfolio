
import React, { useState } from 'react';
import { BookOpen, Github, Linkedin, Mail, Menu, X, ExternalLink, Database, FileText } from 'lucide-react';
import { PROFILE, NOTE_TREE, PROJECTS, TECH_STACK } from './constants';
import { NoteNode, Tab } from './types';
import MarkdownRenderer from './components/MarkdownRenderer';
import FileTree from './components/FileTree';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [activeNote, setActiveNote] = useState<NoteNode | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  React.useEffect(() => {
    // Attempt to open the first available file on load
    if (!activeNote) {
       const findFirstFile = (nodes: NoteNode[]): NoteNode | null => {
         for (const node of nodes) {
           if (node.type === 'file') return node;
           if (node.children) {
             const found = findFirstFile(node.children);
             if (found) return found;
           }
         }
         return null;
       };
       const initialNote = findFirstFile(NOTE_TREE);
       if (initialNote) setActiveNote(initialNote);
    }
  }, []);

  const handleNoteSelect = (node: NoteNode) => {
    setActiveNote(node);
    setMobileSidebarOpen(false);
    if (window.innerWidth < 768) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const NavLink = ({ tab, label }: { tab: Tab; label: string }) => (
    <button
      onClick={() => {
        setActiveTab(tab);
        setMobileMenuOpen(false);
      }}
      className={`relative px-1 py-2 text-sm font-medium transition-colors duration-200 ${
        activeTab === tab 
          ? 'text-gray-900' 
          : 'text-gray-500 hover:text-gray-900'
      }`}
    >
      {label}
      {activeTab === tab && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900 rounded-full" />
      )}
    </button>
  );

  const renderHome = () => (
    <div className="animate-fade-in max-w-7xl mx-auto px-6 py-16 lg:py-24 min-h-[calc(100vh-80px)] flex items-center">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24 w-full items-start">
        
        {/* Left Column: Profile & Contact */}
        <div className="flex-shrink-0 w-full md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
           <div className="relative mb-10 group">
              <div className="absolute inset-0 bg-blue-100 rounded-3xl rotate-6 transform group-hover:rotate-3 transition-transform duration-300"></div>
              <img 
                src="https://i.ibb.co/Z1kHPsky/linnked-in-photp.jpg" 
                alt="Profile" 
                className="relative w-56 h-56 lg:w-64 lg:h-64 rounded-3xl object-cover shadow-2xl border-4 border-white transform transition-transform duration-300 group-hover:scale-105"
              />
           </div>
           
           <h1 className="text-4xl lg:text-6xl font-heading font-extrabold text-gray-900 mb-3 tracking-tight">{PROFILE.name}</h1>
           <p className="text-xl text-blue-600 font-medium mb-2">{PROFILE.role}</p>
           <p className="text-gray-500 mb-8 flex items-center font-medium">
              📍 {PROFILE.location}
           </p>
           
           <div className="flex flex-col w-full gap-4">
              <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center md:justify-start px-8 py-3.5 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 hover:shadow-2xl hover:-translate-y-0.5 group">
                 <Github size={20} className="mr-3 group-hover:scale-110 transition-transform"/> 
                 <span className="font-semibold">GitHub Profile</span>
              </a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center md:justify-start px-8 py-3.5 bg-[#0077b5] text-white rounded-2xl hover:bg-[#006396] transition-all shadow-xl shadow-blue-100 hover:shadow-2xl hover:-translate-y-0.5 group">
                 <Linkedin size={20} className="mr-3 group-hover:scale-110 transition-transform"/> 
                 <span className="font-semibold">Connect on LinkedIn</span>
              </a>
              <a href={PROFILE.socials.email} 
                 className="flex items-center justify-center md:justify-start px-8 py-3.5 border-2 border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all group">
                 <Mail size={20} className="mr-3 text-gray-400 group-hover:text-gray-600 transition-colors"/> 
                 <span className="font-semibold">Send Email</span>
              </a>
           </div>
        </div>

        {/* Right Column: Intro, Purpose, Tech */}
        <div className="w-full md:w-2/3 space-y-12">
           
           {/* Website Purpose Box */}
           <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/50 backdrop-blur-sm">
              <h3 className="flex items-center text-blue-900 font-heading font-bold text-lg mb-3">
                 <span className="bg-white p-1.5 rounded-lg shadow-sm mr-2.5 text-lg">👋</span> 
                 About This Website
              </h3>
              <p className="text-blue-900/80 leading-relaxed text-base">
                 Welcome to my personal digital garden. This site serves as a central hub for my 
                 <strong> Data Analysis Notes</strong> (structured Markdown-style) and a portfolio of my 
                 <strong> Full-Stack Projects</strong>. It is designed to document my learning journey 
                 and showcase my technical capabilities in transforming data into insights.
              </p>
           </div>

           {/* Bio */}
           <div>
              <div className="flex items-center mb-6">
                 <div className="w-1.5 h-8 bg-blue-500 rounded-full mr-4"></div>
                 <h2 className="text-3xl font-heading font-bold text-gray-900">About Me</h2>
              </div>
              <div className="prose prose-lg prose-slate max-w-none text-gray-600 leading-loose">
                  <MarkdownRenderer content={PROFILE.bio_markdown} />
              </div>
           </div>

           {/* Tech Stack Grid */}
           <div>
              <div className="flex items-center mb-8">
                 <div className="w-1.5 h-8 bg-pink-500 rounded-full mr-4"></div>
                 <h2 className="text-3xl font-heading font-bold text-gray-900">Technical Arsenal</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                 {TECH_STACK.map((group) => (
                     <div key={group.category} className="space-y-4">
                         <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">{group.category}</h4>
                         <div className="flex flex-wrap gap-2.5">
                             {group.items.map(skill => (
                                 <span key={skill} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold shadow-sm hover:border-gray-300 hover:shadow-md transition-all cursor-default">
                                     {skill}
                                 </span>
                             ))}
                         </div>
                     </div>
                 ))}
              </div>
           </div>

        </div>
      </div>
    </div>
  );

  const renderNotes = () => (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-80px)]">
      <div className="flex flex-col md:flex-row h-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-200 overflow-hidden ring-1 ring-gray-100">
        
        {/* Mobile Header for Notes */}
        <div className="md:hidden p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
           <span className="font-semibold text-gray-700 text-sm truncate pr-4">
             {activeNote ? activeNote.name : 'All Notes'}
           </span>
           <button onClick={() => setMobileSidebarOpen(true)} className="text-gray-500 hover:text-gray-700">
             <Menu size={20} />
           </button>
        </div>

        {/* Sidebar */}
        <div className={`
          absolute inset-0 z-20 md:static md:w-80 bg-gray-50/80 backdrop-blur-xl md:backdrop-blur-none md:bg-gray-50 border-r border-gray-200/80 
          transform transition-transform duration-300 ease-in-out flex flex-col
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="p-6 border-b border-gray-200/80 flex justify-between items-center">
            <span className="font-heading font-bold text-gray-900 flex items-center gap-3 text-lg">
               <div className="p-1.5 bg-blue-100 rounded-lg text-blue-600">
                 <Database size={18}/>
               </div>
               Knowledge Base
            </span>
            <button className="md:hidden p-1 rounded hover:bg-gray-200" onClick={() => setMobileSidebarOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
             <FileTree 
                nodes={NOTE_TREE} 
                activeFileId={activeNote?.id || null} 
                onSelectFile={handleNoteSelect} 
             />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-white relative custom-scrollbar">
           {activeNote ? (
             <div className="max-w-4xl mx-auto px-8 md:px-12 py-12 md:py-16">
               <div className="mb-10 pb-6 border-b border-gray-100">
                  <div className="flex items-center text-sm text-gray-400 mb-4 font-medium uppercase tracking-wider">
                     <FileText size={14} className="mr-2"/>
                     Markdown Note
                  </div>
                  <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 tracking-tight leading-tight">
                    {activeNote.name.replace('.md', '')}
                  </h1>
               </div>
               <MarkdownRenderer content={activeNote.content || ''} />
             </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center text-gray-400">
               <div className="p-6 bg-gray-50 rounded-3xl mb-6">
                 <BookOpen size={48} className="opacity-20 text-gray-900" />
               </div>
               <p className="font-medium text-lg">Select a note to begin reading</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-fade-in">
      <div className="text-center mb-20">
         <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6 tracking-tight">Selected Projects</h2>
         <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed">
           A collection of data visualization, engineering pipelines, and full-stack applications.
         </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {PROJECTS.map((project) => (
          <div key={project.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1">
            <div className="h-72 overflow-hidden relative">
              <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/0 transition-colors z-10" />
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-heading font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map(tech => (
                  <span key={tech} className="px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-bold rounded-lg uppercase tracking-wide border border-gray-100">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-6 pt-6 border-t border-gray-50">
                 {project.repoUrl && (
                   <a href={project.repoUrl} className="flex items-center text-sm font-bold text-gray-900 hover:text-blue-600 transition-colors">
                     <Github size={18} className="mr-2" /> View Code
                   </a>
                 )}
                 {project.demoUrl && (
                   <a href={project.demoUrl} className="flex items-center text-sm font-bold text-gray-900 hover:text-blue-600 transition-colors">
                     <ExternalLink size={18} className="mr-2" /> Live Demo
                   </a>
                 )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Website Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="text-2xl font-heading font-bold text-gray-900 tracking-tighter cursor-pointer hover:opacity-80 transition-opacity flex items-baseline"
          >
            {PROFILE.name.split(' ')[0] || 'My'}<span className="text-blue-600">.</span>DA
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink tab="home" label="Home" />
            <NavLink tab="notes" label="Notes" />
            <NavLink tab="projects" label="Projects" />
            <div className="h-6 w-px bg-gray-200 mx-2"></div>
            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
               <Github size={20} />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-24 px-6 md:hidden animate-fade-in">
           <div className="flex flex-col space-y-8 text-center">
             <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="text-3xl font-heading font-bold text-gray-900">Home</button>
             <button onClick={() => { setActiveTab('notes'); setMobileMenuOpen(false); }} className="text-3xl font-heading font-bold text-gray-900">Notes</button>
             <button onClick={() => { setActiveTab('projects'); setMobileMenuOpen(false); }} className="text-3xl font-heading font-bold text-gray-900">Projects</button>
           </div>
        </div>
      )}

      {/* Main Content */}
      <main>
        {activeTab === 'home' && renderHome()}
        {activeTab === 'notes' && renderNotes()}
        {activeTab === 'projects' && renderProjects()}
      </main>

      {/* Simple Footer */}
      {activeTab !== 'notes' && (
        <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
