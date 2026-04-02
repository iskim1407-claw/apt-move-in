'use client';

import { AptData } from '@/lib/types';
import { formatWon } from '@/lib/utils';
import Card from './Card';
import TextInput from './TextInput';
import NumberInput from './NumberInput';

interface Props {
  data: AptData;
  onChange: (data: Partial<AptData>) => void;
}

export default function Step1({ data, onChange }: Props) {
  const contractDeposit = Math.floor(data.salePrice * 0.1);

  const handleSalePriceChange = (val: number) => {
    onChange({
      salePrice: val,
      contractDeposit: Math.floor(val * 0.1),
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-2">📋 분양 정보 입력</h2>
      <p className="text-gray-400 text-sm mb-4">
        아파트 기본 정보를 입력해주세요
      </p>

      <Card>
        <TextInput
          label="아파트명"
          value={data.aptName}
          onChange={(v) => onChange({ aptName: v })}
          placeholder="예: 래미안 원베일리"
        />
        <TextInput
          label="평형 / 타입"
          value={data.aptType}
          onChange={(v) => onChange({ aptType: v })}
          placeholder="예: 59A, 84B"
        />
        <NumberInput
          label="분양가"
          value={data.salePrice}
          onChange={handleSalePriceChange}
          placeholder="0"
        />

        <div className="mb-4">
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              checked={data.hasBalconyExpansion}
              onChange={(e) =>
                onChange({
                  hasBalconyExpansion: e.target.checked,
                  balconyExpansionCost: e.target.checked ? data.balconyExpansionCost : 0,
                })
              }
              className="rounded"
            />
            <span className="text-sm text-gray-300">발코니 확장</span>
          </div>
          {data.hasBalconyExpansion && (
            <NumberInput
              label="확장비"
              value={data.balconyExpansionCost}
              onChange={(v) => onChange({ balconyExpansionCost: v })}
            />
          )}
        </div>
      </Card>

      {/* Summary */}
      {data.salePrice > 0 && (
        <Card className="border border-[#22c55e]/20">
          <h4 className="text-sm font-semibold text-[#22c55e] mb-3">📊 입력 요약</h4>
          <div className="space-y-2 text-sm">
            {data.aptName && (
              <div className="flex justify-between">
                <span className="text-gray-400">아파트</span>
                <span>{data.aptName} {data.aptType}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-400">분양가</span>
              <span>{formatWon(data.salePrice)}</span>
            </div>
            {data.hasBalconyExpansion && data.balconyExpansionCost > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-400">발코니 확장비</span>
                <span>{formatWon(data.balconyExpansionCost)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-gray-700">
              <span className="text-gray-400">계약금 (10%)</span>
              <span className="text-[#22c55e] font-semibold">
                {formatWon(contractDeposit)}
              </span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
