'use client';

import { formatNumber, parseNumber } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface Props {
  label: string;
  value: number;
  onChange: (val: number) => void;
  suffix?: string;
  placeholder?: string;
  min?: number;
  max?: number;
}

export default function NumberInput({
  label,
  value,
  onChange,
  suffix = '원',
  placeholder = '0',
  min,
  max,
}: Props) {
  const [display, setDisplay] = useState('');

  useEffect(() => {
    setDisplay(value ? formatNumber(value) : '');
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const num = parseNumber(raw);
    if (max !== undefined && num > max) return;
    if (min !== undefined && num < min) return;
    setDisplay(num ? formatNumber(num) : '');
    onChange(num);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
      <div className="relative">
        <input
          type="text"
          inputMode="numeric"
          value={display}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full bg-[#262626] text-white px-4 py-3 rounded-lg text-sm
                     border border-transparent focus:border-[#22c55e] focus:outline-none
                     transition-colors placeholder-gray-600"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
