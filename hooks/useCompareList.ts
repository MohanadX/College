"use client";

import { useCallback, useSyncExternalStore } from "react";

const COMPARE_STORAGE_KEY = "college_compare_ids";
const MAX_COMPARE_IDS = 3;
const compareListEvent = "college-compare-list-change";
const emptySelectedIds: string[] = [];

let cachedStorageValue: string | null = null;
let cachedSelectedIds: string[] = emptySelectedIds;

function normalizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return Array.from(
    new Set(
      value
        .filter((id): id is string => typeof id === "string")
        .map((id) => id.trim())
        .filter(Boolean),
    ),
  ).slice(0, MAX_COMPARE_IDS);
}

function parseSelectedIds(value: string | null): string[] {
  try {
    return normalizeIds(JSON.parse(value ?? "[]"));
  } catch {
    return [];
  }
}

function readSelectedIds(): string[] {
  if (typeof window === "undefined") return emptySelectedIds;

  const storageValue = window.localStorage.getItem(COMPARE_STORAGE_KEY);
  if (storageValue === cachedStorageValue) {
    return cachedSelectedIds;
  }

  cachedStorageValue = storageValue;
  cachedSelectedIds = parseSelectedIds(storageValue);

  return cachedSelectedIds;
}

function subscribeToSelectedIds(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(compareListEvent, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(compareListEvent, onStoreChange);
  };
}

function writeSelectedIds(ids: string[]) {
  window.localStorage.setItem(
    COMPARE_STORAGE_KEY,
    JSON.stringify(normalizeIds(ids)),
  );
  window.dispatchEvent(new Event(compareListEvent));
}

export function useCompareList() {
  const selectedIds = useSyncExternalStore(
    subscribeToSelectedIds,
    readSelectedIds, // client snapshot (will be passed to subscribeToSelectedIds)
    () => emptySelectedIds, // server snapshot
  );

  const toggleCollege = useCallback((id: string) => {
    const normalizedId = id.trim();
    if (!normalizedId) return;

    const currentIds = readSelectedIds();
    const nextIds = currentIds.includes(normalizedId)
      ? currentIds.filter((selectedId) => selectedId !== normalizedId)
      : normalizeIds([...currentIds, normalizedId]);

    writeSelectedIds(nextIds);
  }, []);

  const clearAll = useCallback(() => {
    writeSelectedIds([]);
  }, []);

  return {
    selectedIds,
    toggleCollege,
    clearAll,
    maxSelectedIds: MAX_COMPARE_IDS,
    isLoaded: true,
  };
}
