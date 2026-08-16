import { create } from 'zustand';

const useFinanceStore = create((set) => ({
  // 1. The State (Your Data)
  wallets: [],
  transactions: [],
  isLoading: false,

  // 2. The Actions (Functions to update your data)
  setWallets: (wallets) => set({ wallets }),
  
  // This instantly adds a new wallet to the UI without refreshing the page!
  addWallet: (newWallet) => set((state) => ({ 
    wallets: [...state.wallets, newWallet] 
  })),

  setTransactions: (transactions) => set({ transactions }),
  
  addTransaction: (newTransaction) => set((state) => ({ 
    transactions: [...state.transactions, newTransaction] 
  })),

  incomeSources: [],
  
  // To load existing income sources from the database on page load
  setIncomeSources: (sources) => set({ incomeSources: sources }),
  
  // To instantly add a new row to your table when the user clicks submit
  addIncomeSource: (newSource) => set((state) => ({
    incomeSources: [...state.incomeSources, newSource]
  })),

  // (Bonus) To instantly remove a row if the user deletes an income source
  deleteIncomeSource: (id) => set((state) => ({
    incomeSources: state.incomeSources.filter((source) => source._id !== id)
  })),

  // To instantly update a row in your table after editing
  updateIncomeSource: (updatedSource) => set((state) => ({
    incomeSources: state.incomeSources.map((source) => 
      source._id === updatedSource._id ? updatedSource : source
    )
  })),
  
}));

export default useFinanceStore;