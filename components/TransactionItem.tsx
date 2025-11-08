import React from 'react';
import { Transaction } from '../types';
import { TrashIcon, ArrowDownIcon, ArrowUpIcon } from './Icons';

interface TransactionItemProps {
  transaction: Transaction;
  deleteTransaction: (id: string) => void;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction, deleteTransaction }) => {
  const { id, date, description, amount, type } = transaction;

  const sign = type === 'in' ? '+' : '-';
  const amountColor = type === 'in' ? 'text-brand-secondary-500 dark:text-brand-secondary-400' : 'text-brand-accent-500 dark:text-brand-accent-400';
  const iconBgColor = type === 'in' ? 'bg-brand-secondary-100 dark:bg-brand-secondary-900/50' : 'bg-brand-accent-100 dark:bg-brand-accent-900/50';
  const IconComponent = type === 'in' ? ArrowUpIcon : ArrowDownIcon;

  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
  
  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <li className="flex items-center p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200 group">
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mr-4 ${iconBgColor} ${amountColor}`}>
        <IconComponent className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-slate-800 dark:text-slate-100">{description}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{formattedDate}</p>
      </div>
      <div className="flex items-center gap-4">
        <p className={`text-lg font-bold ${amountColor}`}>
          {sign} {formattedAmount}
        </p>
        <button
          onClick={() => deleteTransaction(id)}
          className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200 p-2 rounded-full hover:bg-red-100 dark:hover:bg-slate-700 opacity-0 group-hover:opacity-100"
          aria-label="Delete transaction"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

export default TransactionItem;