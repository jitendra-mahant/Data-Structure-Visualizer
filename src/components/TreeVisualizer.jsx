import { motion } from 'framer-motion';

function TreeNodeComponent({ node }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div 
        layout
        initial={{scale: 0.8, opacity: 0}}
        animate={{scale: 1, opacity: 1}}
        className="bg-purple-100 border-2 border-purple-400 text-purple-900 px-3 py-1 rounded-full text-sm font-bold shadow-sm whitespace-nowrap z-10"
      >
        &lt;{node.tag}{node.classes ? ` class="${node.classes}"` : ''}&gt;
      </motion.div>
      {node.children && node.children.length > 0 && (
        <div className="flex gap-4 pt-4 relative mt-2">
          {/* Connector line */}
          <div className="absolute top-[-8px] left-1/2 w-[calc(100%-2rem)] h-4 border-t-2 border-purple-200 -translate-x-1/2"></div>
          {node.children.map((child, index) => (
            <div key={child.id || index} className="relative flex flex-col items-center">
               <div className="absolute top-[-16px] left-1/2 w-0.5 h-4 bg-purple-200 -translate-x-1/2"></div>
               <TreeNodeComponent node={child} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function TreeVisualizer({ treeRoot }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 overflow-x-auto min-h-[300px] flex flex-col items-center justify-center">
      <h3 className="text-lg font-semibold w-full text-purple-800 mb-6 flex items-center">
        <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
        DOM Tree Structure
      </h3>
      {treeRoot ? (
        <div className="flex-1 w-full flex items-center justify-center translate-y-[-1rem]">
           <TreeNodeComponent node={treeRoot} />
        </div>
      ) : (
        <div className="text-purple-300 italic">Empty DOM</div>
      )}
    </div>
  );
}
