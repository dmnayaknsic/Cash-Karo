import React, { useRef } from 'react';
import { DownloadIcon, UploadIcon, CloudUploadIcon, CloudDownloadIcon, ServerIcon, XCircleIcon, SunIcon, MoonIcon } from './Icons';

interface HeaderProps {
  balance: number;
  onImport: (file: File) => void;
  onExport: () => void;
  isCloudConnected: boolean;
  isSyncing: boolean;
  lastSync: string | null;
  onConnectCloud: () => void;
  onDisconnectCloud: () => void;
  onSaveToCloud: () => void;
  onLoadFromCloud: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({
  balance,
  onImport,
  onExport,
  isCloudConnected,
  isSyncing,
  lastSync,
  onConnectCloud,
  onDisconnectCloud,
  onSaveToCloud,
  onLoadFromCloud,
  theme,
  toggleTheme
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
      event.target.value = '';
    }
  };

  const balanceColor = balance >= 0 ? 'text-brand-secondary-500' : 'text-brand-accent-500';
  const formattedBalance = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(balance);
  
  const formatSyncTime = (isoString: string | null) => {
    if (!isoString) return 'Never';
    try {
      return new Date(isoString).toLocaleString();
    } catch (e) {
      return 'Invalid date';
    }
  }

  return (
    <header className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg shadow-md rounded-xl p-4 sticky top-4 z-10">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-brand-primary dark:text-brand-primary-400">
          Cash Karo
        </h1>

        <div className="text-center order-first sm:order-none w-full sm:w-auto flex-grow">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Balance</p>
          <p className={`text-4xl font-extrabold ${balanceColor}`}>{formattedBalance}</p>
        </div>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-2">
            <div className="flex items-center gap-2">
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".csv" />
              <button onClick={handleImportClick} className="flex items-center gap-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-200 border border-slate-200 dark:border-slate-600 shadow-sm">
                <UploadIcon className="w-5 h-5" />
                <span>Import</span>
              </button>
              <button onClick={onExport} className="flex items-center gap-2 bg-brand-secondary-500 hover:bg-brand-secondary-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-sm">
                <DownloadIcon className="w-5 h-5" />
                <span>Export</span>
              </button>
            </div>
            
            <div className="border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 my-2 sm:my-0 sm:mx-2 h-1 sm:h-10 w-full sm:w-px"></div>
            
            {!isCloudConnected ? (
              <button onClick={onConnectCloud} className="flex items-center gap-2 bg-brand-primary-600 hover:bg-brand-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-sm">
                <ServerIcon className="w-5 h-5" />
                <span>Connect Cloud</span>
              </button>
            ) : (
                <div className="flex flex-col items-center sm:items-end gap-2">
                    <div className="flex items-center gap-2">
                         <button onClick={onSaveToCloud} disabled={isSyncing} className="flex items-center gap-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-1.5 px-3 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-200 dark:border-slate-600" title="Manual save to cloud">
                            <CloudUploadIcon className="w-5 h-5" />
                            <span>Save</span>
                        </button>
                         <button onClick={onLoadFromCloud} disabled={isSyncing} className="flex items-center gap-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-1.5 px-3 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-200 dark:border-slate-600" title="Load from cloud backup">
                            <CloudDownloadIcon className="w-5 h-5" />
                            <span>Load</span>
                        </button>
                         <button onClick={onDisconnectCloud} className="flex items-center gap-1 text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 p-1" title="Disconnect from Cloud">
                            <XCircleIcon className="w-5 h-5"/>
                        </button>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                        {isSyncing ? 'Syncing...' : `Last sync: ${formatSyncTime(lastSync)}`}
                    </p>
                </div>
            )}
             <button onClick={toggleTheme} className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 ml-2" title="Toggle theme">
              {theme === 'dark' ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;