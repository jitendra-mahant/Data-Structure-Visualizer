import { Settings, Play, Pause, FastForward, RotateCcw } from 'lucide-react';

export function ControlPanel({
  onVisit, onBack, onForward,
  onEnqueue, onAddCache,
  isAutoRunning, toggleAutoMode, autoSpeed, setAutoSpeed,
  onReset
}) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center text-slate-800">
          <Settings className="mr-2 text-slate-500" size={20} /> Controls
        </h2>
        <div className="flex items-center gap-2">
           <button onClick={onReset} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Reset All">
             <RotateCcw size={18} />
           </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg">
          <h4 className="text-[10px] font-bold text-blue-800 uppercase tracking-wider mb-2">Browser Navigation (Stack)</h4>
          <div className="flex flex-wrap gap-2">
             <button onClick={() => onVisit(`Page ${Math.floor(Math.random()*100)}`)} className="px-3 py-1.5 bg-blue-600 text-white rounded shadow-sm text-xs font-medium hover:bg-blue-700 transition">Visit Random</button>
             <button onClick={onBack} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded shadow-sm text-xs font-medium hover:bg-blue-200 transition">Back</button>
             <button onClick={onForward} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded shadow-sm text-xs font-medium hover:bg-blue-200 transition">Forward</button>
          </div>
        </div>

        <div className="p-3 bg-green-50/70 border border-green-100 rounded-lg">
          <h4 className="text-[10px] font-bold text-green-800 uppercase tracking-wider mb-2">Network Request (Queue)</h4>
          <button onClick={() => onEnqueue({ id: Math.floor(Math.random()*1000), name: `api/data-${Math.floor(Math.random()*10)}` })} className="px-3 py-1.5 bg-green-600 text-white rounded shadow-sm text-xs font-medium hover:bg-green-700 transition">Add Request</button>
        </div>

        <div className="p-3 bg-orange-50/70 border border-orange-100 rounded-lg">
          <h4 className="text-[10px] font-bold text-orange-800 uppercase tracking-wider mb-2">Resource Cached (HashMap)</h4>
          <button onClick={() => onAddCache(`img-${Math.floor(Math.random()*100)}.png`, `[BlobData]`)} className="px-3 py-1.5 bg-orange-600 text-white rounded shadow-sm text-xs font-medium hover:bg-orange-700 transition">Cache Asset</button>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-3">
           <button onClick={toggleAutoMode} className={`flex justify-center items-center px-4 py-2 rounded shadow-sm text-sm font-bold transition flex-1 md:flex-none ${isAutoRunning ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-emerald-500 text-white hover:bg-emerald-600'}`}>
             {isAutoRunning ? <><Pause size={16} className="mr-1"/> Stop Auto</> : <><Play size={16} className="mr-1"/> Auto Mode</>}
           </button>
           <div className="flex items-center text-sm font-medium text-slate-600 bg-white px-3 py-1.5 rounded border border-slate-200">
             <FastForward size={14} className="mr-2 text-slate-400" /> Speed
             <select className="ml-2 bg-transparent focus:outline-none text-slate-800 font-bold" value={autoSpeed} onChange={(e) => setAutoSpeed(Number(e.target.value))}>
                <option value={1500}>Slow</option>
                <option value={800}>Medium</option>
                <option value={300}>Fast</option>
             </select>
           </div>
        </div>
      </div>
    </div>
  );
}
