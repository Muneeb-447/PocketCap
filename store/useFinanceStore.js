import { create } from 'zustand';

const useFinanceStore = create((set , get) => ({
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


  wallets: [],

  // ==========================================
  // DYNAMIC CALCULATORS (Available globally!)
  // ==========================================

  // Swaps out an old wallet with the newly updated one
  updateWallet: (updatedWallet) => set((state) => ({
    wallets: state.wallets.map((w) => 
      w._id === updatedWallet._id ? updatedWallet : w
    )
  })),

  removeWallet: (walletId) => set((state) => ({
  // .filter() loops through the array and keeps everything EXCEPT the one that matches the deleted ID
  wallets: state.wallets.filter((w) => w._id !== walletId)
})),

  getTotalIncome: () => {
    // 1. Grab the current array using get()
    const sources = get().incomeSources || [];
    // 2. Reduce it and return the total
    return sources.reduce((acc, source) => acc + (source.amount || 0), 0);
  },

  getTotalAllocated: () => {
    const wallets = get().wallets || [];
    return wallets.reduce((acc, wallet) => acc + (wallet.balance || 0), 0);
  },

  getUnallocatedFunds: () => {
    // You can even call your other getters inside here!
    const totalIncome = get().getTotalIncome();
    const totalAllocated = get().getTotalAllocated();

    return totalIncome - totalAllocated;
  },

  transactions: [], 


  setTransactions: (transactions) => set({ transactions }),

  addTransaction: (newTransaction) => set((state) => ({
    transactions: [newTransaction, ...state.transactions]
  })),

}));



export default useFinanceStore;