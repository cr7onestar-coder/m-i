import { Transaction } from '../types';
import { subDays, format } from 'date-fns';

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: format(subDays(new Date(), 0), 'yyyy-MM-dd'),
    amount: 5000000,
    category: 'Doanh thu bán hàng',
    description: 'Bán lẻ quần áo',
    type: 'income',
    isBusiness: true,
  },
  {
    id: '2',
    date: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
    amount: 1200000,
    category: 'Nhập hàng',
    description: 'Nhập thêm mẫu váy mới',
    type: 'expense',
    isBusiness: true,
  },
  {
    id: '3',
    date: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    amount: 2000000,
    category: 'Tiền thuê mặt bằng',
    description: 'Tiền thuê tháng 4',
    type: 'expense',
    isBusiness: true,
  },
  {
    id: '4',
    date: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
    amount: 3500000,
    category: 'Doanh thu dịch vụ',
    description: 'Sửa chữa đồ cho khách',
    type: 'income',
    isBusiness: true,
  },
  {
    id: '5',
    date: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
    amount: 500000,
    category: 'Chi tiêu cá nhân',
    description: 'Ăn uống gia đình',
    type: 'expense',
    isBusiness: false,
  },
  {
    id: '6',
    date: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    amount: 10000000,
    category: 'Doanh thu bán hàng',
    description: 'Đơn hàng sỉ',
    type: 'income',
    isBusiness: true,
  },
];
