import React from 'react';
import { motion } from 'framer-motion';
import useConfiguratorStore from '../store/configuratorStore';

// Bu dosya App.jsx'in içinden import edilecek yardımcı
// InfoPanel — Sağ taraf özet paneli
export function InfoPanel() {
  const { selectedBagModel, selectedBagColor, selectedRopeModel, selectedRopeColor, ropeVisible, logoVisible } =
    useConfiguratorStore();

  const items = [
    { label: 'Çanta Modeli', value: selectedBagModel.name, color: selectedBagColor.hex },
    { label: 'Çanta Rengi', value: selectedBagColor.name, color: selectedBagColor.hex },
    { label: 'İp Modeli', value: ropeVisible ? selectedRopeModel.name : 'Gizli', color: ropeVisible ? selectedRopeColor.hex : '#4A5568' },
    { label: 'İp Rengi', value: ropeVisible ? selectedRopeColor.name : '—', color: ropeVisible ? selectedRopeColor.hex : '#4A5568' },
    { label: 'Logo', value: logoVisible ? 'Yüklendi ✓' : 'Yüklenmedi', color: logoVisible ? '#6366f1' : '#4A5568' },
  ];

  return (
    <div className="h-full w-full flex flex-col bg-slate-900/80 backdrop-blur-xl border-l border-white/5 p-4">
      <div className="mb-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Konfigürasyon</h2>
        <p className="text-[10px] text-slate-600">Mevcut seçimler</p>
      </div>
      <div className="space-y-2 flex-1">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between bg-slate-800/50 rounded-lg px-3 py-2 border border-slate-700/50"
          >
            <span className="text-[10px] text-slate-500">{item.label}</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[11px] font-semibold text-slate-300">{item.value}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Teknik bilgi */}
      <div className="mt-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-3">
        <p className="text-[9px] uppercase tracking-wider text-slate-500 mb-2">Teknoloji</p>
        <div className="space-y-1">
          {['React 18', 'React-Konva', 'Zustand', 'Tailwind CSS v3'].map((tech) => (
            <div key={tech} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span className="text-[10px] text-slate-400">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
