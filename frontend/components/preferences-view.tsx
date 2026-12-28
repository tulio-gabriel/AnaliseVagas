"use client";

import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  SlidersIcon,
  SparklesIcon,
} from "@/components/icons";
import {
  CATEGORIES,
  DEFAULT_PREFERENCES,
  JOBS,
  LOCATIONS,
  SENIORITIES,
  SKILLS,
  WORK_MODELS,
  formatSalary,
  formatScore,
  scoreJob,
  type Preferences,
} from "@/lib/jobs";

function ChipGroup<T extends string>({
  options,
  selected,
  onToggle,
}: {
  options: readonly T[];
  selected: T[];
  onToggle: (value: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(option)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              active
                ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
            }`}
          >
            {active && <CheckIcon className="h-3.5 w-3.5" />}
            {option}
          </button>
        );
      })}
    </div>
  );
}

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function PreferencesView({
  initialPreferences,
  onSave,
}: {
  initialPreferences: Preferences;
  onSave: (preferences: Preferences) => void;
}) {
  const [draft, setDraft] = useState<Preferences>(initialPreferences);
  const [error, setError] = useState("");

  const matchingCount = useMemo(
    () =>
      JOBS.filter((job) => scoreJob(job, draft).total >= draft.minScore).length,
    [draft]
  );

  function handleSave() {
    if (draft.categories.length === 0) {
      setError("Selecione pelo menos uma área de interesse.");
      return;
    }
    if (draft.workModels.length === 0) {
      setError("Selecione pelo menos um modelo de trabalho.");
      return;
    }
    if (draft.seniorities.length === 0) {
      setError("Selecione pelo menos um nível de senioridade.");
      return;
    }
    setError("");
    onSave(draft);
  }

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BriefcaseIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-900">
              Vaga<span className="text-indigo-600">Score</span>
            </p>
            <p className="text-xs text-slate-500">
              Etapa 1 de 2 · Preferências
            </p>
          </div>
        </div>
      </header>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <SlidersIcon className="h-3.5 w-3.5" />
            Personalize sua classificação
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Escolha suas preferências
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Cada vaga recebe uma nota de 0 a 10 conforme suas habilidades, área,
            modelo de trabalho, senioridade, localização e pretensão salarial.
            Você pode ajustar tudo a qualquer momento.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDraft(DEFAULT_PREFERENCES);
            setError("");
          }}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          Restaurar padrões
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Áreas de interesse
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Escolha as áreas em que deseja atuar.
            </p>
            <div className="mt-4">
              <ChipGroup
                options={CATEGORIES}
                selected={draft.categories}
                onToggle={(value) =>
                  setDraft((current) => ({
                    ...current,
                    categories: toggleValue(current.categories, value),
                  }))
                }
              />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Suas habilidades
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Quanto mais habilidades você adicionar, mais precisa será a nota de
              0 a 10.
            </p>
            <div className="mt-4">
              <ChipGroup
                options={SKILLS}
                selected={draft.skills}
                onToggle={(value) =>
                  setDraft((current) => ({
                    ...current,
                    skills: toggleValue(current.skills, value),
                  }))
                }
              />
            </div>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">
                Modelo de trabalho
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Como você prefere trabalhar?
              </p>
              <div className="mt-4">
                <ChipGroup
                  options={WORK_MODELS}
                  selected={draft.workModels}
                  onToggle={(value) =>
                    setDraft((current) => ({
                      ...current,
                      workModels: toggleValue(current.workModels, value),
                    }))
                  }
                />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">
                Nível de senioridade
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Selecione um ou mais níveis.
              </p>
              <div className="mt-4">
                <ChipGroup
                  options={SENIORITIES}
                  selected={draft.seniorities}
                  onToggle={(value) =>
                    setDraft((current) => ({
                      ...current,
                      seniorities: toggleValue(current.seniorities, value),
                    }))
                  }
                />
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Localização preferida
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  Vagas remotas ainda entram na lista com nota parcial.
                </p>
                <select
                  id="location"
                  value={draft.location}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      location: event.target.value,
                    }))
                  }
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                >
                  {LOCATIONS.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="min-salary"
                    className="text-sm font-semibold text-slate-900"
                  >
                    Salário mínimo mensal
                  </label>
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-sm font-semibold text-indigo-700 tabular-nums">
                    {formatSalary(draft.minSalary)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Usado para avaliar a compatibilidade salarial.
                </p>
                <input
                  id="min-salary"
                  type="range"
                  min={0}
                  max={12000}
                  step={500}
                  value={draft.minSalary}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      minSalary: Number(event.target.value),
                    }))
                  }
                  className="mt-4 w-full accent-indigo-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Qualquer valor</span>
                  <span>{formatSalary(12000)}+</span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-6">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="min-score"
                  className="text-sm font-semibold text-slate-900"
                >
                  Nota mínima para exibir
                </label>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-800 tabular-nums">
                  {formatScore(draft.minScore)} / 10
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Oculta vagas com classificação abaixo deste valor.
              </p>
              <input
                id="min-score"
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={draft.minScore}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    minScore: Number(event.target.value),
                  }))
                }
                className="mt-4 w-full accent-indigo-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>0 · Mostrar todas</span>
                <span>10 · Somente correspondência perfeita</span>
              </div>
            </div>
          </section>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700"
            >
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
            >
              Salvar e ver oportunidades
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/80 to-white p-6">
            <div className="flex items-center gap-2 text-indigo-700">
              <SparklesIcon className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Prévia em tempo real
              </span>
            </div>
            <p className="mt-4 text-5xl font-bold tracking-tight text-slate-900 tabular-nums">
              {matchingCount}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              de {JOBS.length} vagas com nota{" "}
              <span className="font-semibold tabular-nums">
                {formatScore(draft.minScore)}
              </span>{" "}
              ou superior
            </p>

            <div className="mt-6 space-y-3 border-t border-indigo-100 pt-5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Áreas</span>
                <span className="text-right font-medium text-slate-800">
                  {draft.categories.length || "Nenhuma"}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Habilidades</span>
                <span className="text-right font-medium text-slate-800">
                  {draft.skills.length || "Nenhuma"}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Modelo</span>
                <span className="text-right font-medium text-slate-800">
                  {draft.workModels.join(", ")}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Senioridade</span>
                <span className="text-right font-medium text-slate-800">
                  {draft.seniorities.join(", ")}
                </span>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-white/80 p-3 text-xs leading-5 text-slate-500 ring-1 ring-indigo-100">
              Pesos da nota: habilidades 30%, área 20%, modelo 15%, senioridade
              15%, localização 10% e salário 10%.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
