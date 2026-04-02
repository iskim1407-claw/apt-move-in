'use client';

interface Props {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export default function TextInput({ label, value, onChange, placeholder }: Props) {
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#262626] text-white px-4 py-3 rounded-lg text-sm
                   border border-transparent focus:border-[#22c55e] focus:outline-none
                   transition-colors placeholder-gray-600"
      />
    </div>
  );
}
