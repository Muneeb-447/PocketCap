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

      // removeWallet: (walletId) =>
      //   set((state) => ({
      //     wallets: state.wallets.filter((w) => w._id !== walletId),
      //   })),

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
      // 8. DYNAMIC CALCULATORS & GETTERS
      // ==========================================
      getActiveWallets: () => {
        return (get().wallets || []).filter((wallet) => wallet && wallet.isArchive === false);
      },

      getTotalAllocated: () => {
        const activeWallets = get().getActiveWallets();
        return activeWallets.reduce((acc, wallet) => acc + (wallet.balance || 0), 0);
      },

      getTotalIncome: () => {
        const sources = get().incomeSources || [];
        return sources.reduce((acc, source) => acc + (source.amount || 0), 0);
      },

      getTotalSpendings: () => {
        const transactions = get().transactions || [];
        return transactions.reduce((acc, transaction) => acc + (Number(transaction.amount) || 0), 0);
      },

      getUnallocatedFunds: () => {
        const totalIncome = get().getTotalIncome();
        const totalAllocated = get().getTotalAllocated();
        const totalSavings = get().totalSavings || 0;
        return totalIncome - totalAllocated - totalSavings;
      },

      getAllocatedSavings: () => {
        return (get().savingsCards || []).reduce(
          (acc, card) => acc + (card.savedAmount || 0),
          0
        );
      },

      getUnallocatedSavings: () => {
        return (get().totalSavings || 0) - get().getAllocatedSavings();
      },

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

      getTotalSavingsBalance: () => {
        const transactions = get().savingsTransactions || [];
        return transactions.reduce((acc, t) => {
          const amount = Number(t.amount) || 0;
          return t.type === "addition" ? acc + amount : acc - amount;
        }, 0);
      },

      // --- FILTERED SELECTORS FOR DASHBOARD ---

      // Returns transactions matching the selected month, year, and category
      getFilteredTransactions: () => {
        const { transactions = [], selectedMonth, selectedYear, selectedCategory } = get();

        return transactions.filter((transaction) => {
          const tDate = new Date(transaction.date || transaction.createdAt);
          const matchesMonth =
            selectedMonth === "all" || tDate.getMonth() === Number(selectedMonth);
          const matchesYear =
            selectedYear === "all" || tDate.getFullYear() === Number(selectedYear);
          const matchesCategory =
            selectedCategory === "all" ||
            (transaction.category || "").toLowerCase() === selectedCategory.toLowerCase();

          return matchesMonth && matchesYear && matchesCategory;
        });
      },

      // Monthly/Filtered Spendings computed from transactions
      getMonthlySpendings: () => {
        const filtered = get().getFilteredTransactions();
        return filtered
          .filter((tx) => (tx.type ? tx.type === "expense" : true))
          .reduce((acc, tx) => acc + (Number(tx.amount) || 0), 0);
      },

      // Monthly/Filtered Savings computed from the savingsTransactions ledger
      getMonthlySavings: () => {
        const { savingsTransactions = [], selectedMonth, selectedYear } = get();

        return savingsTransactions
          .filter((t) => {
            const tDate = new Date(t.date || t.createdAt);
            const matchesMonth =
              selectedMonth === "all" || tDate.getMonth() === Number(selectedMonth);
            const matchesYear =
              selectedYear === "all" || tDate.getFullYear() === Number(selectedYear);
            return matchesMonth && matchesYear;
          })
          .reduce((acc, t) => {
            const amount = Number(t.amount) || 0;
            return t.type === "addition" ? acc + amount : acc - amount;
          }, 0);
      },
    }),
    {
      name: 'smart-spend-storage',
    }
  )
);

export default useFinanceStore;