import { motion, AnimatePresence } from 'framer-motion';

export function StackVisualizer({ backStack, forwardStack, currentPage }) {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
          <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
          Back Stack
        </h3>
        <div className="flex flex-col-reverse gap-2 border-x-2 border-b-2 border-blue-200 p-2 rounded-b-md min-h-[150px] relative bg-blue-50/50">
          <AnimatePresence>
            {backStack.map((item, i) => (
              <motion.div
                key={item + '-' + i}
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20 }}
                layout
                className="bg-blue-500 text-white p-3 rounded shadow text-center font-medium"
              >
                {item}
              </motion.div>
            ))}
            {backStack.length === 0 && <div className="absolute inset-0 flex items-center justify-center text-blue-300 italic">Empty</div>}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="shrink-0 flex items-center justify-center p-4">
        <div className="bg-slate-800 text-white px-6 py-4 rounded-lg shadow-md border-2 border-slate-700 min-w-[120px] text-center relative overflow-hidden">
           <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider font-bold">Current</div>
           <motion.div key={currentPage} initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} className="font-bold text-lg">
             {currentPage || 'None'}
           </motion.div>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-indigo-800 mb-4 flex items-center">
          <span className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></span>
          Forward Stack
        </h3>
        <div className="flex flex-col-reverse gap-2 border-x-2 border-b-2 border-indigo-200 p-2 rounded-b-md min-h-[150px] relative bg-indigo-50/50">
          <AnimatePresence>
            {forwardStack.map((item, i) => (
              <motion.div
                key={item + '-' + i}
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20 }}
                layout
                className="bg-indigo-500 text-white p-3 rounded shadow text-center font-medium"
              >
                {item}
              </motion.div>
            ))}
            {forwardStack.length === 0 && <div className="absolute inset-0 flex items-center justify-center text-indigo-300 italic">Empty</div>}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
