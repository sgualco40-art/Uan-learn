interface ParameterSliderProps {
  label: string;
  symbol: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (v: number) => void;
}

export function ParameterSlider({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit = '',
  onChange,
}: ParameterSliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-400">
          {label}{' '}
          <span className="font-mono text-accent-cyan">{symbol}</span>
        </span>
        <span className="font-mono text-zinc-200">
          {value.toFixed(step < 1 ? 2 : 0)}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-accent-cyan"
      />
    </div>
  );
}
