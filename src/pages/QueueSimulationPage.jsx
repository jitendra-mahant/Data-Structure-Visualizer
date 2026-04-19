import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Plus, Check, Clock, ServerCrash } from 'lucide-react';

export default function QueueSimulationPage() {
  const [queue, setQueue] = useState([]);
  const [logs, setLogs] = useState([]);
  const [reqInput, setReqInput] = useState('');
  const [nextId, setNextId] = useState(1);
  
  const [activeCodeLine, setActiveCodeLine] = useState(null);
  const [btsMode, setBtsMode] = useState(false);
  
  const trans = btsMode ? { type: "tween", duration: 1.2, ease: "easeInOut" } : { type: "spring", stiffness: 250, damping: 25 };

  const addLog = (msg, type = 'info') => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [{ id: Math.random(), time, message: msg, type }, ...prev].slice(0, 20));
  };

  const handleEnqueue = () => {
    const name = reqInput.trim() || `NetworkReq_${nextId}`;
    const newItem = { id: nextId, name };
    // Simplification Check: 
    // enqueue: this.items.push(item)
    setQueue(prev => [...prev, newItem]);
    setNextId(nextId + 1);
    setReqInput('');
    
    addLog(`Enqueued request "${newItem.name}" -> added to REAR`, 'ENQUEUE');
    setActiveCodeLine('enqueue');
    setTimeout(() => setActiveCodeLine(null), btsMode ? 2000 : 1000);
  };

  const handleDequeue = () => {
    if (queue.length === 0) return;
    const item = queue[0];
    // Simplification Check:
    // dequeue: this.items.shift()
    setQueue(prev => prev.slice(1));
    addLog(`Dequeued request "${item.name}" -> removed from FRONT`, 'DEQUEUE');
    setActiveCodeLine('dequeue');
    setTimeout(() => setActiveCodeLine(null), btsMode ? 2000 : 1000);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-[#f8fafc] p-6 gap-6">
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Title and Concept */}
        <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-emerald-900 mb-2 flex items-center gap-3">
              <Network className="text-emerald-500" />
              Queue Simulation
            </h1>
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-3 font-medium shadow-sm">
              <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Concept</span>
              Queue Rule: First In → First Out (FIFO). First request added is the first processed. Elements enter from the right and exit from the left.
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 shrink-0">
             <span className="text-sm font-bold text-slate-700">Behind-the-Scenes Animation</span>
             <button onClick={() => setBtsMode(!btsMode)} className={`w-12 h-6 rounded-full p-1 transition-colors ${btsMode ? 'bg-emerald-500' : 'bg-slate-300'}`}>
               <motion.div animate={{ x: btsMode ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-md" />
             </button>
          </div>
        </div>

        {/* Visualization Area */}
        <div className={`flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-center items-center py-10 px-8 relative transition-shadow ${btsMode && activeCodeLine ? 'ring-4 ring-emerald-200' : ''}`}>
           
           {/* Queue Container */}
           <div className="w-full max-w-4xl min-h-[160px] bg-slate-50 border-4 border-dashed border-emerald-100 rounded-2xl flex items-center px-4 overflow-x-hidden relative mt-8">
              <span className={`absolute left-4 -top-8 text-sm font-bold uppercase transition-colors ${btsMode && activeCodeLine === 'dequeue' ? 'text-emerald-600 scale-110 drop-shadow-md' : 'text-slate-500'}`}>
                 Front (Exit / Dequeue)
              </span>
              <span className={`absolute right-4 -top-8 text-sm font-bold uppercase transition-colors ${btsMode && activeCodeLine === 'enqueue' ? 'text-emerald-600 scale-110 drop-shadow-md' : 'text-slate-500'}`}>
                 Rear (Entry / Enqueue)
              </span>
              
              <div className="flex flex-row-reverse w-full items-center justify-start gap-4">
                 <AnimatePresence mode="popLayout">
                   {queue.map((item, idx) => {
                     let highlightStyle = '';
                     if (btsMode) {
                        if (idx === 0 && activeCodeLine === 'dequeue') highlightStyle = 'ring-4 ring-slate-400 bg-slate-400 saturate-0'; // about to exit
                        if (idx === queue.length - 1 && activeCodeLine === 'enqueue') highlightStyle = 'ring-4 ring-white shadow-[0_0_15px_rgba(16,185,129,0.8)]'; // just entered
                     }

                     return (
                       <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: 150, scale: btsMode ? 0.6 : 0.8 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -150, scale: btsMode ? 0.6 : 0.8 }}
                          transition={trans}
                          className={`bg-emerald-500 text-white w-40 h-24 shrink-0 rounded-xl shadow-lg border-2 border-emerald-600 flex flex-col justify-center items-center relative overflow-hidden transition-all duration-300 ${highlightStyle}`}
                       >
                          <div className="absolute top-0 left-0 bg-emerald-600 text-[10px] uppercase font-bold py-1 px-2 rounded-br-lg">
                             ID: {item.id}
                          </div>
                          {btsMode && idx === 0 && (
                            <div className="absolute bottom-0 w-full bg-emerald-700 text-[10px] uppercase font-bold py-0.5 text-center shadow-inner">
                              [FRONT]
                            </div>
                          )}
                          {btsMode && idx === queue.length - 1 && queue.length > 1 && (
                            <div className="absolute bottom-0 w-full bg-emerald-400 text-emerald-900 text-[10px] uppercase font-bold py-0.5 text-center shadow-inner">
                              [REAR]
                            </div>
                          )}
                          <div className="font-semibold text-lg max-w-full px-4 truncate mt-2 text-center">
                             {item.name}
                          </div>
                       </motion.div>
                     );
                   })}
                 </AnimatePresence>
                 {queue.length === 0 && (
                   <div className="w-full text-center text-slate-400 font-medium italic flex items-center justify-center gap-2">
                     <ServerCrash size={20} /> Queue is entirely empty
                   </div>
                 )}
              </div>
           </div>
           
           <div className="mt-8 flex gap-8 text-slate-400 font-semibold uppercase tracking-wider text-sm">
              <div className="flex items-center gap-2">⬅ <span className="text-slate-600 mt-1">dequeue()</span></div>
              <div className="h-6 w-px bg-slate-200"></div>
              <div className="flex items-center gap-2"><span className="text-slate-600 mt-1">enqueue()</span> ⬅</div>
           </div>

        </div>

        {/* Global Explanation System (Bottom) */}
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
                  className={`flex items-start gap-3 text-sm border-l-2 pl-3 ${i === 0 ? 'opacity-100 font-medium' : 'opacity-60'} ${log.type === 'ENQUEUE' ? 'border-emerald-500' : 'border-blue-500'}`}
                >
                  <span className="text-slate-400 font-mono text-xs w-16 pt-0.5 shrink-0">{log.time}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${log.type==='ENQUEUE' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-700">{log.message}</span>
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-slate-400 italic text-sm py-2">Perform an action to see explanations here.</div>}
            </AnimatePresence>
          </div>
        </div>

        {/* How It Works Behind the Scenes Card */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 shrink-0">
          <h3 className="font-extrabold text-slate-800 mb-3 text-lg">How It Works Behind the Scenes</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            When a user clicks a button like 'Load Data' or opens a page, the browser sends an API request to the server. Each request is added to a queue from the rear. The server processes requests one by one from the front, following First-In-First-Out (FIFO). Once processed, the response is sent back to the user.
          </p>
          <div className="flex flex-col items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 p-6 rounded-xl border border-slate-100 font-mono text-center">
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">User clicks button / loads page</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">API Request Created</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-emerald-100 border-2 border-emerald-300 px-4 py-2 rounded-lg shadow-sm text-emerald-800">Added to Queue (Rear)</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-slate-200 border-2 border-slate-400 px-4 py-2 rounded-lg shadow-sm text-slate-600">Waiting in Queue</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-blue-100 border-2 border-blue-300 px-4 py-2 rounded-lg shadow-sm text-blue-800">Processed from Front</div>
             <div className="text-slate-400">↓</div>
             <div className="bg-white border-2 border-slate-300 px-4 py-2 rounded-lg shadow-sm">Response Returned to User</div>
          </div>
        </div>

      </div>

      {/* Right Sidebar Controls */}
      <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0 h-full">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
           <h3 className="font-bold text-slate-800 mb-4 uppercase tracking-wider text-sm">
              Simulator Controls
           </h3>
           
           <div className="flex flex-col gap-4 mb-4 pb-4 border-b border-slate-100">
             <div className="text-xs uppercase tracking-wider font-bold text-emerald-600 mb-1">Add to Queue (Rear)</div>
             <input 
               type="text" 
               value={reqInput}
               onChange={e => setReqInput(e.target.value)}
               onKeyDown={e => e.key === 'Enter' && handleEnqueue()}
               placeholder="Request Name (Optional)"
               className="w-full bg-slate-50 border border-emerald-200 rounded-lg px-4 py-3 placeholder:text-slate-400 text-slate-800 focus:outline-none focus:-ring-2 focus:ring-emerald-500 transition"
             />
             <button 
               onClick={handleEnqueue}
               className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-200 text-white py-3 rounded-lg font-bold transition"
             >
               <Plus size={18} /> Enqueue 
             </button>
           </div>
           
           <div className="flex flex-col gap-2">
             <div className="text-xs uppercase tracking-wider font-bold text-blue-600 mb-1">Process Queue (Front)</div>
             <button 
               onClick={handleDequeue}
               disabled={queue.length === 0}
               className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 focus:ring-4 focus:ring-slate-200 text-white disabled:opacity-40 disabled:cursor-not-allowed py-3 rounded-lg font-bold transition"
             >
               <Check size={18} /> Dequeue Next
             </button>
           </div>
        </div>
        
        {/* Simple Code Representation */}
        <div className="flex-1 bg-[#1e293b] rounded-2xl border border-slate-700 shadow-sm overflow-hidden flex flex-col">
           <div className="bg-[#0f172a] px-4 py-3 text-xs font-mono text-slate-400 uppercase tracking-widest border-b border-slate-700 flex gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
             <span className="ml-2">Simple Queue Logic</span>
           </div>
           <div className="p-4 font-mono text-sm leading-relaxed overflow-y-auto w-full text-slate-300">
             
             <motion.div animate={{ backgroundColor: activeCodeLine === 'enqueue' && btsMode ? 'rgba(52, 211, 153, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">enqueue(item):</div>
               <div className="ml-4 text-emerald-400 italic">queue.push(item)</div>
             </motion.div>
             <br />
             <motion.div animate={{ backgroundColor: activeCodeLine === 'dequeue' && btsMode ? 'rgba(96, 165, 250, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">dequeue():</div>
               <div className="ml-4 text-orange-300 italic">return queue.shift()</div>
             </motion.div>
             
           </div>
        </div>

      </div>
    </div>
  );
}
