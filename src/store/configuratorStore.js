import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import BAG_MODELS from '../data/bagModels';
import { ROPE_MODELS } from '../data/ropeModels';
import { BAG_COLORS, ROPE_COLORS } from '../data/colorPalettes';

const useConfiguratorStore = create(
  subscribeWithSelector((set, get) => ({
    // ─── Çanta State ─────────────────────────────────────────────────────────
    selectedBagModel: BAG_MODELS[0],
    selectedBagColor: BAG_COLORS[0],

    // ─── İp State ────────────────────────────────────────────────────────────
    selectedRopeModel: ROPE_MODELS[0],
    selectedRopeColor: ROPE_COLORS[0],
    ropeVisible: true,

    // ─── Logo State ──────────────────────────────────────────────────────────
    logoImage: null,        // base64 data URL
    logoImageObj: null,     // HTMLImageElement (Konva için)
    logoX: 0,
    logoY: 0,
    logoWidth: 120,
    logoHeight: 120,
    logoRotation: 0,
    logoOpacity: 1,
    logoVisible: false,

    // ─── UI State ────────────────────────────────────────────────────────────
    activePanel: 'model',   // 'model' | 'color' | 'rope' | 'logo'
    exportLoading: false,
    canvasRef: null,        // Konva Stage ref

    // ─── Actions: Çanta ──────────────────────────────────────────────────────
    setBagModel: (model) => set({ selectedBagModel: model }),
    setBagColor: (color) => set({ selectedBagColor: color }),

    // ─── Actions: İp ─────────────────────────────────────────────────────────
    setRopeModel: (model) => set({ selectedRopeModel: model }),
    setRopeColor: (color) => set({ selectedRopeColor: color }),
    toggleRope: () => set((s) => ({ ropeVisible: !s.ropeVisible })),

    // ─── Actions: Logo ───────────────────────────────────────────────────────
    setLogoImage: (dataUrl, imgObj, bagModel) => {
      // Logo'yu çanta logo alanının ortasına yerleştir
      const la = bagModel.logoArea;
      const scale = Math.min(la.width / 120, la.height / 120);
      const w = 120 * scale;
      const h = 120 * scale;
      // viewBox koordinatlarını piksel koordinatlarına çevirmek için
      // PreviewCanvas'taki ölçek faktörünü burada yok sayıyoruz,
      // Konva Image konumlandırması PreviewCanvas içinde yapılır
      set({
        logoImage: dataUrl,
        logoImageObj: imgObj,
        logoVisible: true,
        logoWidth: w,
        logoHeight: h,
        logoRotation: 0,
        logoOpacity: 1,
      });
    },
    setLogoTransform: (x, y, rotation) =>
      set({ logoX: x, logoY: y, logoRotation: rotation }),
    setLogoSize: (width, height) => set({ logoWidth: width, logoHeight: height }),
    setLogoOpacity: (opacity) => set({ logoOpacity: opacity }),
    removeLogo: () =>
      set({
        logoImage: null,
        logoImageObj: null,
        logoVisible: false,
        logoX: 0,
        logoY: 0,
        logoWidth: 120,
        logoHeight: 120,
        logoRotation: 0,
      }),

    // ─── Actions: UI ─────────────────────────────────────────────────────────
    setActivePanel: (panel) => set({ activePanel: panel }),
    setCanvasRef: (ref) => set({ canvasRef: ref }),

    // ─── Export ──────────────────────────────────────────────────────────────
    exportToPNG: () => {
      const { canvasRef } = get();
      if (!canvasRef) return;
      set({ exportLoading: true });
      setTimeout(() => {
        const dataURL = canvasRef.toDataURL({ pixelRatio: 3 });
        const link = document.createElement('a');
        link.download = 'konfigurator-tasarim.png';
        link.href = dataURL;
        link.click();
        set({ exportLoading: false });
      }, 100);
    },
  }))
);

export default useConfiguratorStore;
