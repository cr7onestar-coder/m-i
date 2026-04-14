export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  type: TransactionType;
  isBusiness: boolean;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  icon?: string;
}

export const CATEGORIES: Category[] = [
  { id: 'sales', name: 'Doanh thu bán hàng', type: 'income' },
  { id: 'service', name: 'Doanh thu dịch vụ', type: 'income' },
  { id: 'other-income', name: 'Thu nhập khác', type: 'income' },
  { id: 'rent', name: 'Tiền thuê mặt bằng', type: 'expense' },
  { id: 'salary', name: 'Lương nhân viên', type: 'expense' },
  { id: 'goods', name: 'Nhập hàng', type: 'expense' },
  { id: 'utilities', name: 'Điện nước, Internet', type: 'expense' },
  { id: 'marketing', name: 'Quảng cáo, Marketing', type: 'expense' },
  { id: 'personal', name: 'Chi tiêu cá nhân', type: 'expense' },
  { id: 'other-expense', name: 'Chi phí khác', type: 'expense' },
];
