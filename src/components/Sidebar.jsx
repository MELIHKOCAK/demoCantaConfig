import React from 'react';
import { motion } from 'framer-motion';
import useConfiguratorStore from '../store/configuratorStore';
import BAG_MODELS from '../data/bagModels';
import { ROPE_MODELS } from '../data/ropeModels';
import { BAG_COLORS, ROPE_COLORS } from '../data/colorPalettes';

// ─── Küçük SVG önizlemesi (model thumbnails) ─────────────────────────────────
function BagThumbnail({ model, color, selected }) {
  return (
    <svg viewBox={model.viewBox} className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <path d={model.body.d} fill={color.hex} stroke={color.dark} strokeWidth="3" />
      <path d={model.top.d} fill={color.dark} />
      <circle cx={model.holeLeft.cx} cy={model.holeLeft.cy} r={model.holeLeft.r} fill={color.dark} />
      <circle cx={model.holeRight.cx} cy={model.holeRight.cy} r={model.holeRight.r} fill={color.dark} />
      {selected && (
        <path d={model.body.d} fill="white" opacity="0.08" />
      )}
    </svg>
  );
}

// ─── Renk yuvası ─────────────────────────────────────────────────────────────
function ColorSwatch({ color, selected, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative w-8 h-8 rounded-full transition-all duration-200 focus:outline-none"
      style={{ backgroundColor: color.hex }}
      title={color.name}
    >
      {selected && (
        <motion.span
          layoutId="colorRing"
          className="absolute inset-0 rounded-full border-2 border-white ring-2 ring-indigo-400"
          initial={false}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
    </motion.button>
  );
}

// ─── Panel başlığı ────────────────────────────────────────────────────────────
function PanelSection({ icon, title, children }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-indigo-400 text-base">{icon}</span>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">{title}</h3>
      </div>
      {children}
    </div>
  );
}

// ─── Logo Yükleyici ───────────────────────────────────────────────────────────
function LogoUploaderPanel() {
  const { logoImage, logoVisible, setLogoImage, removeLogo, setLogoOpacity, logoOpacity, selectedBagModel } =
    useConfiguratorStore();

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const img = new window.Image();
      img.onload = () => {
        setLogoImage(dataUrl, img, selectedBagModel);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div>
      {!logoImage ? (
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-slate-600 rounded-xl p-5 text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-500/5 transition-all duration-200"
          onClick={() => document.getElementById('logo-file-input').click()}
        >
          <div className="text-3xl mb-2">🖼️</div>
          <p className="text-xs text-slate-400 mb-1">Logo/Görsel Yükle</p>
          <p className="text-[10px] text-slate-600">JPG, PNG, SVG</p>
          <input
            id="logo-file-input"
            type="file"
            accept=".jpg,.jpeg,.png,.svg,.webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden bg-slate-800 border border-slate-700 p-3 flex items-center justify-center h-24">
            <img src={logoImage} alt="Logo" className="max-h-full max-w-full object-contain" />
            <button
              onClick={removeLogo}
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center text-xs text-white transition-all"
            >
              ×
            </button>
          </div>
          <div>
            <label className="text-[10px] text-slate-500 uppercase tracking-wider">Opaklık</label>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={logoOpacity}
              onChange={(e) => setLogoOpacity(parseFloat(e.target.value))}
              className="w-full mt-1 accent-indigo-500"
            />
          </div>
          <p className="text-[10px] text-slate-500 text-center">
            Canvas'ta sürükleyerek taşıyın, köşelerden boyutlandırın
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Ana Sidebar ─────────────────────────────────────────────────────────────
export default function Sidebar() {
  const {
    selectedBagModel, setBagModel,
    selectedBagColor, setBagColor,
    selectedRopeModel, setRopeModel,
    selectedRopeColor, setRopeColor,
    ropeVisible, toggleRope,
    exportToPNG, exportLoading,
    activePanel, setActivePanel,
  } = useConfiguratorStore();

  const tabs = [
    { id: 'model', label: 'Çanta', icon: '🛍️' },
    { id: 'color', label: 'Renk', icon: '🎨' },
    { id: 'rope', label: 'İp', icon: '🧵' },
    { id: 'logo', label: 'Logo', icon: '🖼️' },
  ];

  return (
    <div className="h-full w-full flex flex-col bg-slate-900/80 backdrop-blur-xl border-r border-white/5">
      {/* Logo / Başlık */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <span className="text-base">⚙️</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">Konfigüratör</h1>
            <p className="text-[10px] text-slate-500">Dinamik Ürün Tasarımı</p>
          </div>
        </div>
      </div>

      {/* Tab Navigasyon */}
      <div className="flex gap-1 p-3 border-b border-white/5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePanel(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-lg text-[9px] font-semibold uppercase tracking-wider transition-all duration-200 ${
              activePanel === tab.id
                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
            }`}
          >
            <span className="text-base leading-none">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panel İçerikleri */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-700">

        {/* ÇANTA MODELİ PANELİ */}
        {activePanel === 'model' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PanelSection icon="🛍️" title="Çanta Modeli">
              <div className="grid grid-cols-2 gap-2">
                {BAG_MODELS.map((model) => (
                  <motion.button
                    key={model.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setBagModel(model)}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all duration-200 aspect-[3/4] p-2 ${
                      selectedBagModel.id === model.id
                        ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/20'
                        : 'border-slate-700 bg-slate-800/50 hover:border-slate-500'
                    }`}
                  >
                    <BagThumbnail
                      model={model}
                      color={selectedBagColor}
                      selected={selectedBagModel.id === model.id}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-slate-900/80 py-1 px-2">
                      <p className="text-[9px] text-center font-semibold text-slate-300 truncate">{model.name}</p>
                    </div>
                    {selectedBagModel.id === model.id && (
                      <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                        <span className="text-[8px] text-white">✓</span>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 mt-2 text-center">{selectedBagModel.description}</p>
            </PanelSection>
          </motion.div>
        )}

        {/* RENK PANELİ */}
        {activePanel === 'color' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PanelSection icon="🎨" title="Çanta Rengi">
              <div className="grid grid-cols-6 gap-2">
                {BAG_COLORS.map((color) => (
                  <ColorSwatch
                    key={color.id}
                    color={color}
                    selected={selectedBagColor.id === color.id}
                    onClick={() => setBagColor(color)}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3 bg-slate-800/60 rounded-xl p-3">
                <div
                  className="w-10 h-10 rounded-lg shadow-md flex-shrink-0"
                  style={{ backgroundColor: selectedBagColor.hex }}
                />
                <div>
                  <p className="text-sm font-semibold text-white">{selectedBagColor.name}</p>
                  <p className="text-xs text-slate-500 font-mono">{selectedBagColor.hex}</p>
                </div>
              </div>
            </PanelSection>
          </motion.div>
        )}

        {/* İP PANELİ */}
        {activePanel === 'rope' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PanelSection icon="🧵" title="İp Modeli">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-slate-400">İp Göster</span>
                <button
                  onClick={toggleRope}
                  className={`relative w-10 h-5 rounded-full transition-all duration-300 ${
                    ropeVisible ? 'bg-indigo-500' : 'bg-slate-600'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${
                      ropeVisible ? 'left-5' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
              <div className="space-y-2">
                {ROPE_MODELS.map((model) => (
                  <motion.button
                    key={model.id}
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setRopeModel(model)}
                    disabled={!ropeVisible}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                      selectedRopeModel.id === model.id && ropeVisible
                        ? 'border-indigo-500 bg-indigo-500/10'
                        : 'border-slate-700 bg-slate-800/40 hover:border-slate-500'
                    } ${!ropeVisible ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    <div
                      className={`w-2 h-8 rounded-full flex-shrink-0 ${
                        model.id === 'serit' ? 'bg-current' : ''
                      }`}
                      style={{
                        background:
                          model.id === 'burgu'
                            ? 'repeating-linear-gradient(45deg, #6366f1, #6366f1 3px, #818cf8 3px, #818cf8 6px)'
                            : model.id === 'serit'
                            ? '#6366f1'
                            : 'repeating-linear-gradient(-45deg, #6366f1, #6366f1 3px, #818cf8 3px, #818cf8 6px)',
                      }}
                    />
                    <div className="text-left">
                      <p className="text-sm font-semibold text-white">{model.name}</p>
                      <p className="text-[10px] text-slate-500">{model.description}</p>
                    </div>
                    {selectedRopeModel.id === model.id && ropeVisible && (
                      <div className="ml-auto w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                        <span className="text-[8px] text-white">✓</span>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </PanelSection>

            <PanelSection icon="🎨" title="İp Rengi">
              <div className="grid grid-cols-5 gap-2">
                {ROPE_COLORS.map((color) => (
                  <ColorSwatch
                    key={color.id}
                    color={color}
                    selected={selectedRopeColor.id === color.id}
                    onClick={() => setRopeColor(color)}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: selectedRopeColor.hex }} />
                {selectedRopeColor.name}
              </div>
            </PanelSection>
          </motion.div>
        )}

        {/* LOGO PANELİ */}
        {activePanel === 'logo' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PanelSection icon="🖼️" title="Logo / Görsel">
              <LogoUploaderPanel />
            </PanelSection>
          </motion.div>
        )}
      </div>

      {/* Export Butonu */}
      <div className="p-4 border-t border-white/5">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={exportToPNG}
          disabled={exportLoading}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {exportLoading ? (
            <>
              <span className="animate-spin">⟳</span>
              Hazırlanıyor...
            </>
          ) : (
            <>
              <span>⬇️</span>
              PNG Olarak İndir
            </>
          )}
        </motion.button>
        <p className="text-[10px] text-slate-600 text-center mt-2">3× yüksek çözünürlük</p>
      </div>
    </div>
  );
}
