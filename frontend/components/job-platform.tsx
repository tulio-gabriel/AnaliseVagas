"use client";

import { OpportunitiesView } from "@/components/opportunities-view";
import { PreferencesView } from "@/components/preferences-view";
import { updatePlatformState, usePlatformState } from "@/lib/platform-state";

export function JobPlatform() {
  const state = usePlatformState();

  if (state.stage === "preferences") {
    return (
      <PreferencesView
        initialPreferences={state.preferences}
        onSave={(preferences) =>
          updatePlatformState((current) => ({
            ...current,
            preferences,
            stage: "opportunities",
          }))
        }
      />
    );
  }

  return (
    <OpportunitiesView
      preferences={state.preferences}
      savedIds={state.savedIds}
      appliedIds={state.appliedIds}
      onToggleSave={(id) =>
        updatePlatformState((current) => ({
          ...current,
          savedIds: current.savedIds.includes(id)
            ? current.savedIds.filter((savedId) => savedId !== id)
            : [...current.savedIds, id],
        }))
      }
      onApply={(id) =>
        updatePlatformState((current) => ({
          ...current,
          appliedIds: current.appliedIds.includes(id)
            ? current.appliedIds
            : [...current.appliedIds, id],
        }))
      }
      onEditPreferences={() =>
        updatePlatformState((current) => ({ ...current, stage: "preferences" }))
      }
    />
  );
}
