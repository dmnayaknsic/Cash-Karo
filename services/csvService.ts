
import { Transaction, TransactionType } from '../types';

export const exportToCSV = (transactions: Transaction[]): void => {
  const header = 'id,date,description,type,amount\n';
  const rows = transactions.map(t =>
    `${t.id},${t.date},"${t.description.replace(/"/g, '""')}",${t.type},${t.amount}`
  ).join('\n');

  const csvContent = header + rows;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.href) {
    URL.revokeObjectURL(link.href);
  }
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `cash-karo-export-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const importFromCSV = (file: File): Promise<Transaction[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csv = event.target?.result as string;
        const lines = csv.split(/\r\n|\n/).filter(line => line.trim() !== '');
        const header = lines.shift()?.split(',');

        if (!header || header.join(',') !== 'id,date,description,type,amount') {
          throw new Error('Invalid CSV header. Expected "id,date,description,type,amount".');
        }

        const importedTransactions: Transaction[] = lines.map((line, index) => {
          // Simple CSV parsing, may not handle all edge cases like commas in quoted strings
          const values = line.split(',');
          if (values.length !== 5) {
             console.warn(`Skipping malformed row ${index + 2}: ${line}`);
             return null;
          }
          const [id, date, description, type, amountStr] = values;
          const amount = parseFloat(amountStr);

          if (isNaN(amount) || (type !== 'in' && type !== 'out')) {
             console.warn(`Skipping invalid data in row ${index + 2}: ${line}`);
             return null;
          }

          return {
            id,
            date,
            description: description.replace(/^"|"$/g, '').replace(/""/g, '"'),
            type: type as TransactionType,
            amount,
          };
        }).filter((t): t is Transaction => t !== null);

        resolve(importedTransactions);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
};
