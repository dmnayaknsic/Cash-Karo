import { Transaction } from '../types';

const CLOUD_STORAGE_KEY = 'cash-karo-cloud-backup';
const LATENCY_MS = 500; // Simulate network latency

/**
 * Mock service to simulate cloud storage operations.
 */
export const cloudService = {
  /**
   * Saves transactions to the mock cloud storage (localStorage).
   * @param transactions The array of transactions to save.
   * @returns A promise that resolves with the timestamp of the save operation.
   */
  saveTransactions: (transactions: Transaction[]): Promise<Date> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const dataToSave = JSON.stringify(transactions);
        window.localStorage.setItem(CLOUD_STORAGE_KEY, dataToSave);
        const savedAt = new Date();
        resolve(savedAt);
      }, LATENCY_MS);
    });
  },

  /**
   * Loads transactions from the mock cloud storage.
   * @returns A promise that resolves with the loaded transactions or null if none are found.
   */
  loadTransactions: (): Promise<Transaction[] | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const savedData = window.localStorage.getItem(CLOUD_STORAGE_KEY);
        if (savedData) {
          try {
            const transactions: Transaction[] = JSON.parse(savedData);
            resolve(transactions);
          } catch (e) {
             console.error("Could not parse cloud data:", e);
             resolve(null);
          }
        } else {
          resolve(null);
        }
      }, LATENCY_MS);
    });
  },
};
