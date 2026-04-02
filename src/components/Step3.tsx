'use client';

import { AptData } from '@/lib/types';
import {
  formatWon,
  calcEqualPayment,
  calcEqualPrincipal,
  calcBulletPayment,
  calcDSR,
} from '@/lib/utils';
import Card from './Card';
import NumberInput from './NumberInput';

interface Props {
  data: AptData;
  onChange: (data: Partial<AptData>) => void;
}

export default function Step3({ data, onChange }: Props) {
  // 월 상환액 계산
  const getMonthlyPayment = () => {
    switch (data.mortgageType) {
      case 'equal-payment':
        return calcEqualPayment(data.mortgageAmount, data.mortgageRate, data.mortgagePeriodYears);
      case 'equal-principal':
        return calcEqualPrincipal(data.mortgageAmount, data.mortgageRate, data.mortgagePeriodYears);
      case 'bullet':
        return calcBulletPayment(data.mortgageAmount, data.mortgageRate);
      default:
        return 0;
    }
  };

  const monthlyPayment = Math.round(getMonthlyPayment());
  const annualPayment = monthlyPayment * 12;
  const dsr = calcDSR(annualPayment, data.annualIncome);

  // 잔금일 필요 자금
  const totalCost =
    data.salePrice +
    (data.hasBalconyExpansion ? data.balconyExpansionCost : 0) +
    data.optionCost +
    data.airconCost;

  const requiredFunds =
    totalCost - data.contractDeposit - data.midPaymentLoanBalance - data.mortgageAmount;

  const mortgageTypes = [
    { value: 'equal-payment' as const, label: '원리금균등' },
    { value: 'equal-principal' as const, label: '원금균등' },
    { value: 'bullet' as const, label: '만기일시' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-2">🏦 대출 시뮬레이션</h2>
      <p className="text-gray-400 text-sm mb-4">
        주택담보대출 조건을 설정하고 월 상환액을 확인하세요
      </p>

      <Card title="대출 조건">
        <NumberInput
          label="주택담보대출 예상 금액"
          value={data.mortgageAmount}
          onChange={(v) => onChange({ mortgageAmount: v })}
        />
        <NumberInput
          label="대출 금리"
          value={data.mortgageRate}
          onChange={(v) => onChange({ mortgageRate: v })}
          suffix="%"
          max={30}
        />
        <NumberInput
          label="대출 기간"
          value={data.mortgagePeriodYears}
          onChange={(v) => onChange({ mortgagePeriodYears: v })}
          suffix="년"
          min={1}
          max={50}
        />

        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-2">상환 방식</label>
          <div className="grid grid-cols-3 gap-2">
            {mortgageTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => onChange({ mortgageType: type.value })}
                className={`py-2.5 px-3 rounded-lg text-xs font-medium transition-all ${
                  data.mortgageType === type.value
                    ? 'bg-[#22c55e] text-black'
                    : 'bg-[#262626] text-gray-400 hover:bg-[#333]'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* 월 상환액 결과 */}
      {data.mortgageAmount > 0 && (
        <Card className="border border-[#22c55e]/20">
          <h4 className="text-sm font-semibold text-[#22c55e] mb-3">💰 월 상환액</h4>
          <div className="text-center mb-4">
            <div className="text-3xl font-bold text-[#22c55e]">
              {formatWon(monthlyPayment)}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {data.mortgageType === 'equal-principal' && '(첫 달 기준, 점차 감소)'}
              {data.mortgageType === 'bullet' && '(이자만 납부, 만기 시 원금 일시상환)'}
            </div>
          </div>
        </Card>
      )}

      {/* DSR */}
      <Card title="DSR 계산">
        <NumberInput
          label="연소득"
          value={data.annualIncome}
          onChange={(v) => onChange({ annualIncome: v })}
        />
        {data.annualIncome > 0 && monthlyPayment > 0 && (
          <div className="mt-3 p-3 rounded-lg bg-[#262626]">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">DSR</span>
              <span
                className={`text-lg font-bold ${
                  dsr > 40 ? 'text-red-400' : dsr > 30 ? 'text-yellow-400' : 'text-[#22c55e]'
                }`}
              >
                {dsr.toFixed(1)}%
              </span>
            </div>
            <div className="w-full h-2 bg-[#1a1a1a] rounded-full mt-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  dsr > 40 ? 'bg-red-400' : dsr > 30 ? 'bg-yellow-400' : 'bg-[#22c55e]'
                }`}
                style={{ width: `${Math.min(dsr, 100)}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {dsr > 40
                ? '⚠️ DSR 40% 초과 — 대출 한도 제한 가능'
                : dsr > 30
                ? '⚡ DSR 30~40% — 주의 필요'
                : '✅ DSR 양호'}
            </p>
          </div>
        )}
      </Card>

      {/* 잔금일 필요 자금 */}
      <Card className="border border-[#22c55e]/20">
        <h4 className="text-sm font-semibold text-[#22c55e] mb-3">🏠 잔금일 필요 자금</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">총 비용</span>
            <span>{formatWon(totalCost)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>- 계약금</span>
            <span>-{formatWon(data.contractDeposit)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>- 중도금 대출</span>
            <span>-{formatWon(data.midPaymentLoanBalance)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>- 주담대</span>
            <span>-{formatWon(data.mortgageAmount)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-700">
            <span className="font-semibold">필요 자금</span>
            <span
              className={`font-bold text-lg ${
                requiredFunds > 0 ? 'text-[#22c55e]' : 'text-red-400'
              }`}
            >
              {formatWon(Math.abs(requiredFunds))}
              {requiredFunds < 0 && ' (초과)'}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}
