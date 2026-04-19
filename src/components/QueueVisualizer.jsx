import { motion, AnimatePresence } from 'framer-motion';

export function QueueVisualizer({ queue }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
        <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
        Network Request Queue (FIFO)
      </h3>
      <div className="flex gap-2 overflow-hidden border-y-2 border-r-2 border-green-200 p-3 min-h-[100px] relative bg-green-50/50 items-center justify-start rounded-r-md">
        <AnimatePresence mode="popLayout">
          {queue.map((req) => (
            <motion.div
              layout
              key={req.id}
              initial={{ opacity: 0, x: -50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.8, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-green-500 text-white px-4 py-3 rounded-md shadow-sm shrink-0 flex flex-col items-center justify-center min-w-[80px]"
            >
              <span className="text-xs opacity-75">#{req.id}</span>
              <span className="font-semibold px-2">{req.name}</span>
            </motion.div>
          ))}
          {queue.length === 0 && <div className="absolute inset-0 flex items-center border-box justify-center text-green-300 italic">Idle...</div>}
        </AnimatePresence>
      </div>
      <div className="flex justify-between text-xs text-slate-400 mt-2 px-2 uppercase font-bold tracking-wider">
         <span>← Enqueue (Back)</span>
         <span>Dequeue (Front) →</span>
      </div>
    </div>
  );
}
