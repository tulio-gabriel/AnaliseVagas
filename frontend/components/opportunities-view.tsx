"use client";

import { useMemo, useState } from "react";
import {
  BookmarkIcon,
  BriefcaseIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  DollarIcon,
  MapPinIcon,
  SearchIcon,
  SlidersIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/icons";
import { ScoreBadge, ScoreBreakdown, ScoreMeter } from "@/components/score";
import {
  JOBS,
  WORK_MODELS,
  formatPosted,
  formatSalary,
  formatScore,
  scoreJob,
  scoreTone,
  type Job,
  type JobScore,
  type Preferences,
  type WorkModel,
} from "@/lib/jobs";

type SortOption = "match" | "salary" | "recent";

export function OpportunitiesView({
  preferences,
  savedIds,
  appliedIds,
  onToggleSave,
  onApply,
  onEditPreferences,
}: {
  preferences: Preferences;
  savedIds: string[];
  appliedIds: string[];
  onToggleSave: (id: string) => void;
  onApply: (id: string) => void;
  onEditPreferences: () => void;
}) {
  const [query, setQuery] = useState("");
  const [workModel, setWorkModel] = useState<WorkModel | "Todos">("Todos");
  const [minScore, setMinScore] = useState<number>(preferences.minScore);
  const [sort, setSort] = useState<SortOption>("match");
  const [savedOnly, setSavedOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const ranked = useMemo(
    () =>
      JOBS.map((job) => ({ job, score: scoreJob(job, preferences) })).sort(
        (a, b) => b.score.total - a.score.total
      ),
    [preferences]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("pt-BR");
    const result = ranked.filter(({ job, score }) => {
      if (score.total < minScore) return false;
      if (workModel !== "Todos" && job.workModel !== workModel) return false;
      if (savedOnly && !savedIds.includes(job.id)) return false;
      if (!term) return true;
      return [
        job.title,
        job.company,
        job.category,
        job.location,
        job.workModel,
        job.seniority,
        ...job.skills,
      ]
        .join(" ")
        .toLocaleLowerCase("pt-BR")
        .includes(term);
    });

    if (sort === "salary") {
      return [...result].sort((a, b) => b.job.salaryMax - a.job.salaryMax);
    }
    if (sort === "recent") {
      return [...result].sort(
        (a, b) => a.job.postedDaysAgo - b.job.postedDaysAgo
      );
    }
    return result;
  }, [ranked, query, workModel, minScore, sort, savedOnly, savedIds]);

  const topScore = ranked[0]?.score.total ?? 0;
  const strongMatches = ranked.filter((item) => item.score.total >= 8).length;

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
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
              Etapa 2 de 2 · Oportunidades
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onEditPreferences}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
        >
          <SlidersIcon className="h-4 w-4" />
          Editar preferências
        </button>
      </header>

      <div className="mt-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-900 p-7 text-white shadow-xl shadow-indigo-950/10 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-100">
              <SparklesIcon className="h-3.5 w-3.5" />
              Classificadas para o seu perfil
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Suas oportunidades de emprego
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100/90">
              Cada vaga recebe uma nota de 0 a 10 com base nas suas habilidades,
              área, modelo de trabalho, senioridade, localização e meta salarial.
              Abra uma vaga para ver o detalhamento completo.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">
              <p className="text-2xl font-bold tabular-nums">
                {formatScore(topScore)}
                <span className="text-xs font-medium text-indigo-200"> /10</span>
              </p>
              <p className="mt-0.5 text-xs text-indigo-200">Melhor nota</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">
              <p className="text-2xl font-bold tabular-nums">{strongMatches}</p>
              <p className="mt-0.5 text-xs text-indigo-200">Nota 8+</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar cargo, empresa ou habilidade..."
              aria-label="Buscar oportunidades"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <select
            value={workModel}
            onChange={(event) =>
              setWorkModel(event.target.value as WorkModel | "Todos")
            }
            aria-label="Filtrar por modelo de trabalho"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="Todos">Todos os modelos</option>
            {WORK_MODELS.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
            <label htmlFor="score-filter" className="text-xs font-medium text-slate-500">
              Nota
            </label>
            <select
              id="score-filter"
              value={minScore}
              onChange={(event) => setMinScore(Number(event.target.value))}
              className="bg-transparent text-sm font-medium text-slate-800 outline-none"
            >
              <option value={0}>Todas (0+)</option>
              <option value={4}>4+ / 10</option>
              <option value={6}>6+ / 10</option>
              <option value={8}>8+ / 10</option>
            </select>
          </div>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            aria-label="Ordenar oportunidades"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="match">Ordenar: melhor classificação</option>
            <option value="salary">Ordenar: maior salário</option>
            <option value="recent">Ordenar: mais recentes</option>
          </select>

          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly((current) => !current)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
              savedOnly
                ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
            }`}
          >
            <BookmarkIcon className="h-4 w-4" filled={savedOnly} />
            Salvas ({savedIds.length})
          </button>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Exibindo <span className="font-semibold text-slate-900">{filtered.length}</span>{" "}
          de {JOBS.length} oportunidades
        </p>
        <p className="hidden text-xs text-slate-400 sm:block">
          Ordenado por{" "}
          {sort === "match"
            ? "classificação"
            : sort === "salary"
              ? "salário"
              : "recentidade"}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <SearchIcon className="mx-auto h-8 w-8 text-slate-300" />
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Nenhuma vaga corresponde a esses filtros
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Tente reduzir a nota mínima ou limpar a busca.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setWorkModel("Todos");
              setMinScore(0);
              setSavedOnly(false);
            }}
            className="mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {filtered.map(({ job, score }) => (
            <JobCard
              key={job.id}
              job={job}
              score={score}
              preferences={preferences}
              expanded={expandedId === job.id}
              saved={savedIds.includes(job.id)}
              applied={appliedIds.includes(job.id)}
              onToggleExpand={() =>
                setExpandedId((current) =>
                  current === job.id ? null : job.id
                )
              }
              onToggleSave={() => onToggleSave(job.id)}
              onApply={() => onApply(job.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function JobCard({
  job,
  score,
  preferences,
  expanded,
  saved,
  applied,
  onToggleExpand,
  onToggleSave,
  onApply,
}: {
  job: Job;
  score: JobScore;
  preferences: Preferences;
  expanded: boolean;
  saved: boolean;
  applied: boolean;
  onToggleExpand: () => void;
  onToggleSave: () => void;
  onApply: () => void;
}) {
  const tone = scoreTone(score.total);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-1 gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white ${job.companyColor}`}
            >
              {job.companyInitials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                  {job.title}
                </h2>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  {job.seniority}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-slate-600">
                {job.company}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseIcon className="h-3.5 w-3.5" />
                  {job.workModel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <DollarIcon className="h-3.5 w-3.5" />
                  {formatSalary(job.salaryMin)} – {formatSalary(job.salaryMax)} / mês
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {formatPosted(job.postedDaysAgo)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UsersIcon className="h-3.5 w-3.5" />
                  {job.applicants} candidatos
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <ScoreBadge score={score.total} />
            <span className={`text-xs font-semibold ${tone.text}`}>
              {score.label}
            </span>
          </div>
        </div>

        <p className="mt-4 max-w-4xl text-sm leading-6 text-slate-600">
          {job.summary}
        </p>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-400">
            <span>Classificação de compatibilidade</span>
            <span className="tabular-nums">{formatScore(score.total)} / 10</span>
          </div>
          <ScoreMeter score={score.total} />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {job.skills.map((skill) => {
            const matches = preferences.skills.includes(skill);
            return (
              <span
                key={skill}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  matches
                    ? "bg-indigo-50 text-indigo-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {skill}
                {matches && <CheckIcon className="ml-1 inline h-3 w-3" />}
              </span>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            {expanded ? "Ocultar detalhes" : "Ver detalhes e nota"}
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          <div className="flex-1" />

          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={saved}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
              saved
                ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
            }`}
          >
            <BookmarkIcon className="h-4 w-4" filled={saved} />
            {saved ? "Salva" : "Salvar"}
          </button>

          <button
            type="button"
            onClick={onApply}
            disabled={applied}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              applied
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
            }`}
          >
            {applied ? (
              <>
                <CheckIcon className="h-4 w-4" />
                Candidatura enviada
              </>
            ) : (
              "Candidatar-se"
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="space-y-5 border-t border-slate-200 bg-slate-50/60 p-5 sm:p-6">
          <ScoreBreakdown score={score} />
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                O que você vai fazer
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-6 text-slate-600">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Benefícios</h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {job.benefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                  >
                    <CheckIcon className="h-3 w-3 text-emerald-600" />
                    {benefit}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Área: <span className="font-medium text-slate-700">{job.category}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
