import { Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ExplanationPanel({ logs }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex-1 flex flex-col max-h-[400px]">
      <h3 className="text-lg font-bold flex items-center text-slate-800 mb-3 shrink-0 pb-2 border-b border-slate-100">
        <Info className="mr-2 text-blue-500" size={20} /> Event Log
      </h3>
      <div className="flex-1 overflow-y-auto pr-2 space-y-2 flex flex-col-reverse">
        <AnimatePresence>
          {logs.map((log, i) => (
            <motion.div 
              key={log.id} 
              initial={{opacity: 0, x: -10}}
              animate={{opacity: 1, x: 0}}
              className="text-xs p-2.5 rounded bg-slate-50 border-l-4 border-slate-300 text-slate-700 shadow-sm"
              style={{ borderLeftColor: log.color || '#cbd5e1' }}
            >
              <span className="font-semibold text-slate-500 mr-2">{log.time}</span>
              {log.message}
            </motion.div>
          ))}
          {logs.length === 0 && (
            <div className="text-slate-400 italic text-sm text-center py-4">No events yet. Start interacting!</div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
