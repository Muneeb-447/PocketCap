// import { create } from 'zustand';

// const useFinanceStore = create((set, get) => ({
//   // 1. The Raw State (Holds EVERYTHING, including archived wallets)
//   wallets: [],
//   transactions: [],
//   isLoading: false,
//   incomeSources: [],

//   // 2. The Base Actions (Keep these PURE - no filtering here!)
//   setWallets: (wallets) => set({ wallets }),

//   addWallet: (newWallet) => set((state) => ({
//     wallets: [...state.wallets, newWallet]
//   })),

//   updateWallet: (updatedWallet) => set((state) => ({
//     wallets: state.wallets.map((w) =>
//       w._id === updatedWallet._id ? updatedWallet : w
//     )
//   })),

//   removeWallet: (walletId) => set((state) => ({
//     wallets: state.wallets.filter((w) => w._id !== walletId)
//   })),

//   // ... (Your income/transaction actions stay exactly the same) ...

//   // ==========================================
//   // DYNAMIC CALCULATORS & GETTERS (The Magic)
//   // ==========================================

//   // Use this anywhere in your UI that should ONLY show active wallets
//   getActiveWallets: () => {
//     return get().wallets.filter((wallet) => wallet && wallet.isArchive === false);
//   },

//   getTotalAllocated: () => {
//     // Only calculate money from ACTIVE wallets
//     const activeWallets = get().getActiveWallets();
//     return activeWallets.reduce((acc, wallet) => acc + (wallet.balance || 0), 0);
//   },

//   getTotalIncome: () => {
//     const sources = get().incomeSources || [];
//     return sources.reduce((acc, source) => acc + (source.amount || 0), 0);
//   },

//   getUnallocatedFunds: () => {
//     const totalIncome = get().getTotalIncome();
//     const totalAllocated = get().getTotalAllocated();
//     return totalIncome - totalAllocated;
//   },
// }));

// export default useFinanceStore;


import { create } from 'zustand';

const useFinanceStore = create((set, get) => ({
  // ==========================================
  // 1. THE RAW STATE (Holds EVERYTHING)
  // ==========================================
  wallets: [],
  transactions: [],
  incomeSources: [],
  isLoading: false,

  // ==========================================
  // 2. WALLET ACTIONS (Pure CRUD)
  // ==========================================
  setWallets: (wallets) => set({ wallets }),

  addWallet: (newWallet) => set((state) => ({
    wallets: [...state.wallets, newWallet]
  })),

  updateWallet: (updatedWallet) => set((state) => ({
    wallets: state.wallets.map((w) =>
      w._id === updatedWallet._id ? updatedWallet : w
    )
  })),

  removeWallet: (walletId) => set((state) => ({
    wallets: state.wallets.filter((w) => w._id !== walletId)
  })),

  // ==========================================
  // 3. INCOME ACTIONS
  // ==========================================
  setIncomeSources: (sources) => set({ incomeSources: sources }),

  addIncomeSource: (newSource) => set((state) => ({
    incomeSources: [...state.incomeSources, newSource]
  })),

  updateIncomeSource: (updatedSource) => set((state) => ({
    incomeSources: state.incomeSources.map((source) =>
      source._id === updatedSource._id ? updatedSource : source
    )
  })),

  deleteIncomeSource: (id) => set((state) => ({
    incomeSources: state.incomeSources.filter((source) => source._id !== id)
  })),

  // ==========================================
  // 4. TRANSACTION ACTIONS
  // ==========================================
  setTransactions: (transactions) => set({ transactions }),

  addTransaction: (newTransaction) => set((state) => ({
    transactions: [newTransaction, ...state.transactions]
  })),

  // ==========================================
  // 5. DYNAMIC CALCULATORS & GETTERS
  // ==========================================
  
  // Only returns wallets that have NOT been archived
  getActiveWallets: () => {
    return get().wallets.filter((wallet) => wallet && wallet.isArchive === false);
  },

  getTotalAllocated: () => {
    // Only calculate money from ACTIVE wallets
    const activeWallets = get().getActiveWallets();
    return activeWallets.reduce((acc, wallet) => acc + (wallet.balance || 0), 0);
  },

  getTotalIncome: () => {
    const sources = get().incomeSources || [];
    return sources.reduce((acc, source) => acc + (source.amount || 0), 0);
  },

  getUnallocatedFunds: () => {
    const totalIncome = get().getTotalIncome();
    const totalAllocated = get().getTotalAllocated();
    return totalIncome - totalAllocated;
  },
}));

export default useFinanceStore;