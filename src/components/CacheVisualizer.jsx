import { motion, AnimatePresence } from 'framer-motion';

export function CacheVisualizer({ cacheEntries }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 h-full flex flex-col">
      <h3 className="text-lg font-semibold text-orange-800 mb-4 flex items-center">
        <span className="w-3 h-3 rounded-full bg-orange-500 mr-2"></span>
        Resource Cache (HashMap)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 min-h-[120px] content-start bg-orange-50/50 p-3 flex-1 rounded-md border border-orange-100 relative">
         <AnimatePresence>
            {cacheEntries.map(([key, value]) => (
              <motion.div 
                key={key}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="flex items-center justify-between bg-white border border-orange-200 p-2 rounded shadow-sm"
              >
                <div className="text-sm font-mono text-slate-600 truncate mr-2" title={key}>{key}</div>
                <div className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold break-all">{value}</div>
              </motion.div>
            ))}
            {cacheEntries.length === 0 && <div className="absolute inset-0 flex items-center justify-center text-orange-300 italic py-4">Cache Miss...</div>}
         </AnimatePresence>
      </div>
    </div>
  );
}
