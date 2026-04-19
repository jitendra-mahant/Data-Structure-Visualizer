import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CornerDownRight, Play, Server, Clock, PlayCircle, PauseCircle } from 'lucide-react';

export default function StackSimulationPage() {
  const [backStack, setBackStack] = useState([]);
  const [forwardStack, setForwardStack] = useState([]);
  const [currentPage, setCurrentPage] = useState('Home');
  
  const [logs, setLogs] = useState([]);
  const [visitInput, setVisitInput] = useState('');
  const [activeCodeLine, setActiveCodeLine] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [btsMode, setBtsMode] = useState(false);
  
  const trans = btsMode ? { type: "tween", duration: 1.2, ease: "easeInOut" } : { type: "spring", stiffness: 300, damping: 25 };

  const addLog = (msg, type = 'info', affected = 'none') => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [{ id: Math.random(), time, message: msg, type, affected }, ...prev].slice(0, 20));
  };

  const handleVisit = (page) => {
    const newPage = typeof page === 'string' ? page.trim() : visitInput.trim();
    if (!newPage) return;
    
    // Simplification Logic Check:
    // push currentPage -> backStack
    // set currentPage = page
    // clear forwardStack
    setBackStack(prev => [...prev, currentPage]);
    setCurrentPage(newPage);
    setForwardStack([]);
    
    addLog(`Visited ${newPage} -> PUSH into Back Stack`, 'PUSH', 'Back Stack');
    setVisitInput('');
    setActiveCodeLine('push');
    setTimeout(() => setActiveCodeLine(null), btsMode ? 2500 : 1000);
  };

  const handleBack = () => {
    // Simplification Logic Check:
    // if backStack not empty:
    //   push currentPage -> forwardStack
    //   currentPage = backStack.pop()
    if (backStack.length > 0) {
      const prevPage = backStack[backStack.length - 1];
      setForwardStack(prev => [...prev, currentPage]);
      setCurrentPage(prevPage);
      setBackStack(prev => prev.slice(0, -1));
      
      addLog(`Back clicked -> POP from Back Stack`, 'POP', 'Back Stack');
      setActiveCodeLine('pop');
      setTimeout(() => setActiveCodeLine(null), btsMode ? 2500 : 1000);
    }
  };

  const handleForward = () => {
    // Simplification Logic Check:
    if (forwardStack.length > 0) {
      const nextPage = forwardStack[forwardStack.length - 1];
      setBackStack(prev => [...prev, currentPage]);
      setCurrentPage(nextPage);
      setForwardStack(prev => prev.slice(0, -1));
      
      addLog(`Forward clicked -> POP from Forward Stack`, 'POP', 'Forward Stack');
      setActiveCodeLine('pop');
      setTimeout(() => setActiveCodeLine(null), btsMode ? 2500 : 1000);
    }
  };

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        const r = Math.random();
        if (r < 0.5) {
          handleVisit(`Page ${Math.floor(Math.random() * 100)}`);
        } else if (r < 0.8) {
          handleBack();
        } else {
          handleForward();
        }
      }, btsMode ? 2500 : 1500);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, backStack, forwardStack, currentPage, btsMode, handleVisit, handleBack, handleForward]);

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-[#f8fafc] p-6 gap-6">
      <div className="flex-1 flex flex-col min-w-0">
        {/* Title and Rule and Toggle */}
        <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-blue-900 mb-2 flex items-center gap-3">
              <Server className="text-blue-500" />
              Stack Simulation
            </h1>
            <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg flex items-center gap-3 font-medium shadow-sm">
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Concept</span>
              Stack Rule: Last In → First Out (LIFO). The last page visited is the first returned to on Back.
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 shrink-0">
             <span className="text-sm font-bold text-slate-700">Behind-the-Scenes Animation</span>
             <button onClick={() => setBtsMode(!btsMode)} className={`w-12 h-6 rounded-full p-1 transition-colors ${btsMode ? 'bg-blue-500' : 'bg-slate-300'}`}>
               <motion.div animate={{ x: btsMode ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-md" />
             </button>
          </div>
        </div>

        {/* 3-Column Visualization Area */}
        <div className={`flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden flex flex-col justify-end transition-shadow ${btsMode && activeCodeLine ? 'ring-4 ring-blue-200' : ''}`}>
          <div className="flex justify-between items-center h-full gap-4">
            
            {/* Back Stack */}
            <div className={`flex-1 flex flex-col-reverse items-center justify-start gap-2 h-full pb-4 border-b-4 ${activeCodeLine && btsMode ? 'border-blue-500 bg-blue-50/50' : 'border-blue-200'} relative transition-colors duration-500 rounded-t-xl`}>
              <span className="absolute -bottom-8 text-sm font-semibold text-slate-500 uppercase tracking-widest text-center w-full">Back Stack</span>
              <AnimatePresence mode="popLayout">
                {backStack.map((page, idx) => (
                  <motion.div
                    key={`back-${page}-${idx}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: -40, x: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8, x: 80, y: -40 }}
                    transition={trans}
                    className="w-full max-w-[180px] bg-blue-500 text-white rounded-xl py-3 px-4 shadow-md text-center font-medium truncate"
                  >
                    {page}
                  </motion.div>
                ))}
              </AnimatePresence>
              {backStack.length === 0 && (
                <div className="w-full text-center text-slate-300 italic py-4">Empty</div>
              )}
            </div>

            {/* Current Page */}
            <div className="flex-1 max-w-[280px] flex flex-col items-center justify-center h-full relative z-20 mx-4">
               <span className="absolute -bottom-8 text-sm font-bold text-blue-600 uppercase tracking-widest text-center w-full">Current Page</span>
               <AnimatePresence mode="popLayout">
                 <motion.div
                   key={currentPage}
                   layout
                   initial={{ scale: 0, opacity: 0, y: 40 }}
                   animate={{ scale: 1.15, opacity: 1, y: 0, boxShadow: activeCodeLine === 'push' && btsMode ? '0 0 0 8px rgba(59,130,246,0.5)' : '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
                   exit={{ scale: 0, opacity: 0 }}
                   transition={trans}
                   className="w-full aspect-video bg-white border-4 border-blue-600 rounded-2xl shadow-2xl flex items-center justify-center flex-col relative overflow-hidden"
                 >
                   <div className="absolute top-0 w-full bg-blue-100 border-b border-blue-200 py-1 flex items-center justify-center text-[10px] font-black tracking-widest text-blue-800">
                     CURRENT PAGE
                   </div>
                   <div className="absolute top-6 w-full bg-slate-100 border-b border-slate-200 py-1.5 px-3 flex gap-1.5">
                     <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                   </div>
                   <div className="text-xl font-bold text-slate-800 text-center px-4 truncate w-full mt-4">
                     {currentPage}
                   </div>
                   <div className="mt-2 flex items-center justify-center gap-1 text-blue-500 text-xs font-semibold uppercase animate-pulse">
                     <Play size={14} /> Active
                   </div>
                 </motion.div>
               </AnimatePresence>
            </div>

            {/* Forward Stack */}
            <div className={`flex-1 flex flex-col-reverse items-center justify-start gap-2 h-full pb-4 border-b-4 ${activeCodeLine && btsMode ? 'border-slate-400 bg-slate-50' : 'border-slate-200'} relative transition-colors duration-500 rounded-t-xl`}>
              <span className="absolute -bottom-8 text-sm font-semibold text-slate-500 uppercase tracking-widest text-center w-full">Forward Stack</span>
              <AnimatePresence mode="popLayout">
                {forwardStack.map((page, idx) => (
                  <motion.div
                    key={`forward-${page}-${idx}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8, x: -80, y: -40 }}
                    animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -40, x: -50 }}
                    transition={trans}
                    className="w-full max-w-[180px] bg-slate-200 text-slate-700 rounded-xl py-3 px-4 shadow-sm text-center font-medium truncate"
                  >
                    {page}
                  </motion.div>
                ))}
              </AnimatePresence>
              {forwardStack.length === 0 && (
                <div className="w-full text-center text-slate-300 italic py-4">Empty</div>
              )}
            </div>

          </div>
        </div>

        {/* Global Explanation System (Bottom) */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-sm h-48 flex flex-col overflow-hidden shrink-0">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 font-semibold text-slate-700 flex justify-between items-center">
            <span className="flex items-center gap-2"><Clock size={16} /> Operation Log Timeline</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  key={log.id} 
                  className={`flex items-start gap-3 text-sm border-l-2 pl-3 ${i === 0 ? 'opacity-100 font-bold' : 'opacity-60'} ${log.type === 'PUSH' ? 'border-green-500' : 'border-purple-500'}`}
                >
                  <span className="text-slate-400 font-mono text-xs w-16 pt-0.5 shrink-0">{log.time}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${log.type==='PUSH' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-700">{log.message}</span>
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-slate-400 italic text-sm py-2">Perform an action to see explanations here.</div>}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right Sidebar Controls & Code */}
      <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0 h-full">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
           <h3 className="font-bold text-slate-800 mb-4 uppercase tracking-wider text-sm flex items-center justify-between">
              Simulator Controls
           </h3>
           <div className="flex space-x-2 mb-4">
              <button 
                onClick={handleBack} 
                disabled={backStack.length === 0}
                className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-lg font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ArrowLeft size={18} /> Back
              </button>
              <button 
                onClick={handleForward} 
                disabled={forwardStack.length === 0}
                className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-lg font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Forward <ArrowRight size={18} />
              </button>
           </div>
           <div className="flex flex-col gap-2 relative">
             <input 
               type="text" 
               value={visitInput}
               onChange={e => setVisitInput(e.target.value)}
               onKeyDown={e => e.key === 'Enter' && handleVisit(visitInput)}
               placeholder="Enter URL to visit..."
               className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 placeholder:text-slate-400 text-slate-800 focus:outline-none focus:-ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
             />
             <button 
               onClick={() => handleVisit(visitInput)}
               className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 text-white py-3 rounded-lg font-bold transition"
             >
               Visit Page <CornerDownRight size={18} />
             </button>
           </div>
           
           <div className="mt-4 pt-4 border-t border-slate-100">
             <button 
               onClick={() => setIsAutoPlaying(!isAutoPlaying)}
               className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${isAutoPlaying ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'bg-slate-800 text-white hover:bg-slate-900'}`}
             >
               {isAutoPlaying ? <PauseCircle size={18} /> : <PlayCircle size={18} />}
               {isAutoPlaying ? 'Stop Auto Simulation' : 'Start Auto Simulation'}
             </button>
           </div>
        </div>

        <div className="flex-1 bg-[#1e293b] rounded-2xl border border-slate-700 shadow-sm overflow-hidden flex flex-col">
           <div className="bg-[#0f172a] px-4 py-3 text-xs font-mono text-slate-400 uppercase tracking-widest border-b border-slate-700 flex gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
             <span className="ml-2">Simple Browser History Logic</span>
           </div>
           <div className="p-4 font-mono text-xs leading-relaxed overflow-y-auto w-full text-slate-300">
             <motion.div animate={{ backgroundColor: activeCodeLine === 'push' && btsMode ? 'rgba(56, 189, 248, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">visit(page):</div>
               <div className="ml-4">backStack.<span className="text-yellow-200">push</span>(currentPage)</div>
               <div className="ml-4">currentPage = page</div>
               <div className="ml-4 text-emerald-400 italic">forwardStack.length = 0</div>
             </motion.div>
             <br />
             <motion.div animate={{ backgroundColor: activeCodeLine === 'pop' && btsMode ? 'rgba(167, 139, 250, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">goBack():</div>
               <div className="ml-4"><span className="text-purple-400">if</span> (backStack.length &gt; 0) {"{"}</div>
               <div className="ml-8">forwardStack.<span className="text-yellow-200">push</span>(currentPage)</div>
               <div className="ml-8 text-orange-300">currentPage = backStack.<span className="text-yellow-200">pop</span>()</div>
               <div className="ml-4">{"}"}</div>
             </motion.div>
             <br />
             <motion.div animate={{ backgroundColor: activeCodeLine === 'pop' && btsMode ? 'rgba(167, 139, 250, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">goForward():</div>
               <div className="ml-4"><span className="text-purple-400">if</span> (forwardStack.length &gt; 0) {"{"}</div>
               <div className="ml-8">backStack.<span className="text-yellow-200">push</span>(currentPage)</div>
               <div className="ml-8 text-orange-300">currentPage = forwardStack.<span className="text-yellow-200">pop</span>()</div>
               <div className="ml-4">{"}"}</div>
             </motion.div>
           </div>
        </div>
      </div>
    </div>
  );
}
