'use client';

import { CheckCircle2, X } from 'lucide-react';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

interface ToastProps {
  visible: boolean;
  message: string;
  onClose: () => void;
}

export function Toast({ visible, message, onClose }: ToastProps) {
  const toastRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = toastRef.current;
      if (!el || !visible) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });

      return () => mm.revert();
    },
    { dependencies: [visible], scope: toastRef }
  );

  if (!visible) return null;

  return (
    <div className="no-print pointer-events-none fixed right-4 bottom-4 z-1060 p-1">
      <div
        ref={toastRef}
        role="status"
        aria-live="polite"
        className="pointer-events-auto flex items-center gap-3 rounded-xl border border-accent/40 bg-bg-secondary px-4 py-3 text-sm text-text-primary shadow-2xl"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
        <span>{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="ml-1 cursor-pointer text-text-secondary transition hover:text-text-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
