export function CodePanel({ activeStructure, activeMethod }) {
  const codeSnippets = {
    stack: {
      push: `push(element) {\n  this.items.push(element);\n}`,
      pop: `pop() {\n  if (this.isEmpty()) return null;\n  return this.items.pop();\n}`,
      none: `// Stack is idle`
    },
    queue: {
      enqueue: `enqueue(element) {\n  this.items.push(element);\n}`,
      dequeue: `dequeue() {\n  if (this.isEmpty()) return null;\n  return this.items.shift();\n}`,
      none: `// Queue is idle`
    },
    hashmap: {
      set: `set(key, value) {\n  this.map.set(key, value);\n}`,
      none: `// Hashmap is idle`
    },
    none: {
      none: `// Interact with controls or start simulation\n// to see data structure internals.`
    }
  };

  const safeStruct = activeStructure || 'none';
  const safeMethod = activeMethod || 'none';
  const code = codeSnippets[safeStruct]?.[safeMethod] || codeSnippets.none.none;
  
  return (
    <div className="bg-[#1e1e1e] p-4 rounded-xl shadow-sm mb-4 border border-[#2d2d2d]">
      <h3 className="text-slate-400 text-[10px] font-bold tracking-wider mb-3 uppercase flex justify-between items-center">
        <span>Under The Hood</span>
        {activeStructure && <span className="text-sky-400 capitalize px-2 py-0.5 bg-sky-900/30 rounded">{activeStructure}</span>}
      </h3>
      <pre className="text-green-400 font-mono text-sm overflow-x-auto p-2 bg-[#121212] rounded border border-[#2d2d2d]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
