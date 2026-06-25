import React from 'react';
import { motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import PreviewCanvas from './components/PreviewCanvas';
import { InfoPanel } from './components/InfoPanel';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white flex flex-col" style={{ fontFamily: "'Inter', 'Outfit', system-ui, sans-serif" }}>
      {/* Top Bar */}
      <header className="h-12 flex items-center justify-between px-6 border-b border-white/5 bg-slate-900/90 backdrop-blur-xl z-20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
            <span className="text-xs">✦</span>
          </div>
          <span className="font-bold text-sm text-white tracking-tight">Dinamik Ürün Konfigüratörü</span>
          <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 text-[9px] font-semibold uppercase tracking-wider border border-indigo-500/30">
            v1.0
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] text-slate-400">Gerçek Zamanlı</span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <span className="text-[10px] text-slate-500">Teknik Şartname v1.0</span>
        </div>
      </header>

      {/* Ana İçerik */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sol Sidebar */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-64 flex-shrink-0 overflow-hidden"
        >
          <Sidebar />
        </motion.aside>

        {/* Merkez Canvas Alanı */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Canvas başlık çubuğu */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-slate-900/40">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-xs text-slate-500 ml-2">Önizleme Alanı</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-600">
              <span>⌖ 2D SVG</span>
              <span>•</span>
              <span>React-Konva</span>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 flex items-center justify-center p-8 overflow-hidden">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
              className="w-full max-w-[560px] aspect-[520/560] rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
            >
              <PreviewCanvas />
            </motion.div>
          </div>

          {/* Alt bilgi çubuğu */}
          <div className="px-6 py-2 border-t border-white/5 bg-slate-900/40 flex items-center gap-4">
            <span className="text-[10px] text-slate-600">💡 Logo yükleyip canvas üzerinde sürükleyin, köşelerden boyutlandırın</span>
          </div>
        </main>

        {/* Sağ Panel */}
        <motion.aside
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
          className="w-52 flex-shrink-0 overflow-hidden"
        >
          <InfoPanel />
        </motion.aside>
      </div>
    </div>
  );
}
