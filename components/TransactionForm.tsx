import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { ArrowDownIcon, ArrowUpIcon } from './Icons';

interface TransactionFormProps {
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ addTransaction }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (type: TransactionType) => {
    const numericAmount = parseFloat(amount);
    if (!description.trim() || !amount.trim()) {
      setError('Description and amount are required.');
      return;
    }
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }

    addTransaction({
      date,
      description,
      amount: numericAmount,
      type,
    });

    // Reset form
    setDescription('');
    setAmount('');
    setError('');
  };

  return (
    <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-6 h-full">
      <h2 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100">Add New Transaction</h2>
      {error && <p className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 p-3 rounded-lg mb-4 text-sm font-medium">{error}</p>}
      <div className="space-y-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm text-slate-700 dark:text-slate-200"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Salary, Groceries"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm text-slate-700 dark:text-slate-200"
          />
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm text-slate-700 dark:text-slate-200"
          />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <button
          onClick={() => handleSubmit('in')}
          className="flex items-center justify-center gap-2 w-full bg-brand-secondary-500 hover:bg-brand-secondary-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
        >
          <ArrowUpIcon className="w-5 h-5"/>
          Cash In
        </button>
        <button
          onClick={() => handleSubmit('out')}
          className="flex items-center justify-center gap-2 w-full bg-brand-accent-500 hover:bg-brand-accent-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
        >
          <ArrowDownIcon className="w-5 h-5" />
          Cash Out
        </button>
      </div>
    </div>
  );
};

export default TransactionForm;