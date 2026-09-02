import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useFinanceStore = create(
  persist(
    (set, get) => ({
      // ==========================================
      // 1. RAW STATE
      // ==========================================
      wallets: [],
      transactions: [],
      incomeSources: [],
      isLoading: false,
      subscriptions: [],
      totalSavings: 0, 
      savingsCards: [],
      savingsTransactions: [],
      isSavingsLoading: false,
      savingsError: null,
      user: null,

      // Filter States
      selectedMonth: new Date().getMonth(), // 0-11 or "all"
      selectedYear: new Date().getFullYear(), // e.g. 2026 or "all"
      selectedCategory: "all", // e.g. "food", "bills", or "all"

      resetStore: () => {
        set({
          wallets: [],
          transactions: [],
          incomeSources: [],
          subscriptions: [],
          savingsCards: [],
          savingsTransactions: [],
          totalSavings: 0,
          user: null,
        });
        // Clear persistent local storage key
        localStorage.removeItem("smart-spend-storage");
      },

      // ==========================================
      // 2. USER & FILTER ACTIONS
      // ==========================================

      setUser: (userData) => set({ user: userData }),

      updateUser: (updatedFields) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedFields } : updatedFields,
        })),

      setSelectedMonth: (month) =>
        set({ selectedMonth: month === "all" ? "all" : Number(month) }),

      setSelectedYear: (year) =>
        set({ selectedYear: year === "all" ? "all" : Number(year) }),

      setSelectedCategory: (category) =>
        set({ selectedCategory: category || "all" }),

      // ========================================== 
      // 3. WALLET ACTIONS (CRUD)
      // ==========================================
      setWallets: (wallets) => set({ wallets }),

      addWallet: (newWallet) =>
        set((state) => ({ 
          wallets: [...state.wallets, newWallet],
        })),

      updateWallet: (updatedWallet) =>
        set((state) => ({
          wallets: state.wallets.map((w) =>
            w._id === updatedWallet._id ? updatedWallet : w
          ),
        })),

      archiveWallet: (walletId) =>
        set((state) => ({
          wallets: state.wallets.map((w) =>
            String(w._id) === String(walletId)
              ? { ...w, isArchive: true }
              : w
          ),
        })),

      // ==========================================
      // 4. INCOME ACTIONS
      // ==========================================
      setIncomeSources: (sources) => set({ incomeSources: sources }),

      addIncomeSource: (newSource) =>
        set((state) => ({
          incomeSources: [...state.incomeSources, newSource],
        })),

      updateIncomeSource: (updatedSource) =>
        set((state) => ({
          incomeSources: state.incomeSources.map((source) =>
            source._id === updatedSource._id ? updatedSource : source
          ),
        })),

      deleteIncomeSource: (id) =>
        set((state) => ({
          incomeSources: state.incomeSources.filter((source) => source._id !== id),
        })),

      // ==========================================
      // 5. TRANSACTION ACTIONS
      // ==========================================
      setTransactions: (transactions) => set({ transactions }),

      addTransaction: (newTransaction) =>
        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        })),

      deleteTransaction: (transactionId) =>
        set((state) => ({
          transactions: state.transactions.filter(
            (tx) => String(tx._id) !== String(transactionId)
          ),
        })),

      // ==========================================
      // 6. SUBSCRIPTION ACTIONS
      // ==========================================
      setSubscriptions: (subscriptions) => set({ subscriptions }),

      addSubscription: (newSubscription) =>
        set((state) => ({
          subscriptions: [...(state.subscriptions || []), newSubscription],
        })),

      updateSubscription: (updatedSubscription) =>
        set((state) => ({
          subscriptions: state.subscriptions.map((sub) =>
            sub._id === updatedSubscription._id ? updatedSubscription : sub
          ),
        })),

      removeSubscription: (subscriptionId) =>
        set((state) => ({
          subscriptions: state.subscriptions.filter((sub) => sub._id !== subscriptionId),
        })),

      // ==========================================
      // 7. SAVINGS POOL, GOALS & TRANSACTIONS
      // ==========================================
      setTotalSavings: (amount) => set({ totalSavings: Number(amount) }),

      setSavingsCards: (cards) => set({ savingsCards: cards }),

      addSavingsCard: (newCard) =>
        set((state) => ({
          savingsCards: [...state.savingsCards, newCard],
        })),

      updateSavingsCard: (updatedCard) =>
        set((state) => ({
          savingsCards: state.savingsCards.map((card) =>
            card._id === updatedCard._id ? updatedCard : card
          ),
        })),

      removeSavingsCard: (cardId) =>
        set((state) => ({
          savingsCards: state.savingsCards.filter((card) => card._id !== cardId),
        })),

      setSavingsTransactions: (savingsTransactions) => set({ savingsTransactions }),

      addSavingsTransaction: (newTransaction) =>
        set((state) => ({
          savingsTransactions: [
            newTransaction,
            ...(state.savingsTransactions || []),
          ],
        })),

      // ==========================================
      // 8. DYNAMIC CALCULATORS & GETTERS (Unique)
      // ==========================================
      getTotalSavingsTarget: () => {
        return (get().savingsCards || []).reduce(
          (acc, card) => acc + (card.targetAmount || 0),
          0
        );
      },

      getActiveSubscriptions: () => {
        return (get().subscriptions || []).filter((sub) => sub && sub.status === 'active');
      },

      getTotalMonthlySubscriptions: () => {
        const activeSubs = get().getActiveSubscriptions();
        return activeSubs.reduce((acc, sub) => {
          let normalizedMonthlyAmount = sub.amount || 0;
          if (sub.frequency === 'weekly') {
            normalizedMonthlyAmount = sub.amount * 4.333;
          } else if (sub.frequency === 'yearly') {
            normalizedMonthlyAmount = sub.amount / 12;
          }
          return acc + normalizedMonthlyAmount;
        }, 0);
      },
    }),
    {
      name: 'smart-spend-storage',
    }
  )
);

export default useFinanceStore;