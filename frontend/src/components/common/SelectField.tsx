"use client";

/**
 * SelectField - Сонголтын талбар (Улирал, Анги зэрэг)
 * Давтагдах бус компонент
 */

interface SelectFieldProps {
  id: string;
  label: string;
  itemLabel: string;
  count: number;
  value: number;
  onChange: (value: number) => void;
}

export function SelectField({ id, label, itemLabel, count, value, onChange }: SelectFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-xs font-semibold text-slate-300"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm font-semibold text-white focus:border-accent focus:outline-none"
      >
        {Array.from({ length: count }, (_, i) => i + 1).map((num) => (
          <option key={num} value={num}>
            {itemLabel} {num}
          </option>
        ))}
      </select>
    </div>
  );
}