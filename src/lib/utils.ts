export function formatNumber(num: number): string {
  if (!num && num !== 0) return '';
  return num.toLocaleString('ko-KR');
}

export function parseNumber(str: string): number {
  const cleaned = str.replace(/[^0-9.-]/g, '');
  return cleaned ? Number(cleaned) : 0;
}

export function formatWon(num: number): string {
  if (!num) return '₩0';
  if (num >= 100000000) {
    const eok = Math.floor(num / 100000000);
    const man = Math.floor((num % 100000000) / 10000);
    if (man > 0) return `${eok}억 ${formatNumber(man)}만원`;
    return `${eok}억원`;
  }
  if (num >= 10000) {
    return `${formatNumber(Math.floor(num / 10000))}만원`;
  }
  return `₩${formatNumber(num)}`;
}

export function formatWonFull(num: number): string {
  return `₩${formatNumber(num)}`;
}

// 원리금균등 월 상환액
export function calcEqualPayment(principal: number, annualRate: number, years: number): number {
  if (!principal || !annualRate || !years) return 0;
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;
  if (monthlyRate === 0) return principal / months;
  return principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
}

// 원금균등 첫 달 상환액
export function calcEqualPrincipal(principal: number, annualRate: number, years: number): number {
  if (!principal || !annualRate || !years) return 0;
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;
  const principalPayment = principal / months;
  const interestPayment = principal * monthlyRate;
  return principalPayment + interestPayment;
}

// 만기일시 월 이자
export function calcBulletPayment(principal: number, annualRate: number): number {
  if (!principal || !annualRate) return 0;
  return principal * (annualRate / 100) / 12;
}

// DSR 계산
export function calcDSR(annualPayment: number, annualIncome: number): number {
  if (!annualIncome) return 0;
  return (annualPayment / annualIncome) * 100;
}
