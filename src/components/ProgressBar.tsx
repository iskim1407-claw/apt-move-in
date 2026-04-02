'use client';

interface Props {
  currentStep: number;
  totalSteps: number;
}

const stepLabels = ['분양 정보', '옵션·중도금', '대출 시뮬', '결과'];

export default function ProgressBar({ currentStep, totalSteps }: Props) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        {stepLabels.map((label, i) => (
          <div
            key={i}
            className={`text-xs font-medium transition-colors ${
              i + 1 <= currentStep ? 'text-[#22c55e]' : 'text-gray-600'
            }`}
          >
            {label}
          </div>
        ))}
      </div>
      <div className="w-full h-1.5 bg-[#262626] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#22c55e] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-center mt-2 text-xs text-gray-500">
        {currentStep} / {totalSteps}
      </div>
    </div>
  );
}
