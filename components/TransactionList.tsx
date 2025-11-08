import React from 'react';
import { Transaction } from '../types';
import TransactionItem from './TransactionItem';
import { DocumentTextIcon } from './Icons';

interface TransactionListProps {
  transactions: Transaction[];
  deleteTransaction: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, deleteTransaction }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-6 h-full">
      <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100">Recent Transactions</h2>
      {sortedTransactions.length > 0 ? (
        <ul className="space-y-3 h-[calc(100%-2rem)] overflow-y-auto pr-2 -mr-2">
          {sortedTransactions.map(transaction => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              deleteTransaction={deleteTransaction}
            />
          ))}
        </ul>
      ) : (
        <div className="text-center py-16 flex flex-col items-center justify-center h-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
          <DocumentTextIcon className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
          <p className="font-semibold text-slate-500 dark:text-slate-400">No transactions yet.</p>
          <p className="text-slate-400 dark:text-slate-500 text-sm">Add a new transaction to get started!</p>
        </div>
      )}
    </div>
  );
};

export default TransactionList;