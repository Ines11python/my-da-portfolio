import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkBreaks from 'remark-breaks';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { Info, AlertTriangle, XCircle, CheckCircle, FileText, Lightbulb, Flame } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
}

// Function to handle Obsidian-specific formatting before standard markdown parsing
const preprocessContent = (markdown: string) => {
  if (!markdown) return '';
  
  let content = markdown;

  // 1. Fix Obsidian Highlights: ==text== -> <mark>text</mark>
  content = content.replace(/==([^=]+)==/g, '<mark>$1</mark>');

  // 2. Fix Lists & Headers stuck to previous paragraphs
  // Insert a double newline if a list item or header is strictly following a non-newline char
  // Fix unordered lists
  content = content.replace(/([^\n])\n(\s*[-*] )/g, '$1\n\n$2');
  // Fix ordered lists
  content = content.replace(/([^\n])\n(\s*\d+\. )/g, '$1\n\n$2');
  // Fix headers (#)
  content = content.replace(/([^\n])\n(#+\s)/g, '$1\n\n$2');

  return content;
};

// Helper to get callout styles
const getCalloutStyle = (type: string) => {
  const t = type.toLowerCase();
  switch (t) {
    case 'note':
    case 'info':
      return { 
        className: 'bg-sky-50 border-l-4 border-sky-500 text-sky-900',
        icon: <Info className="w-5 h-5 text-sky-500" /> 
      };
    case 'abstract':
    case 'summary':
    case 'tldr':
      return { 
        className: 'bg-teal-50 border-l-4 border-teal-500 text-teal-900',
        icon: <FileText className="w-5 h-5 text-teal-500" /> 
      };
    case 'warning':
    case 'attention':
    case 'caution':
      return { 
        className: 'bg-amber-50 border-l-4 border-amber-500 text-amber-900',
        icon: <AlertTriangle className="w-5 h-5 text-amber-600" /> 
      };
    case 'danger':
    case 'error':
    case 'failure':
    case 'bug':
      return { 
        className: 'bg-red-50 border-l-4 border-red-500 text-red-900',
        icon: <XCircle className="w-5 h-5 text-red-500" /> 
      };
    case 'success':
    case 'check':
    case 'done':
      return { 
        className: 'bg-emerald-50 border-l-4 border-emerald-500 text-emerald-900',
        icon: <CheckCircle className="w-5 h-5 text-emerald-500" /> 
      };
    case 'tip':
    case 'hint':
    case 'important':
      return { 
        className: 'bg-violet-50 border-l-4 border-violet-500 text-violet-900',
        icon: <Lightbulb className="w-5 h-5 text-violet-500" /> 
      };
    case 'example':
      return { 
        className: 'bg-fuchsia-50 border-l-4 border-fuchsia-500 text-fuchsia-900',
        icon: <Flame className="w-5 h-5 text-fuchsia-500" /> 
      };
    default:
      return { 
        className: 'bg-gray-50 border-l-4 border-gray-400 text-gray-800',
        icon: <FileText className="w-5 h-5 text-gray-500" /> 
      };
  }
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const processedContent = preprocessContent(content);

  return (
    <div className="prose prose-lg prose-slate max-w-none 
      prose-headings:font-heading prose-headings:font-bold prose-headings:text-gray-900 
      prose-p:text-gray-600 prose-p:leading-loose
      prose-li:text-gray-600 prose-li:my-1
      prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline hover:prose-a:text-blue-700
      prose-strong:text-gray-900 prose-strong:font-bold
      prose-code:text-pink-600 prose-code:bg-gray-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-mono prose-code:text-[0.9em] prose-code:font-medium prose-code:before:content-none prose-code:after:content-none
      prose-pre:bg-[#1e1e2e] prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:shadow-lg prose-pre:border prose-pre:border-gray-800
      prose-img:rounded-xl prose-img:shadow-md prose-img:my-8">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm, remarkMath, remarkBreaks]}
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={{
          // Render Obsidian ==highlight== using the <mark> tag
          mark: ({node, ...props}) => (
             <mark className="bg-yellow-200 text-gray-900 px-1 py-0.5 rounded-sm mx-0.5 font-medium" {...props} />
          ),
          h1: ({node, ...props}) => <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 mt-4 text-gray-900 tracking-tight" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl md:text-3xl font-heading font-bold mt-16 mb-6 text-gray-900 border-b border-gray-100 pb-4" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-xl md:text-2xl font-heading font-bold mt-10 mb-4 text-gray-900" {...props} />,
          
          // Custom parsing for Obsidian Callouts (> [!NOTE])
          blockquote: ({node, children, ...props}) => {
             const childrenArray = React.Children.toArray(children);
             const firstChild = childrenArray[0];
             
             if (React.isValidElement(firstChild) && firstChild.type === 'p') {
                const pProps = firstChild.props as { children?: React.ReactNode };
                
                // Safely extract the first text node to check for [!NOTE]
                const pChildren = React.Children.toArray(pProps.children);
                let textContent = "";
                if (pChildren.length > 0 && typeof pChildren[0] === 'string') {
                    textContent = pChildren[0];
                }

                // Regex to find [!TYPE]
                const match = textContent.match(/^\[!(\w+)\]/i);
                
                if (match) {
                   const calloutType = match[1];
                   const style = getCalloutStyle(calloutType);
                   
                   // Determine title
                   let calloutTitle = calloutType.charAt(0).toUpperCase() + calloutType.slice(1);
                   const titleMatch = textContent.match(/^\[!(\w+)\]\s*(.*)$/i);
                   if (titleMatch && titleMatch[2]) {
                      calloutTitle = titleMatch[2];
                   }

                   return (
                      <div className={`my-8 p-5 rounded-xl shadow-sm border border-transparent ${style.className}`}>
                         <div className="flex items-center font-bold mb-3 text-base">
                            <span className="mr-3">{style.icon}</span>
                            {calloutTitle}
                         </div>
                         <div className="prose-p:my-2 opacity-90 text-base leading-relaxed">
                             {childrenArray.map((child, index) => {
                                if (index === 0 && React.isValidElement(child)) {
                                   const childProps = child.props as { children?: React.ReactNode };
                                   const cChildren = React.Children.toArray(childProps.children);
                                   return (
                                     <div key={index}>
                                       {cChildren.map((cc, i) => {
                                          if (i === 0 && typeof cc === 'string') {
                                             return cc.replace(/^\[!(\w+)\]\s*(.*)?/i, '');
                                          }
                                          return cc;
                                       })}
                                     </div>
                                   );
                                }
                                return child;
                             })}
                         </div>
                      </div>
                   )
                }
             }
             
             // Default Blockquote
             return (
               <blockquote className="border-l-4 border-gray-200 pl-6 italic text-gray-600 my-8 py-2 bg-gray-50/50 rounded-r-lg" {...props}>
                 {children}
               </blockquote>
             )
          },

          code: ({node, className, children, ...props}) => {
             const match = /language-(\w+)/.exec(className || '')
             const isInline = !match && !String(children).includes('\n');
             return isInline ? (
                <code className="bg-gray-100 text-pink-600 px-1.5 py-0.5 rounded font-mono text-[0.9em] font-medium" {...props}>
                  {children}
                </code>
             ) : (
                <div className="relative group">
                  <div className="absolute top-3 right-3 flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                  </div>
                  <code className="block bg-[#1e1e2e] text-gray-100 p-6 pt-8 rounded-xl overflow-x-auto font-mono text-sm my-6 leading-relaxed shadow-lg border border-gray-800" {...props}>
                    {children}
                  </code>
                </div>
             )
          }
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;