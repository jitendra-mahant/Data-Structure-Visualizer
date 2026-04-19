import { Link } from 'react-router-dom';
import { Layers, ListOrdered, Network, Database, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const cards = [
  {
    title: 'Stack',
    desc: 'Browser History Navigation (Last In, First Out)',
    icon: Layers,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'hover:border-blue-300',
    path: '/stack'
  },
  {
    title: 'Queue',
    desc: 'Network Requests Processing (First In, First Out)',
    icon: ListOrdered,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'hover:border-emerald-300',
    path: '/queue'
  },
  {
    title: 'Tree',
    desc: 'DOM Hierarchy Representation (Hierarchical)',
    icon: Network,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    border: 'hover:border-purple-300',
    path: '/tree'
  },
  {
    title: 'HashMap',
    desc: 'Browser Cache Storage (O(1) Key-Value Access)',
    icon: Database,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'hover:border-orange-300',
    path: '/hashmap'
  }
];

export default function LandingPage() {
  return (
    <div className="h-full flex items-center justify-center p-6 lg:p-12">
      <div className="max-w-5xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">
            Master Data Structures Visually
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto">
            A professional interactive learning simulator. Explore how fundamental algorithms power the web browser under the hood.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={card.path}
                  className={`group block p-8 bg-white rounded-2xl shadow-sm border border-slate-200 transition-all duration-300 ${card.border} hover:shadow-md h-full flex flex-col`}
                >
                  <div className={`w-14 h-14 rounded-xl ${card.bg} ${card.color} flex items-center justify-center mb-6`}>
                    <Icon size={28} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">{card.title}</h2>
                  <p className="text-slate-600 mb-8 flex-1">{card.desc}</p>
                  
                  <div className={`inline-flex items-center gap-2 font-semibold ${card.color} opacity-80 group-hover:opacity-100 transition-opacity mt-auto`}>
                    Start Simulation <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
