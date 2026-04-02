'use client';

import { AptData } from '@/lib/types';
import Card from './Card';
import NumberInput from './NumberInput';

interface Props {
  data: AptData;
  onChange: (data: Partial<AptData>) => void;
}

export default function Step2({ data, onChange }: Props) {
  const handleCountChange = (val: number) => {
    const count = Math.max(1, Math.min(12, val));
    const currentChecks = data.midPaymentChecks || [];
    const newChecks = Array.from({ length: count }, (_, i) => currentChecks[i] || false);
    onChange({ midPaymentCount: count, midPaymentChecks: newChecks });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-2">🏗️ 옵션 · 에어컨 · 중도금</h2>
      <p className="text-gray-400 text-sm mb-4">
        추가 비용과 중도금 대출 정보를 입력해주세요
      </p>

      <Card title="유상옵션 · 에어컨">
        <NumberInput
          label="유상옵션 총 금액"
          value={data.optionCost}
          onChange={(v) => onChange({ optionCost: v })}
          placeholder="인테리어, 조명, 빌트인 가전 등 합계"
        />
        <NumberInput
          label="시스템 에어컨 금액"
          value={data.airconCost}
          onChange={(v) => onChange({ airconCost: v })}
          placeholder="0"
        />
      </Card>

      <Card title="중도금 대출">
        <NumberInput
          label="중도금 대출 잔액"
          value={data.midPaymentLoanBalance}
          onChange={(v) => onChange({ midPaymentLoanBalance: v })}
        />
        <NumberInput
          label="중도금 대출 이자율"
          value={data.midPaymentInterestRate}
          onChange={(v) => onChange({ midPaymentInterestRate: v })}
          suffix="%"
          max={30}
        />
        <NumberInput
          label="중도금 회차 수"
          value={data.midPaymentCount}
          onChange={handleCountChange}
          suffix="회"
          min={1}
          max={12}
        />
      </Card>
    </div>
  );
}
