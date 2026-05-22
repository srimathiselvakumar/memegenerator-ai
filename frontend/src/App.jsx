import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Cpu, Code, Brain, Database, Layers, Activity, Sparkles } from 'lucide-react';
import axios from 'axios';
import MemeCard from './components/MemeCard';
import AIPanel from './components/AIPanel';

const API_BASE_URL = 'http://localhost:5000';

function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/search`, { query });
      setData(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the AI engine. Make sure the backend is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark text-white font-sans selection:bg-neonPurple/30">
      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neonPurple/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neonBlue/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-black mb-2 flex items-center justify-center gap-4">
            <span className="text-5xl">😂</span> 
            <span className="text-gradient">MEMEMIND AI</span>
          </h1>
          <p className="text-gray-400 text-xl font-light tracking-widest uppercase">
            Semantic Meme Recommendation Engine
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.form 
          onSubmit={handleSearch}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-2xl relative mb-16"
        >
          <div className="relative group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter a meme situation (e.g. 'coding bugs at night')..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 pl-14 text-lg focus:outline-none focus:ring-2 focus:ring-neonPurple/50 focus:border-transparent transition-all group-hover:border-white/20 glass-morphism shadow-2xl"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-neonPurple transition-colors" size={24} />
            <button 
              type="submit"
              disabled={loading}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-gradient-to-r from-neonPurple to-neonBlue text-black font-bold py-2 px-6 rounded-xl hover:opacity-90 transition-opacity active:scale-95 disabled:grayscale"
            >
              {loading ? "SEARCHING..." : "SEARCH"}
            </button>
          </div>
          
          {/* Quick suggestions */}
          <div className="flex gap-2 mt-4 justify-center flex-wrap">
            {["Exam stress", "Fixing bugs", "Sleeping in class", "AI taking over"].map((tag) => (
              <button
                key={tag}
                onClick={() => {setQuery(tag); handleSearch();}}
                disabled={loading}
                className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.form>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Results Column */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="w-16 h-16 border-4 border-neonPurple border-t-transparent rounded-full mb-4 shadow-[0_0_15px_rgba(177,69,255,0.5)]"
                  />
                  <p className="text-neonPurple font-mono animate-pulse">TOKENIZING & ENCODING QUERY...</p>
                </motion.div>
              ) : error ? (
                <motion.div 
                  key="error"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-center text-red-400"
                >
                  {error}
                </motion.div>
              ) : data ? (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <Sparkles className="text-neonBlue" size={24} />
                      Top Recommended Memes
                    </h2>
                    <span className="text-gray-500 font-mono text-sm">SORTED BY COSINE SIMILARITY</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.results.map((meme, idx) => (
                      <MemeCard key={meme.id} meme={meme} delay={idx * 0.1} />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <Cpu size={80} className="text-white/10 mb-6" />
                  <p className="text-gray-500 max-w-md">
                    Enter a situation above to see the power of semantic search. We'll find the perfect meme for your vibe.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar / Info Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-8">
            <AIPanel data={data} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
