export interface AptData {
  // Step 1
  aptName: string;
  aptType: string;
  salePrice: number;
  hasBalconyExpansion: boolean;
  balconyExpansionCost: number;
  contractDeposit: number; // auto: salePrice * 0.1

  // Step 2
  optionCost: number;
  airconCost: number;
  midPaymentLoanBalance: number;
  midPaymentInterestRate: number;
  midPaymentCount: number;

  // Step 3
  mortgageAmount: number;
  mortgageRate: number;
  mortgagePeriodYears: number;
  mortgageType: 'equal-payment' | 'equal-principal' | 'bullet';
  annualIncome: number;

  // Step 4
  midPaymentChecks: boolean[];
  preInspectionDate: string;
  moveInStartDate: string;
  balancePaymentDate: string;
  checklist: Record<string, boolean>;
}

export const defaultAptData: AptData = {
  aptName: '',
  aptType: '',
  salePrice: 0,
  hasBalconyExpansion: false,
  balconyExpansionCost: 0,
  contractDeposit: 0,

  optionCost: 0,
  airconCost: 0,
  midPaymentLoanBalance: 0,
  midPaymentInterestRate: 3.5,
  midPaymentCount: 6,

  mortgageAmount: 0,
  mortgageRate: 4.0,
  mortgagePeriodYears: 30,
  mortgageType: 'equal-payment',
  annualIncome: 0,

  midPaymentChecks: [false, false, false, false, false, false],
  preInspectionDate: '',
  moveInStartDate: '',
  balancePaymentDate: '',
  checklist: {
    '인테리어 업체 선정': false,
    '인테리어 시공': false,
    '이사 업체 예약': false,
    '이사 완료': false,
    '전입신고': false,
    '확정일자': false,
    '가전제품 배송': false,
    '인터넷/TV 설치': false,
    '도시가스 개통': false,
    '관리비 납부': false,
    '주소변경 (은행/카드)': false,
    '보험 주소변경': false,
  },
};
