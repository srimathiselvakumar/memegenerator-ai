import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Hash } from 'lucide-react';

const MemeCard = ({ meme, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
      className="neon-border glass-morphism rounded-2xl overflow-hidden group cursor-pointer"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={meme.image_url} 
          alt={meme.text} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 text-xs flex items-center gap-1">
          <span className="text-neonPurple font-bold">Similarity:</span>
          <span>{Math.round(meme.score * 100)}%</span>
        </div>
        <div className="absolute top-3 right-3 bg-neonBlue/20 backdrop-blur-md border border-neonBlue/30 rounded-full w-8 h-8 flex items-center justify-center">
          <span className="text-lg">{meme.emoji}</span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Hash size={14} className="text-neonPurple" />
          <span className="text-xs text-gray-400 font-mono tracking-tighter uppercase">{meme.category}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-100 leading-snug line-clamp-2">
          "{meme.text}"
        </h3>
        
        <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex gap-1">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-neonPurple/50 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
          <ExternalLink size={16} className="text-gray-500 hover:text-white transition-colors" />
        </div>
      </div>
    </motion.div>
  );
};

export default MemeCard;
