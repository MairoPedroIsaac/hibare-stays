'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

// On-brand replacements for the browser's own "localhost says…" boxes:
// a confirm dialog (useConfirm) and small toast messages (useToast).

type ConfirmOptions = { title: string; body?: string; confirmLabel?: string; cancelLabel?: string; danger?: boolean };
type Toast = { id: number; text: string; tone: 'ok' | 'error' };

type FeedbackApi = {
  confirm: (o: ConfirmOptions) => Promise<boolean>;
  toast: (text: string, tone?: Toast['tone']) => void;
};

const FeedbackContext = createContext<FeedbackApi | null>(null);

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [ask, setAsk] = useState<(ConfirmOptions & { resolve: (v: boolean) => void }) | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const confirm = useCallback((o: ConfirmOptions) => new Promise<boolean>((resolve) => setAsk({ ...o, resolve })), []);
  const toast = useCallback((text: string, tone: Toast['tone'] = 'ok') => {
    const id = nextId.current++;
    setToasts((t) => [...t.slice(-2), { id, text, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), tone === 'error' ? 6000 : 3500);
  }, []);
  const api = useMemo(() => ({ confirm, toast }), [confirm, toast]);

  const answer = (v: boolean) => {
    ask?.resolve(v);
    setAsk(null);
  };

  return (
    <FeedbackContext.Provider value={api}>
      {children}
      {ask && <ConfirmDialog {...ask} onAnswer={answer} />}
      <div aria-live="polite" style={{ position: 'fixed', left: '50%', bottom: 24, transform: 'translateX(-50%)', zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 'min(92vw, 420px)', pointerEvents: 'none' }}>
        {toasts.map((t) => (
          <div key={t.id} role={t.tone === 'error' ? 'alert' : 'status'} className="hb-toast" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', boxSizing: 'border-box', padding: '14px 18px', borderRadius: 16, background: '#162A1E', color: '#F5EADC', boxShadow: '0 14px 40px rgba(15,30,21,0.28)', fontSize: 15, fontWeight: 600, borderLeft: `4px solid ${t.tone === 'error' ? '#D9785A' : '#C8A96B'}` }}>
            <span aria-hidden="true" style={{ color: t.tone === 'error' ? '#F2B8A0' : '#E6C27A', fontSize: 16 }}>{t.tone === 'error' ? '!' : '✓'}</span>
            {t.text}
          </div>
        ))}
      </div>
    </FeedbackContext.Provider>
  );
}

function ConfirmDialog({ title, body, confirmLabel = 'Yes, go ahead', cancelLabel = 'Cancel', danger, onAnswer }: ConfirmOptions & { onAnswer: (v: boolean) => void }) {
  const okRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    okRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onAnswer(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onAnswer]);

  return (
    <div onClick={() => onAnswer(false)} style={{ position: 'fixed', inset: 0, zIndex: 210, background: 'rgba(10,20,14,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div role="alertdialog" aria-modal="true" aria-labelledby="hb-confirm-title" onClick={(e) => e.stopPropagation()} className="hb-dialog" style={{ width: 'min(100%, 440px)', boxSizing: 'border-box', background: '#FFFCF6', borderRadius: 24, padding: 'clamp(22px,4vw,30px)', boxShadow: '0 24px 60px rgba(10,20,14,0.35)', color: '#17211A' }}>
        <h2 id="hb-confirm-title" style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 30, lineHeight: 1.05, fontWeight: 600, color: '#162A1E' }}>{title}</h2>
        {body && <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.55, color: '#5B6258' }}>{body}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 10, marginTop: 24 }}>
          <button type="button" onClick={() => onAnswer(false)} style={{ minHeight: 44, padding: '0 18px', borderRadius: 999, border: '1.5px solid #D9CDB4', background: 'transparent', color: '#162A1E', font: 'inherit', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>{cancelLabel}</button>
          <button ref={okRef} type="button" onClick={() => onAnswer(true)} style={{ minHeight: 44, padding: '0 20px', borderRadius: 999, border: 0, background: danger ? '#9A3B24' : '#162A1E', color: '#FFFCF6', font: 'inherit', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

export function useFeedback(): FeedbackApi {
  const ctx = useContext(FeedbackContext);
  if (!ctx) throw new Error('useFeedback must be used inside <FeedbackProvider>');
  return ctx;
}
