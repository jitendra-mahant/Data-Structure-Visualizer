import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Plus, Search, Trash2, Clock, CheckCircle } from 'lucide-react';

export default function HashMapSimulationPage() {
  const [cache, setCache] = useState({});
  const [logs, setLogs] = useState([]);
  
  const [keyInput, setKeyInput] = useState('');
  const [valInput, setValInput] = useState('');
  
  const [activeKey, setActiveKey] = useState(null);
  const [isHashing, setIsHashing] = useState(false);
  const [hashMessage, setHashMessage] = useState('');
  const [btsMode, setBtsMode] = useState(false);
  
  const trans = btsMode ? { type: "tween", duration: 1.0, ease: "easeInOut" } : { type: "spring", stiffness: 300, damping: 25 };

  const addLog = (msg, type = 'INFO') => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [{ id: Math.random(), time, message: msg, type }, ...prev].slice(0, 20));
  };

  function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash % 1000); // Simple bucket mimic
  }

  const runWithBTS = (key, actionMessage, callback) => {
    if (btsMode) {
      setIsHashing(true);
      setHashMessage(`Hashing key: "${key}" -> Index: ${simpleHash(key)}`);
      setTimeout(() => {
         setIsHashing(false);
         callback();
      }, 1500);
    } else {
      callback();
    }
  };

  const handleSet = () => {
    const k = keyInput.trim();
    if (!k) return;
    const v = valInput.trim() || '[Empty Data]';
    
    runWithBTS(k, 'SET', () => {
      setCache(prev => ({ ...prev, [k]: v }));
      addLog(`Stored key ${k} in cache (O(1))`, 'SET');
      setActiveKey(k);
      setTimeout(() => setActiveKey(null), btsMode ? 2000 : 1000);
    });
  };

  const handleGet = () => {
    const k = keyInput.trim();
    if (!k) return;
    
    runWithBTS(k, 'GET', () => {
      if (cache[k] !== undefined) {
         addLog(`Cache hit -> retrieved instantly`, 'GET');
         setActiveKey(k);
         setTimeout(() => setActiveKey(null), btsMode ? 2000 : 1000);
      } else {
         addLog(`Cache miss -> fetched from server`, 'MISS');
      }
    });
  };

  const handleDelete = (k) => {
    runWithBTS(k, 'DELETE', () => {
      setCache(prev => {
         const newCache = { ...prev };
         delete newCache[k];
         return newCache;
      });
      addLog(`Deleted item ${k} from cache`, 'DELETE');
    });
  };

  const handleDeleteFromInput = () => {
    const k = keyInput.trim();
    if (!k) return;
    handleDelete(k);
  };
  
  const handleClear = () => {
     setCache({});
     addLog(`Cleared entirely Cache (all items wiped)`, 'CLEAR');
  };

  const entries = Object.entries(cache);

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-[#f8fafc] p-6 gap-6">
      <div className="flex-1 flex flex-col min-w-0">
        
        <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-orange-900 mb-2 flex items-center gap-3">
               <Database className="text-orange-500" />
               HashMap Simulation (Cache)
            </h1>
            <div className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-3 rounded-lg flex items-center gap-3 font-medium shadow-sm">
              <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Concept</span>
              Keys map cleanly to memory buckets. Provides roughly O(1) data retrieval speed.
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 shrink-0">
             <span className="text-sm font-bold text-slate-700">Behind-the-Scenes Animation</span>
             <button onClick={() => setBtsMode(!btsMode)} className={`w-12 h-6 rounded-full p-1 transition-colors ${btsMode ? 'bg-orange-500' : 'bg-slate-300'}`}>
               <motion.div animate={{ x: btsMode ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-md" />
             </button>
          </div>
        </div>

        {/* Grid Visualization */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 relative flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
            <h3 className="text-sm uppercase tracking-wider font-bold text-slate-400">
               Memory Table / Bucket Array
            </h3>
            {isHashing && (
              <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} className="text-orange-600 font-mono text-sm font-bold bg-orange-100 px-3 py-1 rounded flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border-2 border-orange-500 border-t-transparent animate-spin"></div>
                {hashMessage}
              </motion.div>
            )}
            <button onClick={handleClear} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded font-semibold transition">
               Clear All
            </button>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-max overflow-y-auto flex-1">
             <AnimatePresence>
               {entries.map(([k, v]) => (
                 <motion.div
                   key={k}
                   layout
                   initial={{ opacity: 0, scale: 0.5, y: 30 }}
                   animate={{ 
                     opacity: 1, 
                     scale: 1,
                     y: 0,
                     boxShadow: activeKey === k && btsMode ? '0 0 0 8px rgba(249, 115, 22, 0.3)' : activeKey === k ? '0 0 0 4px rgba(249, 115, 22, 0.4)' : '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                   }}
                   exit={{ opacity: 0, scale: 0.5, opacity: 0 }}
                   transition={trans}
                   className={`border-2 rounded-xl p-3 flex flex-col gap-2 relative group overflow-hidden ${activeKey === k ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-slate-50'}`}
                 >
                   <div className="flex justify-between items-start">
                      <div className="bg-orange-200 text-orange-900 font-mono text-xs font-bold px-2 py-1 rounded truncate max-w-[80%] border border-orange-300 shadow-sm">
                        {btsMode && <span>{simpleHash(k)} | </span>}KEY: {k}
                      </div>
                      <button onClick={() => handleDelete(k)} disabled={isHashing} className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500 mb-1">
                         <Trash2 size={14} />
                      </button>
                   </div>
                   <div className="font-semibold text-slate-700 text-sm truncate bg-white p-2 rounded border border-slate-100 shadow-inner flex items-center justify-between">
                      {v}
                      {activeKey === k && <CheckCircle size={14} className="text-green-500" />}
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>
          </div>
          
          {entries.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-slate-400 italic">
               Cache is empty. Store some data.
            </div>
          )}
        </div>

        {/* Explanations */}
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
                  className={`flex items-start gap-3 text-sm border-l-2 pl-3 ${i === 0 ? 'opacity-100 font-medium' : 'opacity-60'} ${log.type === 'SET' ? 'border-orange-500' : log.type === 'GET' ? 'border-green-500' : log.type === 'MISS' ? 'border-red-500' : log.type === 'CLEAR'? 'border-purple-500' : log.type === 'DELETE' ? 'border-red-500' : 'border-slate-400'}`}
                >
                  <span className="text-slate-400 font-mono text-xs w-16 pt-0.5 shrink-0">{log.time}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${log.type==='SET' ? 'bg-orange-100 text-orange-700' : log.type==='GET' ? 'bg-green-100 text-green-700' : log.type==='MISS'?'bg-red-100 text-red-700': log.type === 'CLEAR'? 'bg-purple-100 text-purple-700' : log.type === 'DELETE' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-700">{log.message}</span>
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-slate-400 italic text-sm py-2">Perform an action to see logs.</div>}
            </AnimatePresence>
          </div>
        </div>
        
        {/* How It Works Behind the Scenes Card */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 shrink-0">
          <h3 className="font-extrabold text-slate-800 mb-3 text-lg">How It Works Behind the Scenes</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            When a user opens or reloads a webpage, the browser first checks if required data (images, scripts, API responses) is already stored in cache. A hash function converts the resource key into an index. If the data is found (cache hit), it loads instantly. If not (cache miss), it is fetched from the server and stored in cache.
          </p>
          <div className="flex flex-col items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 p-6 rounded-xl border border-slate-100 font-mono text-center overflow-x-auto">
            <div className="bg-white border-2 border-slate-300 px-3 py-2 rounded-lg shadow-sm">User opens page / reloads</div>
            <div className="text-slate-400">↓</div>
            <div className="bg-white border-2 border-slate-300 px-3 py-2 rounded-lg shadow-sm">Browser requests resource</div>
            <div className="text-slate-400">↓</div>
            <div className="bg-white border-2 border-slate-300 px-3 py-2 rounded-lg shadow-sm">Hash Function → index</div>
            <div className="text-slate-400">↓</div>
            <div className="bg-orange-100 border-2 border-orange-300 px-4 py-2 rounded-lg shadow-sm text-orange-800">Check Cache Bucket</div>
            
            <div className="w-full max-w-[300px] flex justify-between relative mt-2">
               <div className="absolute left-1/2 top-0 w-1/2 h-4 border-t-2 border-slate-300 -translate-x-1/2"></div>
               <div className="w-[45%] flex flex-col items-center -mt-2">
                 <div className="text-slate-400 mb-1">↓</div>
                 <div className="bg-green-100 border-2 border-green-300 px-6 py-2 rounded-lg shadow-sm text-green-800 w-full">Hit</div>
                 <div className="text-slate-400 my-1">↓</div>
                 <div className="bg-white border-2 border-green-300 px-3 py-2 rounded-lg shadow-sm w-full">Load Fast</div>
               </div>
               
               <div className="w-[45%] flex flex-col items-center -mt-2">
                 <div className="text-slate-400 mb-1">↓</div>
                 <div className="bg-red-100 border-2 border-red-300 px-6 py-2 rounded-lg shadow-sm text-red-800 w-full">Miss</div>
                 <div className="text-slate-400 my-1">↓</div>
                 <div className="bg-white border-2 border-red-300 px-3 py-2 rounded-lg shadow-sm w-full">Fetch from Server</div>
                 <div className="text-slate-400 my-1">↓</div>
                 <div className="bg-white border-2 border-orange-300 px-3 py-2 rounded-lg shadow-sm w-full">Store in Cache</div>
               </div>
            </div>
          </div>
        </div>

      </div>

      <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0 h-full">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
           <h3 className="font-bold text-slate-800 mb-4 uppercase tracking-wider text-sm">Cache Operations</h3>
           
           <div className="flex flex-col gap-3 mb-4">
             <input disabled={isHashing} type="text" value={keyInput} onChange={e=>setKeyInput(e.target.value)} placeholder="Key (e.g., user_data)" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"/>
             <input disabled={isHashing} type="text" value={valInput} onChange={e=>setValInput(e.target.value)} placeholder="Value (e.g., { name: 'John' })" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"/>
           </div>
           
           <div className="grid grid-cols-2 gap-2 mb-2">
             <button disabled={isHashing} onClick={handleSet} className="w-full flex items-center justify-center gap-1.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white py-2.5 rounded-lg font-bold text-sm transition">
               <Plus size={16} /> SET
             </button>
             <button disabled={isHashing} onClick={handleGet} className="w-full flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white py-2.5 rounded-lg font-bold text-sm transition">
               <Search size={16} /> GET
             </button>
             <button disabled={isHashing} onClick={handleDeleteFromInput} className="w-full flex items-center justify-center gap-1.5 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white py-2.5 rounded-lg font-bold text-sm transition">
               <Trash2 size={16} /> DELETE
             </button>
             <button disabled={isHashing} onClick={handleClear} className="w-full flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-900 disabled:opacity-50 text-white py-2.5 rounded-lg font-bold text-sm transition">
               <Database size={16} /> CLEAR
             </button>
           </div>
        </div>
        
        {/* Simple Code Representation */}
        <div className="flex-1 bg-[#1e293b] rounded-2xl border border-slate-700 shadow-sm overflow-hidden flex flex-col">
           <div className="bg-[#0f172a] px-4 py-3 text-xs font-mono text-slate-400 uppercase tracking-widest border-b border-slate-700 flex gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
             <span className="ml-2">Simple Cache Logic</span>
           </div>
           <div className="p-4 font-mono text-xs leading-relaxed overflow-y-auto w-full text-slate-300">
             <motion.div animate={{ backgroundColor: activeKey && btsMode ? 'rgba(249, 115, 22, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">set(key, value):</div>
               <div className="ml-4 text-emerald-400 italic">O(1) Map insertion</div>
               <div className="ml-4">cache[key] = value</div>
             </motion.div>
             <br />
             <motion.div animate={{ backgroundColor: activeKey && btsMode ? 'rgba(74, 222, 128, 0.2)' : 'transparent', borderRadius: '4px' }} className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">get(key):</div>
               <div className="ml-4 text-emerald-400 italic">O(1) Lookup</div>
               <div className="ml-4 text-orange-300">return cache[key]</div>
             </motion.div>
             <br />
             <div className="p-1 -mx-1">
               <div className="text-blue-400 font-bold">delete(key):</div>
               <div className="ml-4 text-emerald-400 italic">O(1) Deletion</div>
               <div className="ml-4">delete cache[key]</div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
