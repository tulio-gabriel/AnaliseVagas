import { formatScore, scoreTone, type JobScore } from "@/lib/jobs";

export function ScoreBadge({
  score,
  compact = false,
}: {
  score: number;
  compact?: boolean;
}) {
  const tone = scoreTone(score);
  return (
    <div
      className={`inline-flex items-baseline gap-1 rounded-xl ring-1 font-semibold tabular-nums ${tone.badge} ${
        compact ? "px-2.5 py-1 text-sm" : "px-3.5 py-2 text-lg"
      }`}
      aria-label={`Classificação ${formatScore(score)} de 10`}
    >
      <span>{formatScore(score)}</span>
      <span className="text-xs font-medium opacity-70">/10</span>
    </div>
  );
}

export function ScoreMeter({ score }: { score: number }) {
  const tone = scoreTone(score);
  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
      role="progressbar"
      aria-valuenow={score}
      aria-valuemin={0}
      aria-valuemax={10}
      aria-label="Nota de compatibilidade"
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${tone.bar}`}
        style={{ width: `${Math.max(score * 10, 2)}%` }}
      />
    </div>
  );
}

export function ScoreBreakdown({ score }: { score: JobScore }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-900">
          Detalhamento da nota
        </p>
        <span className="text-xs font-medium text-slate-500">
          Pontuação ponderada de 0 a 10
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {score.criteria.map((criterion) => {
          const tone = scoreTone(criterion.score);
          return (
            <div key={criterion.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">
                  {criterion.label}
                </span>
                <span className={`font-semibold tabular-nums ${tone.text}`}>
                  {formatScore(criterion.score)} / 10
                </span>
              </div>
              <ScoreMeter score={criterion.score} />
              <p className="text-[11px] leading-4 text-slate-500">
                {criterion.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
