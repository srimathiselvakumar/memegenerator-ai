import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code, Brain, Database, Layers, Activity, Binary, Terminal } from 'lucide-react';

const AIPanel = ({ data, loading }) => {
  const steps = [
    { name: "Tokenization", icon: Code, key: "tokens", color: "text-blue-400" },
    { name: "Token IDs", icon: Binary, key: "token_ids", color: "text-purple-400" },
    { name: "Embeddings", icon: Brain, key: "dimensionality", color: "text-neonBlue" },
    { name: "Semantic Search", icon: Activity, key: "search_type", color: "text-neonPurple" },
    { name: "RAG System", icon: Database, key: "model_name", color: "text-green-400" }
  ];

  const info = data?.ai_processing;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-morphism rounded-3xl p-6 border border-white/10 shadow-2xl h-fit overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Terminal size={120} />
      </div>

      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Cpu className="text-neonPurple" />
        AI Control Center
      </h3>

      <div className="space-y-6 relative">
        {steps.map((step, idx) => (
          <div key={idx} className="relative">
            <div className="flex items-center gap-3 mb-2">
              <step.icon size={18} className={step.color} />
              <span className="text-sm font-semibold text-gray-300">{step.name}</span>
              {loading && <div className="w-1 h-1 rounded-full bg-neonPurple animate-ping ml-auto" />}
            </div>
            
            <div className="bg-black/40 rounded-xl p-3 font-mono text-xs border border-white/5 break-all max-h-32 overflow-y-auto custom-scrollbar">
              {!data && !loading ? (
                <span className="text-gray-600 italic">Waiting for query...</span>
              ) : loading ? (
                <span className="text-neonPurple animate-pulse">Processing...</span>
              ) : (
                <div className="text-gray-300">
                  {step.name === "Tokenization" && (
                    <div className="flex flex-wrap gap-1">
                      {info?.tokens.map((t, i) => (
                        <span key={i} className="bg-blue-500/10 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/20">{t}</span>
                      ))}
                    </div>
                  )}
                  {step.name === "Token IDs" && (
                    <div className="flex flex-wrap gap-1">
                      {info?.token_ids.map((id, i) => (
                        <span key={i} className="bg-purple-500/10 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/20">{id}</span>
                      ))}
                    </div>
                  )}
                  {step.name === "Embeddings" && (
                    <span>Vector Dim: {info?.dimensionality} (Float32)</span>
                  )}
                  {step.name === "Semantic Search" && (
                    <span>Method: {info?.search_type}</span>
                  )}
                  {step.name === "RAG System" && (
                    <span>Model: {info?.model_name} (MiniLM)</span>
                  )}
                </div>
              )}
            </div>
            
            {idx < steps.length - 1 && (
              <div className="absolute left-[9px] top-6 bottom-[-24px] w-0.5 bg-gradient-to-b from-white/10 to-transparent" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-white/5">
        <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          <span>Processing Stats</span>
          <span className="text-neonBlue">Online</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="bg-white/5 p-2 rounded-lg border border-white/5 text-center">
            <div className="text-[10px] text-gray-500 block">Tokens</div>
            <div className="text-lg font-bold text-white leading-tight">{info?.token_count || 0}</div>
          </div>
          <div className="bg-white/5 p-2 rounded-lg border border-white/5 text-center">
            <div className="text-[10px] text-gray-500 block">Results</div>
            <div className="text-lg font-bold text-white leading-tight">{data?.results.length || 0}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIPanel;
