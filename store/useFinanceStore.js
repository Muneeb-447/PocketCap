
import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // Add this line

const useFinanceStore = create(
  persist((set, get) => ({
    // ==========================================
    // 1. THE RAW STATE (Holds EVERYTHING)
    // ==========================================
    wallets: [],
    transactions: [],
    incomeSources: [],
    isLoading: false,
    subscriptions: [],
    totalSavings: 0,
    selectedMonth: new Date().getMonth(),
    selectedYear: new Date().getFullYear(),

    // Inside your create((set) => ({ ... })) block in useFinanceStore.js

user: null,

// Set full user object on initial fetch
setUser: (userData) => set({ user: userData }),

// Merge updated profile or preference fields
updateUser: (updatedFields) =>
  set((state) => ({
    user: state.user ? { ...state.user, ...updatedFields } : updatedFields,
  })),

    setSelectedMonth: (month) => set({ selectedMonth: Number(month) }),
    setSelectedYear: (year) => set({ selectedYear: Number(year) }),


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

    getTotalSpendings: () => {
      const transactions = get().transactions || [];
      return transactions.reduce((acc, transaction) => acc + (transaction.amount || 0), 0)
    },


    getUnallocatedFunds: () => {
      const totalIncome = get().getTotalIncome();
      const totalAllocated = get().getTotalAllocated();
      const totalSavings = get().totalSavings || 0;
      return totalIncome - totalAllocated - totalSavings;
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


    // -----------------------------------------
    // 1. THE MAIN POOL (Single Number)
    // -----------------------------------------
    // This is the total raw money you've transferred into savings.

    setTotalSavings: (amount) => set({ totalSavings: Number(amount) }),

    // -----------------------------------------
    // 2. THE SAVINGS CARDS (Array)
    // -----------------------------------------
    // This holds all your individual goal cards (Car, Home, etc.)
    savingsCards: [],

    setSavingsCards: (cards) => set({ savingsCards: cards }),

    addSavingsCard: (newCard) => set((state) => ({
      savingsCards: [...state.savingsCards, newCard]
    })),

    updateSavingsCard: (updatedCard) => set((state) => ({
      savingsCards: state.savingsCards.map((card) =>
        card._id === updatedCard._id ? updatedCard : card
      )
    })),

    removeSavingsCard: (cardId) => set((state) => ({
      savingsCards: state.savingsCards.filter((card) => card._id !== cardId)
    })),

    // -----------------------------------------
    // 3. THE CALCULATIONS (Getters)
    // -----------------------------------------

    // ALOCATED: Sums up the funds sitting inside all the individual cards
    getAllocatedSavings: () => {
      return (get().savingsCards || []).reduce(
        (acc, card) => acc + (card.savedAmount || 0),
        0
      );
    },

    // UNALLOCATED: Main Savings Pool - Allocated Funds
    // UNALLOCATED: Main Savings Pool - Allocated Funds
    getUnallocatedSavings: () => {
      // Changed totalSavingsPool to totalSavings to match your state variable!
      return (get().totalSavings || 0) - get().getAllocatedSavings();
    },

    // (Optional) Total target goal across all cards combined
    getTotalSavingsTarget: () => {
      return (get().savingsCards || []).reduce(
        (acc, card) => acc + (card.targetAmount || 0),
        0
      );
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

    getMonthlySpendings: () => {
      const { transactions = [], selectedMonth, selectedYear } = get()
      return transactions.filter(transaction => {
        const tDate = new Date(transaction.date || transaction.createdAt)
        const matchesMonth = (tDate.getMonth() === selectedMonth);
        const matchesYear = (tDate.getFullYear() === selectedYear);
        const isExpense = transaction.type ? transaction.type === "expense" : true;
        return matchesMonth && matchesYear && isExpense;
      })
        .reduce((acc, transaction) => acc + (Number(transaction.amount) || 0), 0)
    },
    // ==========================================
    // 1. STATE VARIABLES
    // ==========================================
    savingsTransactions: [],          // Stores all ledger history
    isSavingsLoading: false,          // Loading state for fetching transactions
    savingsError: null,               // Error tracking

    // ==========================================
    // 2. STATE ACTIONS (SETTERS / MUTATORS)
    // ==========================================

    // Set all fetched savings transactions
    setSavingsTransactions: (savingsTransactions) => set({ savingsTransactions }),

    // Add a single new transaction (used immediately after a successful transfer)
    addSavingsTransaction: (newTransaction) =>
      set((state) => ({
        savingsTransactions: [newTransaction, ...state.savingsTransactions],
      })),

    // Calculates total savings balance (All-time)
    getTotalSavingsBalance: () => {
      const transactions = get().savingsTransactions || [];
      return transactions.reduce((acc, t) => {
        const amount = Number(t.amount) || 0;
        return t.type === "addition" ? acc + amount : acc - amount;
      }, 0);
    },

    // Calculates net savings for the currently selected month and year
    getMonthlySavings: () => {
      const { savingsTransactions = [], selectedMonth, selectedYear } = get();

      return savingsTransactions
        .filter((t) => {
          const tDate = new Date(t.date || t.createdAt);
          const matchesMonth = (tDate.getMonth() === selectedMonth);
          const matchesYear = (tDate.getFullYear() === selectedYear);
          return matchesMonth && matchesYear;
        })
        .reduce((acc, t) => {
          const amount = Number(t.amount) || 0;
          return t.type === "addition" ? acc + amount : acc - amount;
        }, 0);
    },
  }),
    {
      name: 'smart-spend-storage', // The name of the key in localStorage
    }
  )
);




export default useFinanceStore;