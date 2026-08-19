
import { create } from 'zustand';

const useFinanceStore = create((set, get) => ({
  // ==========================================
  // 1. THE RAW STATE (Holds EVERYTHING)
  // ==========================================
  wallets: [],
  transactions: [],
  incomeSources: [],
  isLoading: false,
  subscriptions: [],
  savings :[],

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

  // ==========================================
  // 2. SUBSCRIPTION ACTIONS
  // ==========================================
  setSubscriptions: (subscriptions) => set({ subscriptions }),

  addSubscription: (newSubscription) => set((state) => ({
    subscriptions: [...state.subscriptions || [], newSubscription]
  })),

  updateSubscription: (updatedSubscription) => set((state) => ({
    subscriptions: state.subscriptions.map((sub) =>
      sub._id === updatedSubscription._id ? updatedSubscription : sub
    )
  })),

  removeSubscription: (subscriptionId) => set((state) => ({
    subscriptions: state.subscriptions.filter((sub) => sub._id !== subscriptionId)
  })),


  // ==========================================
  // 2. SAvings ACTIONS (Pure CRUD)
  // ==========================================
  setSavings: (savings) => set({ savings }),

  addSaving: (newSaving) => set((state) => ({
    savings: [...state.savings, newSaving]
  })),

  updateSaving: (updatedSaving) => set((state) => ({
    savings: state.savings.map((s) =>
      s._id === updatedSaving._id ? updatedSaving : s
    )
  })),

  removeSaving: (savingId) => set((state) => ({
    savings: state.savings.filter((s) => s._id !== savingId)
  })),

   getTotalSavings: () => {
    return (get().savings || []).reduce(
      (acc, saving) => acc + (saving.amount || 0),
      0
    );
  },

  getTotalSavingsTarget: () => {
    return (get().savings || []).reduce(
      (acc, saving) => acc + (saving.targetAmount || 0),
      0
    );
  },

  getRemainingSavings: () => {
    return get().getTotalSavingsTarget() - get().getTotalSavings();
  },

  // ==========================================
  // 3. DYNAMIC CALCULATORS & GETTERS
  // ==========================================
  
  // Filter out 'paused' or 'cancelled' subscriptions
  getActiveSubscriptions: () => {
    return get().subscriptions.filter((sub) => sub && sub.status === 'active');
  },

  // Normalizes weekly, monthly, and yearly bills into a single monthly estimate
  getTotalMonthlySubscriptions: () => {
    const activeSubs = get().getActiveSubscriptions();
    
    return activeSubs.reduce((acc, sub) => {
      let normalizedMonthlyAmount = sub.amount || 0;
      
      if (sub.frequency === 'weekly') {
        normalizedMonthlyAmount = sub.amount * 4.333; // Average weeks in a month
      } else if (sub.frequency === 'yearly') {
        normalizedMonthlyAmount = sub.amount / 12;
      }
      
      return acc + normalizedMonthlyAmount;
    }, 0);
  },
}));


export default useFinanceStore;