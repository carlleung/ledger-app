"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_SETTINGS, type Settings, type Tx } from "./types";
import { uid } from "./format";

const TXS_KEY = "ledger:txs";
const SETTINGS_KEY = "ledger:settings";

interface Store {
  /** False until localStorage has been read on the client. */
  ready: boolean;
  txs: Tx[];
  settings: Settings;
  editingId: string | null;
  add: (tx: Omit<Tx, "id" | "createdAt">) => void;
  update: (tx: Tx) => void;
  remove: (id: string) => void;
  patchSettings: (patch: Partial<Settings>) => void;
  startEdit: (id: string | null) => void;
  replaceAll: (txs: Tx[]) => void;
  clearAll: () => void;
}

const StoreContext = createContext<Store | null>(null);

function loadTxs(): Tx[] {
  try {
    const raw = localStorage.getItem(TXS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t): t is Tx =>
        t &&
        typeof t.id === "string" &&
        (t.type === "income" || t.type === "expense") &&
        typeof t.amount === "number" &&
        typeof t.date === "string"
    );
  } catch {
    return [];
  }
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setTxs(loadTxs());
    setSettings(loadSettings());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(TXS_KEY, JSON.stringify(txs));
  }, [txs, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings, ready]);

  const add = useCallback((tx: Omit<Tx, "id" | "createdAt">) => {
    const full: Tx = { ...tx, id: uid(), createdAt: Date.now() };
    setTxs((prev) => [full, ...prev]);
  }, []);

  const update = useCallback((tx: Tx) => {
    setTxs((prev) => prev.map((t) => (t.id === tx.id ? tx : t)));
  }, []);

  const remove = useCallback((id: string) => {
    setTxs((prev) => prev.filter((t) => t.id !== id));
    setEditingId((cur) => (cur === id ? null : cur));
  }, []);

  const patchSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const replaceAll = useCallback((next: Tx[]) => {
    setTxs(next);
  }, []);

  const clearAll = useCallback(() => {
    setTxs([]);
    setSettings(DEFAULT_SETTINGS);
    setEditingId(null);
  }, []);

  const value = useMemo<Store>(
    () => ({
      ready,
      txs,
      settings,
      editingId,
      add,
      update,
      remove,
      patchSettings,
      startEdit: setEditingId,
      replaceAll,
      clearAll,
    }),
    [ready, txs, settings, editingId, add, update, remove, patchSettings, replaceAll, clearAll]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
