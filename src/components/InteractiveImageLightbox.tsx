import { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, Move, Loader2, AlertCircle } from 'lucide-react';

interface InteractiveImageLightboxProps {
  src: string;
  alt?: string;
  onClose: () => void;
}

/**
 * Interactive Lightbox with:
 * - Natural original aspect ratio (no arbitrary crop)
 * - Clean view (no gradient or text overlays)
 * - Loading indicator to prevent black screen on large images (e.g., 5MB+ PNGs)
 * - Mouse wheel zoom
 * - Right-click / Left-click drag to pan
 * - Double click to toggle 1x / 2.5x
 * - Click outside background to close
 */
export default function InteractiveImageLightbox({
  src,
  alt,
  onClose,
}: InteractiveImageLightboxProps) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  
  const dragStartRef = useRef({ x: 0, y: 0 });
  const hasMovedRef = useRef(false);

  // Reset when image changes
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setIsLoading(true);
    setHasError(false);
  }, [src]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '=' || e.key === '+') {
        setScale((s) => Math.min(8, +(s * 1.25).toFixed(2)));
      } else if (e.key === '-') {
        setScale((s) => Math.max(0.3, +(s / 1.25).toFixed(2)));
      } else if (e.key === '0') {
        setScale(1);
        setPosition({ x: 0, y: 0 });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.85;
    setScale((prev) => Math.min(8, Math.max(0.3, +(prev * zoomFactor).toFixed(2))));
  };

  // Mouse drag handlers (Left-click button 0 or Right-click button 2)
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag on left or right click
    if (e.button === 0 || e.button === 2) {
      setIsDragging(true);
      hasMovedRef.current = false;
      dragStartRef.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx - position.x) > 3 || Math.abs(dy - position.y) > 3) {
      hasMovedRef.current = true;
    }
    setPosition({ x: dx, y: dy });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Click on background closes the lightbox if not dragging
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !hasMovedRef.current) {
      onClose();
    }
  };

  // Double click toggles between 1x and 2x zoom
  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (scale !== 1 || position.x !== 0 || position.y !== 0) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      setScale(2);
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onContextMenu={(e) => e.preventDefault()} // Prevent browser right-click menu
      data-cursor="none"
      className="fixed inset-0 z-[200000] bg-black/95 backdrop-blur-2xl flex items-center justify-center select-none overflow-hidden"
      style={{
        cursor: isDragging ? 'grabbing' : scale > 1 ? 'grab' : 'default',
      }}
    >
      {/* Top Floating Control Bar */}
      <div 
        className="absolute top-6 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-3 bg-zinc-950/90 border border-white/15 px-4 py-2 rounded-full backdrop-blur-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setScale((s) => Math.max(0.3, +(s / 1.25).toFixed(2)))}
          title="缩小 ( - )"
          className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <span className="font-mono text-xs text-white min-w-[50px] text-center font-bold">
          {Math.round(scale * 100)}%
        </span>

        <button
          onClick={() => setScale((s) => Math.min(8, +(s * 1.25).toFixed(2)))}
          title="放大 ( + )"
          className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-4 bg-white/20" />

        <button
          onClick={() => {
            setScale(1);
            setPosition({ x: 0, y: 0 });
          }}
          title="重置比例 ( 1:1 )"
          className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors flex items-center space-x-1 text-[11px] font-mono px-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>重置</span>
        </button>

        <div className="w-[1px] h-4 bg-white/20 hidden sm:block" />

        <div className="flex items-center space-x-1 text-[10px] font-mono text-zinc-400 px-1 hidden sm:flex">
          <Move className="w-3 h-3 text-[#0038FF]" />
          <span>滚轮缩放 · 拖拽平移 · 双击缩放</span>
        </div>
      </div>

      {/* Close Button top-right */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        title="关闭 ( Esc )"
        className="absolute top-6 right-6 p-3 rounded-full bg-zinc-950/90 border border-white/15 text-white hover:text-red-400 hover:border-red-500/40 transition-all z-30 shadow-2xl backdrop-blur-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <X className="w-5 h-5" />
      </button>

      {/* Loading Spinner */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 space-y-3 z-10 pointer-events-none">
          <Loader2 className="w-8 h-8 animate-spin text-[#0038FF]" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            LOADING HIGH RESOLUTION // 加载高保真原图...
          </span>
        </div>
      )}

      {/* Error Fallback */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 space-y-3 z-10 p-6 text-center">
          <AlertCircle className="w-10 h-10 text-red-500" />
          <p className="font-sans text-sm text-zinc-300 font-bold">原图加载失败</p>
          <p className="font-mono text-xs text-zinc-500 max-w-md break-all">{src}</p>
          <button
            onClick={() => {
              setHasError(false);
              setIsLoading(true);
            }}
            className="px-4 py-2 bg-[#0038FF] text-white text-xs font-mono rounded-full hover:bg-blue-600 transition-colors mt-2"
          >
            RETRY / 重试
          </button>
        </div>
      )}

      {/* Pure Image Container - Original Natural Aspect Ratio */}
      <div
        className="relative flex items-center justify-center pointer-events-none"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0px) scale(${scale})`,
          transformOrigin: 'center center',
          transition: isDragging ? 'none' : 'transform 100ms ease-out',
        }}
      >
        <img
          src={src}
          alt={alt || 'Image Detail'}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          onDoubleClick={handleDoubleClick}
          className={`max-w-[90vw] max-h-[85vh] w-auto h-auto object-contain rounded-xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] border border-white/10 select-none pointer-events-auto transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          draggable={false}
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
