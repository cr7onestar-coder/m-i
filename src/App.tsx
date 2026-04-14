/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Transaction } from './types';
import { MOCK_TRANSACTIONS } from './lib/mockData';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/sonner';
import { LayoutDashboard, ReceiptText, PieChart as ChartIcon, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Load data from localStorage or use mock data
    const saved = localStorage.getItem('bizfinance_transactions');
    if (saved) {
      setTransactions(JSON.parse(saved));
    } else {
      setTransactions(MOCK_TRANSACTIONS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bizfinance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction: Transaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <Toaster position="top-center" />
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ChartIcon className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">BizFinance</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block text-sm text-slate-500">
              Chào mừng, <span className="font-semibold text-slate-900">Hộ kinh doanh</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-slate-300">
              <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Quản lý Tài chính</h2>
              <p className="text-slate-500">Theo dõi thu chi và hiệu quả kinh doanh của bạn.</p>
            </div>
            <TabsList className="grid grid-cols-3 w-full md:w-auto bg-white border shadow-sm h-12 p-1">
              <TabsTrigger value="dashboard" className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Tổng quan</span>
              </TabsTrigger>
              <TabsTrigger value="transactions" className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
                <ReceiptText className="w-4 h-4" />
                <span className="hidden sm:inline">Giao dịch</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Cài đặt</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="dashboard" className="space-y-8 mt-0">
                <Dashboard transactions={transactions} />
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <h3 className="text-lg font-semibold mb-4">Thêm giao dịch mới</h3>
                    <TransactionForm onAdd={handleAddTransaction} />
                  </div>
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Giao dịch gần đây</h3>
                      <button 
                        onClick={() => setActiveTab('transactions')}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Xem tất cả
                      </button>
                    </div>
                    <TransactionList 
                      transactions={transactions.slice(0, 5)} 
                      onDelete={handleDeleteTransaction} 
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="transactions" className="space-y-6 mt-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">Lịch sử Giao dịch</h3>
                  <div className="flex gap-2">
                    {/* Filters could go here */}
                  </div>
                </div>
                <TransactionList 
                  transactions={transactions} 
                  onDelete={handleDeleteTransaction} 
                />
              </TabsContent>

              <TabsContent value="settings" className="mt-0">
                <div className="bg-white rounded-xl border p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                    <Settings className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-semibold">Cài đặt hệ thống</h3>
                  <p className="text-slate-500 max-w-md mx-auto">
                    Tính năng cài đặt đang được phát triển. Bạn có thể tùy chỉnh danh mục, đơn vị tiền tệ và xuất báo cáo PDF trong tương lai.
                  </p>
                </div>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </main>

      <footer className="border-t bg-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 BizFinance - Giải pháp tài chính cho hộ kinh doanh.</p>
        </div>
      </footer>
    </div>
  );
}
