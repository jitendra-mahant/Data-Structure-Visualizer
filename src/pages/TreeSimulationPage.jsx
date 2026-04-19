import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitMerge, ChevronRight, ChevronDown, Clock, Code2 } from 'lucide-react';

const initialTree = {
  id: 'html',
  tag: 'html',
  expanded: true,
  children: [
    {
      id: 'head',
      tag: 'head',
      expanded: false,
      children: [
        { id: 'title', tag: 'title', expanded: true, children: [] },
        { id: 'meta', tag: 'meta', expanded: true, children: [] }
      ]
    },
    {
      id: 'body',
      tag: 'body',
      expanded: true,
      children: [
        {
          id: 'div-app',
          tag: 'div#app',
          expanded: true,
          children: [
            { id: 'header', tag: 'header', expanded: true, children: [] },
            { id: 'main', tag: 'main', expanded: true, children: [] },
            { id: 'footer', tag: 'footer', expanded: true, children: [] }
          ]
        }
      ]
    }
  ]
};

export default function TreeSimulationPage() {
  const [tree, setTree] = useState(initialTree);
  const [logs, setLogs] = useState([]);
  const [btsMode, setBtsMode] = useState(false);
  const [activeCodeLine, setActiveCodeLine] = useState(null);
  const [highlightedNode, setHighlightedNode] = useState(null);

  const trans = btsMode ? { type: "tween", duration: 1.0, ease: "easeInOut" } : { type: "spring", stiffness: 300, damping: 25 };

  const addLog = (msg) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [{ id: Math.random(), time, message: msg }, ...prev].slice(0, 20));
  };

  const toggleNode = (nodeId, currentTree) => {
    if (currentTree.id === nodeId) {
      if (!currentTree.expanded) {
          addLog(`Expanded node <${currentTree.tag}> -> visually traversing children`);
          setActiveCodeLine('expand');
          setHighlightedNode(nodeId);
          setTimeout(() => { setActiveCodeLine(null); setHighlightedNode(null); }, btsMode ? 2000 : 800);
      } else {
          addLog(`Collapsed node <${currentTree.tag}>`);
          setActiveCodeLine('collapse');
          setHighlightedNode(nodeId);
          setTimeout(() => { setActiveCodeLine(null); setHighlightedNode(null); }, btsMode ? 1000 : 500);
      }
      return { ...currentTree, expanded: !currentTree.expanded };
    }
    if (currentTree.children) {
      return {
        ...currentTree,
        children: currentTree.children.map(child => toggleNode(nodeId, child))
      };
    }
    return currentTree;
  };

  const handleToggle = (id) => {
    setTree(toggleNode(id, tree));
  };

  const TreeNode = ({ node, depth = 0 }) => {
    const hasChildren = node.children && node.children.length > 0;
    const isHighlighted = highlightedNode === node.id;
    return (
      <div className="flex flex-col">
        <motion.div 
          layout
          onClick={() => hasChildren && handleToggle(node.id)}
          animate={{ backgroundColor: btsMode && isHighlighted ? 'rgba(168, 85, 247, 0.2)' : 'transparent' }}
          transition={trans}
          className={`flex items-center gap-2 py-2 px-3 rounded-lg border border-transparent ${hasChildren ? 'cursor-pointer hover:bg-purple-100' : ''} transition-colors`}
          style={{ marginLeft: `${depth * 24}px` }}
        >
          {hasChildren ? (
            node.expanded ? <ChevronDown size={16} className="text-purple-500" /> : <ChevronRight size={16} className="text-purple-500"/>
          ) : (
             <div className="w-4" />
          )}
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-slate-800">
              <span className="text-purple-600">&lt;</span>{node.tag}<span className="text-purple-600">&gt;</span>
            </span>
          </div>
        </motion.div>
        
        <AnimatePresence>
          {hasChildren && node.expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1, borderLeftColor: btsMode && isHighlighted ? 'rgb(168, 85, 247)' : 'rgba(233, 213, 255, 1)' }}
              exit={{ height: 0, opacity: 0 }}
              transition={trans}
              className="overflow-hidden border-l-[2px] ml-[11px]"
            >
              {node.children.map(child => (
                <TreeNode key={child.id} node={child} depth={0} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-[#f8fafc] p-6 gap-6">
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Title and Concept */}
        <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-purple-900 mb-2 flex items-center gap-3">
               <GitMerge className="text-purple-500" />
               Tree Simulation (DOM)
            </h1>
            <div className="bg-purple-50 border border-purple-200 text-purple-800 px-4 py-3 rounded-lg flex items-center gap-3 font-medium shadow-sm">
              <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Concept</span>
              Trees map hierarchical data. The browser parses HTML into the Document Object Model (DOM) tree. Parent nodes hold references to child nodes.
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 shrink-0">
             <span className="text-sm font-bold text-slate-700">Behind-the-Scenes Animation</span>
             <button onClick={() => setBtsMode(!btsMode)} className={`w-12 h-6 rounded-full p-1 transition-colors ${btsMode ? 'bg-purple-500' : 'bg-slate-300'}`}>
               <motion.div animate={{ x: btsMode ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-md" />
             </button>
          </div>
        </div>

        {/* Tree Visualization Area */}
        <div className={`flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 flex flex-col justify-start transition-shadow ${btsMode && activeCodeLine ? 'ring-4 ring-purple-200' : ''}`}>
           <h3 className="text-sm uppercase tracking-wider font-bold text-slate-400 mb-4 flex items-center gap-2">
             <Code2 size={16} /> Interactive DOM Tree (Click nodes to expand/collapse)
           </h3>
           <div className="flex-1 overflow-y-auto">
             <TreeNode node={tree} />
           </div>
        </div>

        {/* Global Explanation System */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm h-48 flex flex-col overflow-hidden shrink-0">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 font-semibold text-slate-700 flex justify-between items-center">
            <span className="flex items-center gap-2"><Clock size={16} /> Operation Log Timeline</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  key={log.id} 
                  className={`flex items-start gap-3 text-sm border-l-2 pl-3 ${i === 0 ? 'opacity-100 font-medium' : 'opacity-60'} border-purple-500`}
                >
                  <span className="text-slate-400 font-mono text-xs w-16 pt-0.5">{log.time}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700 shrink-0`}>
                    DOM
                  </span>
                  <span className="text-slate-700">{log.message}</span>
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-slate-400 italic text-sm py-2">Click tree nodes to see traversal logs.</div>}
            </AnimatePresence>
          </div>
        </div>

        {/* How It Works Behind the Scenes Card */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 shrink-0">
          <h3 className="font-extrabold text-slate-800 mb-3 text-lg">How It Works Behind the Scenes</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            When a user opens a webpage, the browser reads HTML and builds a DOM tree where each element becomes a node. When the user interacts (clicks, inputs), the browser traverses this tree to find the correct element and updates only that part of the page.
          </p>
          <div className="flex flex-col items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 p-6 rounded-xl border border-slate-100 font-mono text-center">
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">User opens webpage</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">HTML Loaded</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-purple-100 border-2 border-purple-300 px-4 py-2 rounded-lg shadow-sm text-purple-800">DOM Tree Created</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">User interaction</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-purple-100 border-2 border-purple-300 px-4 py-2 rounded-lg shadow-sm text-purple-800">Traverse DOM Tree</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-blue-100 border-2 border-blue-300 px-4 py-2 rounded-lg shadow-sm text-blue-800">Update Node</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">Re-render UI</div>
          </div>
        </div>

      </div>

      {/* Right Sidebar Controls & Code */}
      <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0 h-full">
        {/* Simple Code Representation */}
        <div className="flex-1 bg-[#1e293b] rounded-2xl border border-slate-700 shadow-sm overflow-hidden flex flex-col">
           <div className="bg-[#0f172a] px-4 py-3 text-xs font-mono text-slate-400 uppercase tracking-widest border-b border-slate-700 flex gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
             <span className="ml-2">Simple Tree Traversal</span>
           </div>
           
           <div className="p-4 font-mono text-xs leading-relaxed overflow-y-auto w-full text-slate-300">
             
             <motion.div animate={{ backgroundColor: activeCodeLine === 'expand' && btsMode ? 'rgba(168, 85, 247, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">expandNode(node):</div>
               <div className="ml-4 text-slate-400">node.expanded = true;</div>
               <div className="ml-4"><span className="text-purple-400">for</span> (<span className="text-blue-300">let</span> child <span className="text-purple-400">of</span> node.children) {"{"}</div>
               <div className="ml-8 text-emerald-400 italic">render(child)</div>
               <div className="ml-4">{"}"}</div>
             </motion.div>
             <br />
             <motion.div animate={{ backgroundColor: activeCodeLine === 'collapse' && btsMode ? 'rgba(100, 116, 139, 0.3)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">collapseNode(node):</div>
               <div className="ml-4">node.expanded = false;</div>
               <div className="ml-4 text-emerald-400 italic">hide(node.children)</div>
             </motion.div>
             
           </div>
        </div>
      </div>
    </div>
  );
}
