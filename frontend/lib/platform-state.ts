import { useSyncExternalStore } from "react";
import { DEFAULT_PREFERENCES, type Preferences } from "@/lib/jobs";

export type Stage = "preferences" | "opportunities";

export interface PersistedState {
  stage: Stage;
  preferences: Preferences;
  savedIds: string[];
  appliedIds: string[];
}

const STORAGE_KEY = "vagascore-state-v2";

const SERVER_STATE: PersistedState = {
  stage: "preferences",
  preferences: DEFAULT_PREFERENCES,
  savedIds: [],
  appliedIds: [],
};

let clientState: PersistedState | null = null;
const listeners = new Set<() => void>();

function parseStored(raw: string): PersistedState | null {
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const preferences =
      parsed.preferences &&
      Array.isArray(parsed.preferences.categories) &&
      Array.isArray(parsed.preferences.workModels) &&
      Array.isArray(parsed.preferences.seniorities) &&
      Array.isArray(parsed.preferences.skills) &&
      typeof parsed.preferences.location === "string" &&
      typeof parsed.preferences.minSalary === "number" &&
      typeof parsed.preferences.minScore === "number"
        ? parsed.preferences
        : DEFAULT_PREFERENCES;

    return {
      stage: parsed.stage === "opportunities" ? "opportunities" : "preferences",
      preferences,
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      appliedIds: Array.isArray(parsed.appliedIds) ? parsed.appliedIds : [],
    };
  } catch {
    return null;
  }
}

function getSnapshot(): PersistedState {
  if (typeof window === "undefined") return SERVER_STATE;
  if (clientState) return clientState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    clientState = raw ? (parseStored(raw) ?? SERVER_STATE) : SERVER_STATE;
  } catch {
    clientState = SERVER_STATE;
  }
  return clientState;
}

function getServerSnapshot(): PersistedState {
  return SERVER_STATE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    clientState = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function updatePlatformState(
  updater: (current: PersistedState) => PersistedState
) {
  if (typeof window === "undefined") return;
  const next = updater(getSnapshot());
  clientState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  listeners.forEach((listener) => listener());
}

export function usePlatformState(): PersistedState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
