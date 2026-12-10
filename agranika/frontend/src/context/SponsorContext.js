import React, { createContext, useState, useContext, useEffect, useCallback } from "react";
import { adminApi } from "../api/adminApi";

export const SponsorContext = createContext(null);

const STORAGE_KEY = "lumina_unsponsored_count";
const DEFAULT_UNSPONSORED = 20;

export const SponsorProvider = ({ children }) => {
  const [unsponsored, setUnsponsored] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed) && parsed >= 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return DEFAULT_UNSPONSORED;
  });

  const [isSyncing, setIsSyncing] = useState(false);

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, unsponsored.toString());
    } catch (e) {
      console.warn("Failed to persist unsponsored count to localStorage", e);
    }
  }, [unsponsored]);

  // Atomic decrement with strict underflow bounds
  const decrementUnsponsored = useCallback((count = 1) => {
    const val = Number(count) || 1;
    setUnsponsored((prev) => Math.max(0, prev - val));
  }, []);

  // Atomic increment with overflow support
  const incrementUnsponsored = useCallback((count = 1) => {
    const val = Number(count) || 1;
    setUnsponsored((prev) => prev + val);
  }, []);

  // Explicit setter
  const setUnsponsoredCount = useCallback((count) => {
    const parsed = parseInt(count, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      setUnsponsored(parsed);
    }
  }, []);

  // Asynchronous reconciliation with MongoDB ledger if authorized
  const syncWithServer = useCallback(async () => {
    const token = localStorage.getItem("token") || localStorage.getItem("lumina_token");
    if (!token) return;

    setIsSyncing(true);
    try {
      const data = await adminApi.getStats();
      if (data && data.stats) {
        const total = Number(data.stats.totalChildren) || DEFAULT_UNSPONSORED;
        const sponsored = Number(data.stats.sponsoredChildrenCount) || 0;
        const calculatedRemaining = Math.max(0, total - sponsored);
        setUnsponsored(calculatedRemaining);
      }
    } catch {
      // Silently keep current local state if stats are inaccessible (non-admin or offline)
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Attempt initial sync on load
  useEffect(() => {
    syncWithServer();
  }, [syncWithServer]);

  const value = {
    unsponsored,
    setUnsponsored: setUnsponsoredCount,
    decrementUnsponsored,
    incrementUnsponsored,
    syncWithServer,
    isSyncing,
  };

  return (
    <SponsorContext.Provider value={value}>
      {children}
    </SponsorContext.Provider>
  );
};

export const useSponsorContext = () => {
  const context = useContext(SponsorContext);
  if (!context) {
    throw new Error("useSponsorContext must be used within a SponsorProvider");
  }
  return context;
};
