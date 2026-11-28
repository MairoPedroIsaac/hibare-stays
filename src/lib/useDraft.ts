'use client';

import { useEffect, useRef } from 'react';

// Keeps what a visitor types in a form, in their own browser only (localStorage),
// so a refresh or leaving the page doesn't lose it. Name and WhatsApp number are
// also shared between forms, so they are typed once for the whole site.
const CONTACT_KEY = 'hibare:contact';

function read(key: string): Record<string, unknown> | null {
  try {
    const raw = window.localStorage.getItem(key);
    const v = raw ? JSON.parse(raw) : null;
    return v && typeof v === 'object' ? v : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or storage full: the form still works, it just won't remember.
  }
}

/** Forgets a form's saved typing (call after it was sent). Name and number are kept for next time. */
export function clearDraft(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {}
}

/**
 * Restores a saved draft once the page has loaded, then saves every change.
 * `apply` receives only fields that exist in `value` with the same type.
 * Saving pauses while `enabled` is false (e.g. after the form was sent).
 */
export function useDraft<T extends Record<string, unknown>>(key: string, value: T, apply: (saved: Partial<T>) => void, enabled = true) {
  const restored = useRef(false);
  const justRestored = useRef(false);
  const applyRef = useRef(apply);
  const valueRef = useRef(value);
  useEffect(() => {
    applyRef.current = apply;
    valueRef.current = value;
  });

  useEffect(() => {
    const saved = { ...read(CONTACT_KEY), ...read(key) };
    const shape = valueRef.current;
    const picked: Partial<T> = {};
    for (const k of Object.keys(shape) as (keyof T)[]) {
      const v = saved[k as string];
      if (v !== undefined && v !== null && typeof v === typeof shape[k]) picked[k] = v as T[keyof T];
    }
    if (Object.keys(picked).length) applyRef.current(picked);
    restored.current = true;
    justRestored.current = true;
  }, [key]);

  const json = JSON.stringify(value);
  useEffect(() => {
    // Skip the render that happens before the restored values arrive.
    if (!restored.current || !enabled) return;
    if (justRestored.current) { justRestored.current = false; return; }
    write(key, JSON.parse(json));
    const { name, phone } = JSON.parse(json) as { name?: unknown; phone?: unknown };
    if (typeof name === 'string' || typeof phone === 'string') {
      const contact = read(CONTACT_KEY) ?? {};
      if (typeof name === 'string' && name.trim()) contact.name = name;
      if (typeof phone === 'string' && phone.trim()) contact.phone = phone;
      write(CONTACT_KEY, contact);
    }
  }, [key, json, enabled]);
}
