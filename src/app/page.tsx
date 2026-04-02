'use client';

import { useState, useEffect, useCallback } from 'react';
import { AptData, defaultAptData } from '@/lib/types';
import { saveData, loadData, saveStep, loadStep, clearAllData } from '@/lib/storage';
import ProgressBar from '@/components/ProgressBar';
import Step1 from '@/components/Step1';
import Step2 from '@/components/Step2';
import Step3 from '@/components/Step3';
import Step4 from '@/components/Step4';

export default function Home() {
  const [data, setData] = useState<AptData>(defaultAptData);
  const [step, setStep] = useState(1);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setData(loadData());
    setStep(loadStep());
    setLoaded(true);
  }, []);

  const handleChange = useCallback(
    (partial: Partial<AptData>) => {
      setData((prev) => {
        const updated = { ...prev, ...partial };
        saveData(updated);
        return updated;
      });
    },
    []
  );

  const goToStep = (newStep: number) => {
    setStep(newStep);
    saveStep(newStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    if (confirm('모든 데이터를 초기화하시겠습니까?')) {
      clearAllData();
      setData(defaultAptData);
      setStep(1);
    }
  };

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#22c55e] text-lg animate-pulse">로딩 중...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">
            🏠 입주 관리 계산기
          </h1>
          {data.aptName && (
            <p className="text-sm text-gray-400 mt-1">{data.aptName}</p>
          )}
        </div>

        {/* Progress */}
        <ProgressBar currentStep={step} totalSteps={4} />

        {/* Step Content */}
        <div className="mb-6">
          {step === 1 && <Step1 data={data} onChange={handleChange} />}
          {step === 2 && <Step2 data={data} onChange={handleChange} />}
          {step === 3 && <Step3 data={data} onChange={handleChange} />}
          {step === 4 && <Step4 data={data} onChange={handleChange} />}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mb-6">
          {step > 1 && (
            <button
              onClick={() => goToStep(step - 1)}
              className="flex-1 py-3 rounded-xl bg-[#262626] text-gray-300 text-sm font-medium
                         hover:bg-[#333] transition-colors"
            >
              ← 이전
            </button>
          )}
          {step < 4 && (
            <button
              onClick={() => goToStep(step + 1)}
              className="flex-1 py-3 rounded-xl bg-[#22c55e] text-black text-sm font-bold
                         hover:bg-[#16a34a] transition-colors"
            >
              다음 →
            </button>
          )}
        </div>

        {/* Step indicator buttons */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3, 4].map((s) => (
            <button
              key={s}
              onClick={() => goToStep(s)}
              className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
                s === step
                  ? 'bg-[#22c55e] text-black'
                  : 'bg-[#262626] text-gray-500 hover:bg-[#333]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Reset */}
        <div className="text-center">
          <button
            onClick={handleReset}
            className="text-xs text-gray-600 hover:text-red-400 transition-colors"
          >
            데이터 초기화
          </button>
        </div>
      </div>
    </main>
  );
}
