'use client';

import { AptData } from '@/lib/types';
import { formatWon } from '@/lib/utils';
import Card from './Card';

interface Props {
  data: AptData;
  onChange: (data: Partial<AptData>) => void;
}

function daysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function DdayBadge({ days }: { days: number | null }) {
  if (days === null) return null;
  const color =
    days < 0 ? 'text-gray-500' : days <= 7 ? 'text-red-400' : days <= 30 ? 'text-yellow-400' : 'text-[#22c55e]';
  const label = days === 0 ? 'D-Day' : days > 0 ? `D-${days}` : `D+${Math.abs(days)}`;
  return <span className={`text-sm font-bold ${color}`}>{label}</span>;
}

export default function Step4({ data, onChange }: Props) {
  const totalCost =
    data.salePrice +
    (data.hasBalconyExpansion ? data.balconyExpansionCost : 0) +
    data.optionCost +
    data.airconCost;

  const handleMidPaymentCheck = (index: number) => {
    const newChecks = [...data.midPaymentChecks];
    newChecks[index] = !newChecks[index];
    onChange({ midPaymentChecks: newChecks });
  };

  const handleChecklistToggle = (item: string) => {
    onChange({
      checklist: { ...data.checklist, [item]: !data.checklist[item] },
    });
  };

  const handleDateChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  const checkedCount = Object.values(data.checklist).filter(Boolean).length;
  const totalChecklistItems = Object.keys(data.checklist).length;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-2">📊 결과 대시보드</h2>

      {/* 총 비용 요약 */}
      <Card title="💰 총 비용 요약">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">분양가</span>
            <span>{formatWon(data.salePrice)}</span>
          </div>
          {data.hasBalconyExpansion && data.balconyExpansionCost > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-400">발코니 확장</span>
              <span>{formatWon(data.balconyExpansionCost)}</span>
            </div>
          )}
          {data.optionCost > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-400">유상옵션</span>
              <span>{formatWon(data.optionCost)}</span>
            </div>
          )}
          {data.airconCost > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-400">시스템 에어컨</span>
              <span>{formatWon(data.airconCost)}</span>
            </div>
          )}
          <div className="flex justify-between pt-3 border-t border-gray-700">
            <span className="font-semibold">총합</span>
            <span className="text-[#22c55e] font-bold text-lg">{formatWon(totalCost)}</span>
          </div>
        </div>
      </Card>

      {/* 납부 현황 */}
      <Card title="✅ 납부 현황">
        <div className="space-y-3">
          {/* 계약금 */}
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#262626]">
            <span className="text-[#22c55e]">✅</span>
            <div className="flex-1">
              <span className="text-sm">계약금 (10%)</span>
            </div>
            <span className="text-sm text-gray-400">{formatWon(data.contractDeposit)}</span>
          </div>

          {/* 중도금 */}
          {Array.from({ length: data.midPaymentCount }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-[#262626]"
            >
              <input
                type="checkbox"
                checked={data.midPaymentChecks[i] || false}
                onChange={() => handleMidPaymentCheck(i)}
              />
              <span className="text-sm flex-1">중도금 {i + 1}회차</span>
              {data.midPaymentLoanBalance > 0 && (
                <span className="text-xs text-gray-500">
                  {formatWon(Math.round(data.midPaymentLoanBalance / data.midPaymentCount))}
                </span>
              )}
            </div>
          ))}

          {/* 잔금 */}
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#262626]">
            <span className="text-gray-500">⬜</span>
            <span className="text-sm flex-1">잔금</span>
            <span className="text-sm text-gray-400">
              {formatWon(
                Math.max(
                  0,
                  totalCost - data.contractDeposit - data.midPaymentLoanBalance - data.mortgageAmount
                )
              )}
            </span>
          </div>
        </div>
      </Card>

      {/* D-day 스케줄 */}
      <Card title="📅 D-Day 스케줄">
        <div className="space-y-4">
          {[
            { key: 'preInspectionDate', label: '사전점검일', emoji: '🔍' },
            { key: 'moveInStartDate', label: '입주시작일', emoji: '🏠' },
            { key: 'balancePaymentDate', label: '잔금일', emoji: '💳' },
          ].map(({ key, label, emoji }) => {
            const dateValue = data[key as keyof AptData] as string;
            return (
              <div key={key} className="flex items-center gap-3">
                <span className="text-lg">{emoji}</span>
                <div className="flex-1">
                  <div className="text-sm mb-1 flex items-center gap-2">
                    {label}
                    <DdayBadge days={daysUntil(dateValue)} />
                  </div>
                  <input
                    type="date"
                    value={dateValue}
                    onChange={(e) => handleDateChange(key, e.target.value)}
                    className="w-full bg-[#262626] text-white px-3 py-2 rounded-lg text-sm
                               border border-transparent focus:border-[#22c55e] focus:outline-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* 입주 체크리스트 */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold">📝 입주 준비 체크리스트</h3>
          <span className="text-xs text-gray-500">
            {checkedCount}/{totalChecklistItems}
          </span>
        </div>
        <div className="w-full h-1.5 bg-[#262626] rounded-full mb-4 overflow-hidden">
          <div
            className="h-full bg-[#22c55e] rounded-full transition-all duration-300"
            style={{
              width: `${totalChecklistItems > 0 ? (checkedCount / totalChecklistItems) * 100 : 0}%`,
            }}
          />
        </div>
        <div className="space-y-2">
          {Object.entries(data.checklist).map(([item, checked]) => (
            <label
              key={item}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-[#262626] cursor-pointer
                         hover:bg-[#333] transition-colors"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => handleChecklistToggle(item)}
              />
              <span className={`text-sm ${checked ? 'text-gray-500 line-through' : ''}`}>
                {item}
              </span>
            </label>
          ))}
        </div>
      </Card>
    </div>
  );
}
