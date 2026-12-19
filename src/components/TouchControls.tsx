/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowBigUp, Sword, Sparkles, Wind } from 'lucide-react';

/**
 * On-screen touch controls for mobile players.
 *
 * The game engine listens to window keydown/keyup events and reads `e.code`,
 * so each button simply dispatches the matching synthetic keyboard events.
 * Rendered only on touch-capable devices and only while playing (App controls
 * mounting). Buttons sit in a fixed bottom band that stays clear of the
 * WhatsApp contact pill (bottom-right corner) and of the HUD tempo chip
 * (bottom-left corner).
 */

const fireKey = (type: 'keydown' | 'keyup', code: string) => {
  window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true }));
};

interface PadButtonProps {
  code: string;
  label: string;
  children: React.ReactNode;
}

const PadButton: React.FC<PadButtonProps> = ({ code, label, children }) => {
  const [active, setActive] = useState(false);

  const press = (e: React.PointerEvent) => {
    e.preventDefault();
    if (!active) {
      setActive(true);
      fireKey('keydown', code);
    }
  };

  const release = (e: React.PointerEvent) => {
    e.preventDefault();
    if (active) {
      setActive(false);
      fireKey('keyup', code);
    }
  };

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`touch-none select-none flex flex-col items-center justify-center gap-0.5 w-14 h-14 rounded-full border backdrop-blur-sm transition-colors ${
        active
          ? 'bg-cyan-400/40 border-cyan-300 text-white'
          : 'bg-slate-950/60 border-slate-600/70 text-cyan-200'
      }`}
      onPointerDown={press}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
      <span className="text-[8px] font-bold uppercase tracking-wide leading-none">{label}</span>
    </button>
  );
};

export const TouchControls: React.FC = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(coarse || 'ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  if (!isTouch) return null;

  return (
    <div className="fixed inset-x-0 bottom-24 z-30 flex items-end justify-between px-3 pointer-events-none">
      {/* Movement cluster (bottom-left, above the tempo chip) */}
      <div className="flex gap-2.5 pointer-events-auto">
        <PadButton code="ArrowLeft" label="Esquerda">
          <ChevronLeft className="w-6 h-6" />
        </PadButton>
        <PadButton code="ArrowRight" label="Direita">
          <ChevronRight className="w-6 h-6" />
        </PadButton>
      </div>

      {/* Action cluster (bottom-right, above the WhatsApp pill) */}
      <div className="flex gap-2.5 pointer-events-auto">
        <PadButton code="KeyL" label="Esquiva">
          <Wind className="w-5 h-5" />
        </PadButton>
        <PadButton code="KeyK" label="Magia">
          <Sparkles className="w-5 h-5" />
        </PadButton>
        <PadButton code="KeyJ" label="Ataque">
          <Sword className="w-5 h-5" />
        </PadButton>
        <PadButton code="Space" label="Pular">
          <ArrowBigUp className="w-6 h-6" />
        </PadButton>
      </div>
    </div>
  );
};
