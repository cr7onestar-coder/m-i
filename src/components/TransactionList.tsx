import React from 'react';
import { Transaction } from '@/src/types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onDelete }: TransactionListProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ngày</TableHead>
            <TableHead>Hạng mục</TableHead>
            <TableHead>Ghi chú</TableHead>
            <TableHead>Phân loại</TableHead>
            <TableHead className="text-right">Số tiền</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                Chưa có giao dịch nào được ghi lại.
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">
                  {format(new Date(t.date), 'dd/MM/yyyy')}
                </TableCell>
                <TableCell>{t.category}</TableCell>
                <TableCell className="max-w-[200px] truncate">{t.description}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "text-[10px] px-1.5 py-0",
                        t.type === 'income' ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : "bg-rose-100 text-rose-700 hover:bg-rose-100"
                      )}
                    >
                      {t.type === 'income' ? 'Thu' : 'Chi'}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                      {t.isBusiness ? 'KD' : 'CN'}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className={cn(
                  "text-right font-bold",
                  t.type === 'income' ? "text-emerald-600" : "text-rose-600"
                )}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </TableCell>
                <TableCell>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-rose-600"
                    onClick={() => onDelete(t.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

