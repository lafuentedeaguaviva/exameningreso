import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Grid, PenTool, RotateCcw, Trash2 } from 'lucide-react';

interface StrokePoint {
  readonly x: number;
  readonly y: number;
}

interface DrawnStroke {
  readonly color: string;
  readonly width: number;
  readonly isEraser: boolean;
  readonly points: ReadonlyArray<StrokePoint>;
}

interface TouchScratchpadCanvasProps {
  readonly heightClass?: string;
  readonly compact?: boolean;
}

const INK_COLORS: ReadonlyArray<{ readonly hex: string; readonly label: string }> = [
  { hex: '#0f172a', label: 'Negro' },
  { hex: '#2563eb', label: 'Azul' },
  { hex: '#dc2626', label: 'Rojo' },
  { hex: '#059669', label: 'Verde' }
];

export const TouchScratchpadCanvas: React.FC<TouchScratchpadCanvasProps> = ({
  heightClass = 'h-64 sm:h-80',
  compact = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [strokes, setStrokes] = useState<ReadonlyArray<DrawnStroke>>([]);
  const [activeColor, setActiveColor] = useState<string>('#2563eb');
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const currentStrokeRef = useRef<StrokePoint[] | null>(null);
  const isDrawingRef = useRef<boolean>(false);

  const redrawCanvas = useCallback(
    (strokeList: ReadonlyArray<DrawnStroke>, livePoints?: ReadonlyArray<StrokePoint> | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Fondo cuadriculado tipo cuaderno escolar
      if (showGrid) {
        const step = 22;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = step; x < width; x += step) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
        }
        for (let y = step; y < height; y += step) {
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();
      }

      const drawOneStroke = (s: DrawnStroke) => {
        if (s.points.length === 0) return;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = s.isEraser ? '#ffffff' : s.color;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        if (s.points.length === 1) {
          ctx.arc(s.points[0].x, s.points[0].y, s.width / 2, 0, Math.PI * 2);
          ctx.fillStyle = s.isEraser ? '#ffffff' : s.color;
          ctx.fill();
        } else {
          ctx.moveTo(s.points[0].x, s.points[0].y);
          for (let i = 1; i < s.points.length; i++) {
            ctx.lineTo(s.points[i].x, s.points[i].y);
          }
          ctx.stroke();
        }
        ctx.restore();
      };

      strokeList.forEach(drawOneStroke);
      if (livePoints && livePoints.length > 0) {
        drawOneStroke({
          color: activeColor,
          width: isEraser ? 18 : 3,
          isEraser,
          points: livePoints
        });
      }
      ctx.restore();
    },
    [activeColor, isEraser, showGrid]
  );

  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      redrawCanvas(strokes, currentStrokeRef.current);
    };
    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, [redrawCanvas, strokes]);

  useEffect(() => {
    redrawCanvas(strokes, currentStrokeRef.current);
  }, [strokes, showGrid, redrawCanvas]);

  const getPointerCoords = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPointerCoords(e);
    currentStrokeRef.current = [pt];
    redrawCanvas(strokes, currentStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    const pt = getPointerCoords(e);
    currentStrokeRef.current.push(pt);
    redrawCanvas(strokes, currentStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    const finalized: DrawnStroke = {
      color: activeColor,
      width: isEraser ? 18 : 3,
      isEraser,
      points: [...currentStrokeRef.current]
    };
    isDrawingRef.current = false;
    currentStrokeRef.current = null;
    setStrokes(prev => [...prev, finalized]);
  };

  const handleUndo = () => {
    setStrokes(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setStrokes([]);
  };

  return (
    <div className="space-y-2">
      {/* Barra táctil de lápiz, colores, borrador y limpiar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {INK_COLORS.map(c => {
            const active = !isEraser && activeColor === c.hex;
            return (
              <button
                key={c.hex}
                type="button"
                onClick={() => {
                  setIsEraser(false);
                  setActiveColor(c.hex);
                }}
                aria-label={`Color ${c.label}`}
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-transform ${
                  active ? 'scale-110 border-cyan-500 ring-2 ring-cyan-400/40' : 'border-slate-300 dark:border-slate-600'
                }`}
                style={{ backgroundColor: c.hex }}
              >
                {active && <PenTool className="w-3 h-3 text-white" />}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setIsEraser(prev => !prev)}
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black border inline-flex items-center gap-1 transition-all ${
              isEraser
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" />
            {!compact && <span>Borrador</span>}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowGrid(prev => !prev)}
            title="Alternar cuadrícula"
            className={`p-1.5 rounded-xl border text-xs ${
              showGrid
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleUndo}
            disabled={strokes.length === 0}
            title="Deshacer último trazo"
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={strokes.length === 0}
            title="Limpiar pizarra"
            className="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-[11px] font-black inline-flex items-center gap-1 disabled:opacity-40"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Limpiar</span>
          </button>
        </div>
      </div>

      {/* Área táctil cuadriculada (touch-none evita scroll accidental al dibujar en celular) */}
      <div
        ref={containerRef}
        className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-slate-700 bg-white shadow-inner`}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-full touch-none cursor-crosshair block"
        />
        {strokes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-full bg-slate-100/90 text-slate-400 text-[11px] font-bold">
              ✏️ Escribe tus cuentas aquí con el dedo o mouse
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
