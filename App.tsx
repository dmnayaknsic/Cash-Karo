import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Transaction } from './types';
import Header from './components/Header';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportToCSV, importFromCSV } from './services/csvService';
import { cloudService } from './services/cloudService';
import { useDebounce } from './hooks/useDebounce';
import { useTheme } from './hooks/useTheme';

const App: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [theme, toggleTheme] = useTheme();
  
  // Cloud State
  const [isCloudConnected, setIsCloudConnected] = useLocalStorage('cloudConnected', false);
  const [lastSync, setLastSync] = useLocalStorage<string | null>('lastSync', null);
  const [isSyncing, setIsSyncing] = useState(false);
  
  const debouncedTransactions = useDebounce(transactions, 2000); // 2-second debounce for auto-sync

  const balance = useMemo(() => {
    return transactions.reduce((acc, transaction) => {
      if (transaction.type === 'in') {
        return acc + transaction.amount;
      }
      return acc - transaction.amount;
    }, 0);
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleExport = () => {
    exportToCSV(transactions);
  };
  
  const handleImport = async (file: File) => {
    try {
      const importedTransactions = await importFromCSV(file);
      const existingIds = new Set(transactions.map(t => t.id));
      const newTransactions = importedTransactions.filter(t => !existingIds.has(t.id));
      
      if (newTransactions.length > 0) {
        setTransactions(prev => [...prev, ...newTransactions]);
        alert(`${newTransactions.length} new transactions imported successfully!`);
      } else {
        alert('No new transactions found in the imported file.');
      }

    } catch (error) {
      console.error('Failed to import CSV:', error);
      alert(`Error importing file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  // --- Cloud Handlers ---

  const handleSaveToCloud = useCallback(async (isAutoSync: boolean = false) => {
    if (!isCloudConnected || (isSyncing && !isAutoSync)) return;
    
    if (!isAutoSync) {
        setIsSyncing(true);
    }
    
    try {
      const savedAt = await cloudService.saveTransactions(transactions);
      setLastSync(savedAt.toISOString());
    } catch (error) {
      console.error("Failed to save to cloud:", error);
      if (!isAutoSync) {
        alert("Error: Could not save data to the cloud.");
      }
    } finally {
      if (!isAutoSync) {
        setIsSyncing(false);
      }
    }
  }, [isCloudConnected, isSyncing, transactions, setLastSync]);

  const handleConnectCloud = () => {
    setIsCloudConnected(true);
    handleSaveToCloud(false);
  };
  
  const handleDisconnectCloud = () => {
    if(window.confirm("Are you sure you want to disconnect from cloud backup? Your data will no longer be synced.")) {
        setIsCloudConnected(false);
    }
  };
  
  const handleLoadFromCloud = async () => {
    if (!isCloudConnected) {
        alert("Please connect to the cloud first.");
        return;
    }
    
    if (!window.confirm("This will overwrite your current local data with the data from the cloud. Are you sure?")) {
        return;
    }

    setIsSyncing(true);
    try {
        const cloudTransactions = await cloudService.loadTransactions();
        if (cloudTransactions) {
            setTransactions(cloudTransactions);
            setLastSync(new Date().toISOString());
            alert("Data loaded successfully from the cloud.");
        } else {
            alert("No data found in the cloud backup.");
        }
    } catch (error) {
        console.error("Failed to load from cloud:", error);
        alert("Error: Could not load data from the cloud.");
    } finally {
        setIsSyncing(false);
    }
  };

  // Effect for auto-syncing
  useEffect(() => {
    if (isCloudConnected) {
      handleSaveToCloud(true);
    }
  }, [debouncedTransactions, isCloudConnected, handleSaveToCloud]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gray-900 text-slate-900 dark:text-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <Header
          balance={balance}
          onImport={handleImport}
          onExport={handleExport}
          isCloudConnected={isCloudConnected}
          isSyncing={isSyncing}
          lastSync={lastSync}
          onConnectCloud={handleConnectCloud}
          onDisconnectCloud={handleDisconnectCloud}
          onSaveToCloud={() => handleSaveToCloud(false)}
          onLoadFromCloud={handleLoadFromCloud}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <main className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <TransactionForm addTransaction={addTransaction} />
          </div>
          <div className="lg:col-span-3">
            <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} />
          </div>
        </main>
        <footer className="text-center text-sm text-slate-500 dark:text-slate-400 pt-4">
          <p>Your data is saved locally in your browser. {isCloudConnected ? "Cloud backup is enabled." : ""}</p>
          <p>&copy; {new Date().getFullYear()} Cash Karo. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;