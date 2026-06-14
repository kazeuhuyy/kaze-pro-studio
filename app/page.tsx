'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const codeRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLIFrameElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  
  const [files, setFiles] = useState([
    {
      id: 'index.html',
      name: 'index.html',
      type: 'html',
      content: `<!DOCTYPE html>\n<html lang="id">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>My Website</title>\n</head>\n<body>\n    <h1>Selamat Datang</h1>\n    <p>Website ini dibuat dengan KAZE Pro Studio</p>\n</body>\n</html>`
    },
    {
      id: 'styles.css',
      name: 'styles.css',
      type: 'css',
      content: `* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: sans-serif; padding: 20px; }`
    },
    {
      id: 'script.js',
      name: 'script.js',
      type: 'javascript',
      content: `console.log('Hello Kaze Studio!');`
    }
  ]);
  
  const [activeFileId, setActiveFileId] = useState('index.html');
  const [fontSize, setFontSize] = useState(14);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [snippetsOpen, setSnippetsOpen] = useState(false);
  const [newFileName, setNewFileName] = useState('index.html');
  const [newFileType, setNewFileType] = useState('html');
  const [showNewFileModal, setShowNewFileModal] = useState(false);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(true);

  const activeFile = files.find(f => f.id === activeFileId);

  const updatePreview = () => {
    if (!previewRef.current) return;
    const htmlFile = files.find(f => f.type === 'html');
    const cssFile = files.find(f => f.type === 'css');
    const jsFile = files.find(f => f.type === 'javascript');
    let htmlContent = htmlFile?.content || '';
    if (cssFile?.content) htmlContent = htmlContent.replace('</head>', `<style>${cssFile.content}</style></head>`);
    if (jsFile?.content) htmlContent = htmlContent.replace('</body>', `<script>${jsFile.content}<\/script></body>`);
    previewRef.current.srcdoc = htmlContent;
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: value } : f));
    if (autoRefreshEnabled) setTimeout(updatePreview, 300);
  };

  useEffect(() => { updatePreview(); }, [activeFileId]);

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col">
      {/* Header */}
      <header className="px-4 py-3 bg-[#18181b] flex justify-between items-center border-b border-[#38bdf8]">
        <span className="font-bold">KAZE PRO STUDIO</span>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="bg-[#27272a] px-3 py-1 rounded">Menu</button>
      </header>

      {/* Main Workspace - Dibuat Responsive */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        
        {/* Sidebar */}
        {sidebarOpen && (
          <div className="bg-[#18181b] w-full md:w-64 border-r border-[#3f3f46] p-2">
            {files.map(file => (
              <div key={file.id} onClick={() => setActiveFileId(file.id)} className={`p-3 cursor-pointer ${file.id === activeFileId ? 'bg-[#38bdf8] text-black' : ''}`}>
                {file.name}
              </div>
            ))}
          </div>
        )}

        {/* Editor & Preview - Dibuat Responsive */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Editor */}
          <textarea
            value={activeFile?.content || ''}
            onChange={handleCodeChange}
            className="flex-1 h-64 md:h-full bg-[#09090b] p-4 text-white outline-none resize-none"
          />
          
          {/* Preview */}
          <div className="flex-1 h-64 md:h-full border-t md:border-l border-[#3f3f46]">
            <iframe ref={previewRef} className="w-full h-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}