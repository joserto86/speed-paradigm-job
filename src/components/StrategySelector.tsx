import { STRATEGIES, type Strategy } from "@/types/url";

const labels: Record<Strategy, { title: string; detail: string }> = {
  alphanumeric: { title: "Alfanumérica", detail: "Letras y números" },
  alphabetic: { title: "Alfabética", detail: "Solo letras" },
  numeric: { title: "Numérica", detail: "Solo números" },
};

export function StrategySelector({
  value,
  onChange,
}: {
  value: Strategy;
  onChange: (value: Strategy) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-bold text-slate-800">
        Estrategia de generación
      </legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {STRATEGIES.map((strategy) => (
          <label
            key={strategy}
            className={`cursor-pointer rounded-xl border p-3 transition ${
              value === strategy
                ? "border-sky-500 bg-sky-50 ring-2 ring-sky-100"
                : "border-slate-200 bg-white hover:border-sky-300"
            }`}
          >
            <input
              className="sr-only"
              type="radio"
              name="strategy"
              value={strategy}
              checked={value === strategy}
              onChange={() => onChange(strategy)}
            />
            <span className="block text-sm font-bold text-slate-800">
              {labels[strategy].title}
            </span>
            <span className="text-xs text-slate-500">
              {labels[strategy].detail}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
