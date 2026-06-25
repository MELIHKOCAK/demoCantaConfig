import React, { useRef, useEffect, useCallback, useState } from 'react';
import { Stage, Layer, Group, Path, Circle, Image as KonvaImage, Line, Transformer } from 'react-konva';
import useConfiguratorStore from '../store/configuratorStore';
import BAG_MODELS from '../data/bagModels';

// ─── Çanta katmanı ────────────────────────────────────────────────────────────
function BagLayer({ model, bagColor, scale, offsetX, offsetY }) {
  const { body, base, top, foldLine, holeLeft, holeRight } = model;

  const sx = scale;
  const sy = scale;
  const tx = offsetX;
  const ty = offsetY;

  const mainColor  = bagColor.hex;
  const darkColor  = bagColor.dark;

  return (
    <Group>
      {/* Ana gövde */}
      <Path
        data={body.d}
        fill={mainColor}
        stroke={darkColor}
        strokeWidth={1.5}
        scaleX={sx} scaleY={sy} x={tx} y={ty}
        shadowColor="rgba(0,0,0,0.25)"
        shadowBlur={12}
        shadowOffsetY={6}
      />
      {/* Üst kenar */}
      <Path
        data={top.d}
        fill={darkColor}
        stroke={darkColor}
        strokeWidth={1}
        scaleX={sx} scaleY={sy} x={tx} y={ty}
      />
      {/* Alt katlama */}
      <Path
        data={base.d}
        fill={darkColor}
        stroke={darkColor}
        strokeWidth={0.5}
        scaleX={sx} scaleY={sy} x={tx} y={ty}
        opacity={0.6}
      />
      {/* Katlama çizgileri */}
      <Path
        data={foldLine.d}
        fill="transparent"
        stroke={darkColor}
        strokeWidth={0.8}
        opacity={0.4}
        scaleX={sx} scaleY={sy} x={tx} y={ty}
      />
      {/* İp delikleri */}
      <Circle
        x={holeLeft.cx * sx + tx}  y={holeLeft.cy * sy + ty}
        radius={holeLeft.r * sx}
        fill={darkColor} stroke={darkColor} strokeWidth={1}
      />
      <Circle
        x={holeRight.cx * sx + tx} y={holeRight.cy * sy + ty}
        radius={holeRight.r * sx}
        fill={darkColor} stroke={darkColor} strokeWidth={1}
      />
      {/* Hafif parlaklık */}
      <Path
        data={body.d}
        fill="white"
        opacity={0.06}
        scaleX={sx} scaleY={sy} x={tx} y={ty}
        listening={false}
      />
    </Group>
  );
}

// ─── İp katmanı ───────────────────────────────────────────────────────────────
function RopeLayer({ ropeModel, ropeColor, bagModel, scale, offsetX, offsetY }) {
  const sx = scale;
  const sy = scale;
  const tx = offsetX;
  const ty = offsetY;
  const color = ropeColor.hex;

  const lx = bagModel.ropeAttachLeft.x  * sx + tx;
  const ly = bagModel.ropeAttachLeft.y  * sy + ty;
  const rx = bagModel.ropeAttachRight.x * sx + tx;

  const ropeHeight = 90 * sy;

  if (ropeModel.id === 'serit') {
    return (
      <Group>
        <Line points={[lx - 4*sx, ly, lx - 4*sx, ly - ropeHeight]} stroke={color} strokeWidth={9*sx} lineCap="round" />
        <Line points={[lx - 4*sx, ly, lx - 4*sx, ly - ropeHeight]} stroke="rgba(255,255,255,0.18)" strokeWidth={3*sx} lineCap="round" />
        <Line points={[rx + 4*sx, ly, rx + 4*sx, ly - ropeHeight]} stroke={color} strokeWidth={9*sx} lineCap="round" />
        <Line points={[rx + 4*sx, ly, rx + 4*sx, ly - ropeHeight]} stroke="rgba(255,255,255,0.18)" strokeWidth={3*sx} lineCap="round" />
        <Line points={[lx - 4*sx, ly - ropeHeight, rx + 4*sx, ly - ropeHeight]} stroke={color} strokeWidth={10*sx} lineCap="round" tension={0.4} />
        <Line points={[lx - 4*sx, ly - ropeHeight, rx + 4*sx, ly - ropeHeight]} stroke="rgba(255,255,255,0.18)" strokeWidth={3*sx} lineCap="round" tension={0.4} />
      </Group>
    );
  }

  if (ropeModel.id === 'burgu') {
    const steps = 8;
    const leftPoints = [];
    const rightPoints = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const yp = ly - t * ropeHeight;
      const offset = (i % 2 === 0 ? -5 : 5) * sx;
      leftPoints.push(lx + offset, yp);
      rightPoints.push(rx + offset, yp);
    }
    return (
      <Group>
        <Line points={leftPoints}  stroke={color} strokeWidth={5*sx} lineCap="round" lineJoin="round" tension={0.5} />
        <Line points={leftPoints}  stroke="rgba(255,255,255,0.2)" strokeWidth={2*sx} lineCap="round" tension={0.5} />
        <Line points={rightPoints} stroke={color} strokeWidth={5*sx} lineCap="round" lineJoin="round" tension={0.5} />
        <Line points={rightPoints} stroke="rgba(255,255,255,0.2)" strokeWidth={2*sx} lineCap="round" tension={0.5} />
        <Line points={[lx, ly - ropeHeight, lx + (rx-lx)*0.5, ly - ropeHeight - 40*sy, rx, ly - ropeHeight]} stroke={color} strokeWidth={7*sx} tension={0.5} lineCap="round" />
        <Line points={[lx, ly - ropeHeight, lx + (rx-lx)*0.5, ly - ropeHeight - 40*sy, rx, ly - ropeHeight]} stroke="rgba(255,255,255,0.2)" strokeWidth={2.5*sx} tension={0.5} lineCap="round" />
      </Group>
    );
  }

  // Bükümlü ip
  const leftWavePoints  = [];
  const rightWavePoints = [];
  const waveSteps = 14;
  for (let i = 0; i <= waveSteps; i++) {
    const t = i / waveSteps;
    const yp = ly - t * ropeHeight;
    const offset = Math.sin(t * Math.PI * 4) * 6 * sx;
    leftWavePoints.push(lx + offset, yp);
    rightWavePoints.push(rx + offset, yp);
  }
  return (
    <Group>
      <Line points={leftWavePoints}  stroke={color} strokeWidth={7*sx} lineCap="round" tension={0.3} />
      <Line points={leftWavePoints}  stroke="rgba(255,255,255,0.22)" strokeWidth={2.5*sx} lineCap="round" tension={0.3} />
      <Line points={rightWavePoints} stroke={color} strokeWidth={7*sx} lineCap="round" tension={0.3} />
      <Line points={rightWavePoints} stroke="rgba(255,255,255,0.22)" strokeWidth={2.5*sx} lineCap="round" tension={0.3} />
      <Line points={[lx, ly - ropeHeight, lx + (rx-lx)*0.5, ly - ropeHeight - 35*sy, rx, ly - ropeHeight]} stroke={color} strokeWidth={8*sx} tension={0.5} lineCap="round" />
      <Line points={[lx, ly - ropeHeight, lx + (rx-lx)*0.5, ly - ropeHeight - 35*sy, rx, ly - ropeHeight]} stroke="rgba(255,255,255,0.22)" strokeWidth={2.5*sx} tension={0.5} lineCap="round" />
    </Group>
  );
}

// ─── Canvas boyutunu container'a göre ölçeklendiren hook ─────────────────────
function useContainerSize(ref) {
  const [size, setSize] = useState({ width: 520, height: 560 });

  useEffect(() => {
    if (!ref.current) return;

    const update = (entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setSize({ width: Math.floor(width), height: Math.floor(height) });
        }
      }
    };

    const observer = new ResizeObserver(update);
    observer.observe(ref.current);

    // İlk boyutu hemen oku
    const { width, height } = ref.current.getBoundingClientRect();
    if (width > 0 && height > 0) setSize({ width: Math.floor(width), height: Math.floor(height) });

    return () => observer.disconnect();
  }, [ref]);

  return size;
}

// ─── Ana bileşen ──────────────────────────────────────────────────────────────
export default function PreviewCanvas() {
  const stageRef       = useRef(null);
  const transformerRef = useRef(null);
  const logoRef        = useRef(null);
  const containerRef   = useRef(null);

  const {
    selectedBagModel,
    selectedBagColor,
    selectedRopeModel,
    selectedRopeColor,
    ropeVisible,
    logoImageObj,
    logoX, logoY, logoWidth, logoHeight, logoRotation, logoOpacity,
    logoVisible,
    setLogoTransform,
    setLogoSize,
    setCanvasRef,
  } = useConfiguratorStore();

  // Container boyutunu dinamik olarak izle
  const { width: CANVAS_W, height: CANVAS_H } = useContainerSize(containerRef);

  // Bag modelini canvas'a orantılı sığdır
  const [vbX, vbY, vbW, vbH] = selectedBagModel.viewBox.split(' ').map(Number);
  const padding = Math.round(CANVAS_H * 0.14); // ip için üstte %14 boşluk
  const availW  = CANVAS_W - Math.round(CANVAS_W * 0.08);
  const availH  = CANVAS_H - padding - Math.round(CANVAS_H * 0.05);
  const scale   = Math.min(availW / vbW, availH / vbH) * 0.9;
  const bagW    = vbW * scale;
  const bagH    = vbH * scale;
  const offsetX = (CANVAS_W - bagW) / 2;
  const offsetY = padding + (availH - bagH) / 2;

  // Logo merkez pozisyonu
  const logoArea    = selectedBagModel.logoArea;
  const logoCenterX = (logoArea.x + logoArea.width  / 2) * scale + offsetX;
  const logoCenterY = (logoArea.y + logoArea.height / 2) * scale + offsetY;

  useEffect(() => {
    if (stageRef.current) setCanvasRef(stageRef.current);
  }, [setCanvasRef]);

  useEffect(() => {
    if (transformerRef.current && logoRef.current && logoVisible) {
      transformerRef.current.nodes([logoRef.current]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [logoVisible, logoImageObj]);

  const handleLogoDragEnd = useCallback((e) => {
    setLogoTransform(e.target.x(), e.target.y(), e.target.rotation());
  }, [setLogoTransform]);

  const handleLogoTransformEnd = useCallback((e) => {
    const node = e.target;
    setLogoTransform(node.x(), node.y(), node.rotation());
    setLogoSize(
      Math.max(20, node.width() * node.scaleX()),
      Math.max(20, node.height() * node.scaleY())
    );
    node.scaleX(1);
    node.scaleY(1);
  }, [setLogoTransform, setLogoSize]);

  const logoInitX = logoX || logoCenterX - logoWidth / 2;
  const logoInitY = logoY || logoCenterY - logoHeight / 2;

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-full h-full"
      style={{ minHeight: '280px' }}
    >
      {/* Arka plan dekorasyon */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-900/60 to-slate-800/40 backdrop-blur-sm border border-white/5" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 rounded-2xl opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.3) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Konva Stage — tam container boyutunda */}
      {CANVAS_W > 0 && CANVAS_H > 0 && (
        <Stage
          ref={stageRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="relative z-10 rounded-xl overflow-hidden"
          style={{ background: 'transparent' }}
        >
          {/* Çanta katmanı */}
          <Layer>
            <BagLayer
              model={selectedBagModel}
              bagColor={selectedBagColor}
              scale={scale}
              offsetX={offsetX}
              offsetY={offsetY}
            />
          </Layer>

          {/* Logo katmanı */}
          <Layer>
            {logoVisible && logoImageObj && (
              <>
                <KonvaImage
                  ref={logoRef}
                  image={logoImageObj}
                  x={logoInitX}
                  y={logoInitY}
                  width={logoWidth}
                  height={logoHeight}
                  rotation={logoRotation}
                  opacity={logoOpacity}
                  draggable
                  onDragEnd={handleLogoDragEnd}
                  onTransformEnd={handleLogoTransformEnd}
                />
                <Transformer
                  ref={transformerRef}
                  rotateEnabled={true}
                  borderStroke="#6366f1"
                  borderStrokeWidth={2}
                  anchorStroke="#6366f1"
                  anchorFill="#ffffff"
                  anchorSize={10}
                  anchorCornerRadius={3}
                  keepRatio={false}
                />
              </>
            )}
          </Layer>

          {/* İp katmanı */}
          <Layer>
            {ropeVisible && (
              <RopeLayer
                ropeModel={selectedRopeModel}
                ropeColor={selectedRopeColor}
                bagModel={selectedBagModel}
                scale={scale}
                offsetX={offsetX}
                offsetY={offsetY}
              />
            )}
          </Layer>
        </Stage>
      )}

      {/* Boyut etiketi */}
      <div className="absolute bottom-3 right-4 text-xs text-slate-500 font-mono">
        {selectedBagModel.name}
      </div>
    </div>
  );
}
