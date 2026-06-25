import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import PreviewCanvas from './components/PreviewCanvas';
import { InfoPanel } from './components/InfoPanel';

export default function App() {
  // Mobilde aktif görünüm: 'preview' | 'config' | 'info'
  const [mobileView, setMobileView] = useState('preview');

  return (
    <div
      className="min-h-screen w-full bg-slate-950 text-white flex flex-col"
      style={{ fontFamily: "'Inter', 'Outfit', system-ui, sans-serif" }}
    >
      {/* ── Top Bar ─────────────────────────────────────────────────── */}
      <header className="h-12 flex items-center justify-between px-4 md:px-6 border-b border-white/5 bg-slate-900/90 backdrop-blur-xl z-20 flex-shrink-0">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
            <span className="text-xs">✦</span>
          </div>
          <span className="font-bold text-sm text-white tracking-tight">Dinamik Ürün Konfigüratörü</span>
          <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 text-[9px] font-semibold uppercase tracking-wider border border-indigo-500/30">
            v1.0
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline text-[10px] text-slate-400">Gerçek Zamanlı</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-slate-700" />
          <span className="hidden md:inline text-[10px] text-slate-500">Teknik Şartname v1.0</span>
        </div>
      </header>

      {/* ── Ana İçerik — Masaüstü: 3 sütun, Mobil: tek sayfa ──────── */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

        {/* Sol Sidebar — masaüstünde her zaman görünür, mobilde gizli */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="
            hidden lg:flex
            lg:w-64 xl:w-72
            flex-shrink-0 overflow-hidden
          "
        >
          <Sidebar />
        </motion.aside>

        {/* Merkez Canvas Alanı */}
        <main className="flex-1 flex flex-col overflow-hidden min-h-0">
          {/* Canvas başlık çubuğu — sadece masaüstünde */}
          <div className="hidden md:flex items-center justify-between px-6 py-3 border-b border-white/5 bg-slate-900/40">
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

          {/* Mobil: sadece önizleme görünümündeyse canvas'ı göster */}
          {/* Masaüstü: her zaman canvas görünür */}
          <div className={`
            flex-1 flex items-center justify-center p-4 md:p-6 lg:p-8
            ${/* mobilde config/info seçiliyse gizle */''}
            lg:flex
            ${mobileView === 'preview' ? 'flex' : 'hidden lg:flex'}
          `}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
              className="w-full max-w-[520px] aspect-[520/560] rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
            >
              <PreviewCanvas />
            </motion.div>
          </div>

          {/* Alt bilgi çubuğu — masaüstü */}
          <div className="hidden md:flex px-6 py-2 border-t border-white/5 bg-slate-900/40 items-center gap-4">
            <span className="text-[10px] text-slate-600">
              💡 Logo yükleyip canvas üzerinde sürükleyin, köşelerden boyutlandırın
            </span>
          </div>
        </main>

        {/* Sağ Panel — masaüstünde her zaman görünür */}
        <motion.aside
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
          className="
            hidden lg:flex
            lg:w-52 xl:w-56
            flex-shrink-0 overflow-hidden
          "
        >
          <InfoPanel />
        </motion.aside>
      </div>

      {/* ── Mobil: Config / Info içerikleri (tab ile değişir) ─────── */}
      <AnimatePresence mode="wait">
        {mobileView === 'config' && (
          <motion.div
            key="config"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden flex-1 overflow-y-auto"
          >
            <Sidebar />
          </motion.div>
        )}
        {mobileView === 'info' && (
          <motion.div
            key="info"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden flex-1 overflow-y-auto"
          >
            <InfoPanel />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobil Alt Navigasyon ───────────────────────────────────── */}
      <nav className="lg:hidden flex-shrink-0 flex border-t border-white/10 bg-slate-900/95 backdrop-blur-xl z-30">
        {[
          { id: 'preview', icon: '🎨', label: 'Önizleme' },
          { id: 'config',  icon: '⚙️', label: 'Ayarlar'  },
          { id: 'info',    icon: '📋', label: 'Özet'      },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setMobileView(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 ${
              mobileView === tab.id
                ? 'text-indigo-400 bg-indigo-500/10 border-t-2 border-indigo-500'
                : 'text-slate-500 hover:text-slate-300 border-t-2 border-transparent'
            }`}
          >
            <span className="text-lg leading-none">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
