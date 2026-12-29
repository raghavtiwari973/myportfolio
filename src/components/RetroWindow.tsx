import React, { useState, useRef, useEffect } from 'react';
import { Minus, Square, X } from 'lucide-react';

interface RetroWindowProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  isActive: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  initialPos: { x: number; y: number };
  onFocus: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

const RetroWindow: React.FC<RetroWindowProps> = ({
  title,
  icon,
  isActive,
  isMinimized,
  isMaximized,
  zIndex,
  initialPos,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  children,
}) => {
  const [pos, setPos] = useState(initialPos);
  const draggingRef = useRef(false);
  const offsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      const nextX = Math.max(0, Math.min(window.innerWidth - 220, e.clientX - offsetRef.current.x));
      const nextY = Math.max(28, Math.min(window.innerHeight - 100, e.clientY - offsetRef.current.y));
      setPos({ x: nextX, y: nextY });
    };

    const handleMouseUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (isMinimized) return null;

  const startDrag = (e: React.MouseEvent) => {
    if (isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    draggingRef.current = true;
    offsetRef.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
  };

  const windowStyle: React.CSSProperties = isMaximized
    ? {
        position: 'fixed',
        top: '28px',
        left: 0,
        right: 0,
        bottom: '78px',
        zIndex,
      }
    : {
        position: 'fixed',
        top: Math.max(36, pos.y),
        left: pos.x,
        width: 'min(92vw, 980px)',
        height: 'min(75vh, 660px)',
        zIndex,
      };

  return (
    <div
      style={windowStyle}
      onMouseDown={onFocus}
      className={`flex flex-col rounded-2xl overflow-hidden bg-[#181b20]/95 backdrop-blur-2xl border ${
        isActive ? 'border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.65)]' : 'border-white/10 shadow-xl'
      } select-none transition-shadow duration-200`}
    >
      {/* Apple macOS Title Bar */}
      <div
        onMouseDown={startDrag}
        onDoubleClick={onMaximize}
        className={`relative flex items-center justify-between px-4 py-2.5 cursor-move shrink-0 border-b ${
          isActive
            ? 'bg-[#22262e]/95 text-[#e6edf3] border-white/10'
            : 'bg-[#1a1d23]/95 text-[#8b949e] border-white/5'
        }`}
      >
        {/* Traffic Lights */}
        <div className="flex items-center gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close"
            title="Close"
            className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]/90 hover:bg-[#ff5f56] border border-black/20 flex items-center justify-center group"
          >
            <X className="w-2 h-2 text-black/70 opacity-0 group-hover:opacity-100" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            aria-label="Minimize"
            title="Minimize"
            className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]/90 hover:bg-[#ffbd2e] border border-black/20 flex items-center justify-center group"
          >
            <Minus className="w-2 h-2 text-black/70 opacity-0 group-hover:opacity-100" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMaximize();
            }}
            aria-label={isMaximized ? 'Restore' : 'Fullscreen'}
            title={isMaximized ? 'Restore' : 'Fullscreen'}
            className="w-3.5 h-3.5 rounded-full bg-[#27c93f]/90 hover:bg-[#27c93f] border border-black/20 flex items-center justify-center group"
          >
            <Square className="w-1.5 h-1.5 text-black/70 opacity-0 group-hover:opacity-100" />
          </button>
        </div>

        {/* Centered Title */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="shrink-0">{icon}</span>
            <span className="text-xs sm:text-sm font-medium truncate">{title}</span>
          </div>
        </div>

        <div className="w-12 shrink-0" />
      </div>

      {/* Soft Eye-Friendly Content Viewport */}
      <div className="flex-1 bg-[#14171c] text-[#e6edf3] overflow-y-auto overflow-x-hidden select-text">
        {children}
      </div>
    </div>
  );
};

export default RetroWindow;
