import { useMemo } from "react";
import useFinanceStore from "@/store/useFinanceStore";

export function useFilteredFinance() {
  const wallets = useFinanceStore((state) => state.wallets) || [];
  const transactions = useFinanceStore((state) => state.transactions) || [];
  const savingsTransactions = useFinanceStore((state) => state.savingsTransactions) || [];
  const incomeSources = useFinanceStore((state) => state.incomeSources) || [];
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const selectedYear = useFinanceStore((state) => state.selectedYear);
  const selectedCategory = useFinanceStore((state) => state.selectedCategory);
  const savingsCards = useFinanceStore((state) => state.savingsCards) || [];

  // 1. Filtered Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const tDate = new Date(t.date || t.createdAt);
      const matchesMonth =
        selectedMonth === "all" || tDate.getMonth() === Number(selectedMonth);
      const matchesYear =
        selectedYear === "all" || tDate.getFullYear() === Number(selectedYear);
      const matchesCategory =
        selectedCategory === "all" ||
        (t.category || "").toLowerCase() === selectedCategory.toLowerCase();

      return matchesMonth && matchesYear && matchesCategory;
    });
  }, [transactions, selectedMonth, selectedYear, selectedCategory]);

  // 2. Filtered Total Spendings (Respects Month/Year/Category filters)
  const totalSpendings = useMemo(() => {
    return filteredTransactions
      .filter((t) => (t.type ? t.type === "expense" : true))
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  }, [filteredTransactions]);

  // 3. Strict Current Month Spendings (Always current calendar month & year)
  const currentMonthSpendings = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return transactions
      .filter((tx) => {
        const txDate = new Date(tx.date || tx.createdAt);
        const isExpense = tx.type ? tx.type === "expense" : true;
        const isThisMonth = txDate.getMonth() === currentMonth;
        const isThisYear = txDate.getFullYear() === currentYear;

        return isExpense && isThisMonth && isThisYear;
      })
      .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0);
  }, [transactions]);

  // 4. Filtered Monthly Savings
  const monthlySavings = useMemo(() => {
    return savingsTransactions
      .filter((t) => {
        const tDate = new Date(t.date || t.createdAt);
        const matchesMonth =
          selectedMonth === "all" || tDate.getMonth() === Number(selectedMonth);
        const matchesYear =
          selectedYear === "all" || tDate.getFullYear() === Number(selectedYear);
        return matchesMonth && matchesYear;
      })
      .reduce(
        (acc, t) =>
          t.type === "addition"
            ? acc + Number(t.amount || 0)
            : acc - Number(t.amount || 0),
        0
      );
  }, [savingsTransactions, selectedMonth, selectedYear]);

  // 5. Total Income
  const totalIncome = useMemo(() => {
    return incomeSources.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [incomeSources]);

  // 6. Savings Breakdown
  const allocatedSavings = useMemo(() => {
    return savingsCards.reduce(
      (sum, card) => sum + (Number(card.savedAmount || card.balance || 0)),
      0
    );
  }, [savingsCards]);

  const totalSavings = useMemo(() => {
    return savingsTransactions.reduce((total, item) => {
      const amount = Number(item.amount) || 0;
      const type = (item.type || "").toLowerCase();

      if (type === "deduction" || type === "withdrawal" || type === "expense") {
        return total - amount;
      }
      if (type === "addition" || type === "deposit" || type === "income") {
        return total + amount;
      }

      return total;
    }, 0);
  }, [savingsTransactions]);

  // Strict Current Calendar Month Savings (Additions minus Deductions)
  const currentMonthSavings = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return (savingsTransactions || []).reduce((total, item) => {
      const tDate = new Date(item.date || item.createdAt);

      const isCurrentMonth =
        !isNaN(tDate.getTime()) &&
        tDate.getMonth() === currentMonth &&
        tDate.getFullYear() === currentYear;

      if (!isCurrentMonth) return total;

      const amount = Number(item.amount) || 0;
      const type = (item.type || "").toLowerCase();

      if (type === "deduction" || type === "withdrawal" || type === "expense") {
        return total - amount;
      }
      if (type === "addition" || type === "deposit" || type === "income") {
        return total + amount;
      }

      return total;
    }, 0);
  }, [savingsTransactions]);

  const unallocatedSavings = useMemo(() => {
    return Math.max(0, (Number(totalSavings) || 0) - (Number(allocatedSavings) || 0) );
  }, [totalSavings, allocatedSavings]);

  // 7. Active Wallets & Allocated Funds
  const activeWallets = useMemo(() => {
    return wallets.filter((wallet) => wallet && wallet.isArchive === false);
  }, [wallets]);

  const allocatedFunds = useMemo(() => {
    return activeWallets.reduce((sum, wallet) => sum + (Number(wallet.balance) || 0), 0);
  }, [activeWallets]);

  // 8. Reconstructed Total Budget Assigned (Remaining Wallet Balances + Already Spent This Month)
  const totalBudgetAssigned = useMemo(() => {
    return Number(allocatedFunds) + Number(currentMonthSpendings);
  }, [allocatedFunds, currentMonthSpendings]);

  // 9. Stable Unallocated Funds (Does not fluctuate when expenses occur)
  const unallocatedFunds = useMemo(() => {
    return Math.max(
      0,
      (Number(totalIncome) || 0) - (Number(totalBudgetAssigned) || 0) - (Number(currentMonthSavings) || 0)
    );
  }, [totalIncome, totalBudgetAssigned, currentMonthSavings]);
 
  return {
    filteredTransactions,
    totalSpendings,
    currentMonthSpendings,
    monthlySavings,
    totalIncome,
    selectedMonth,
    selectedYear,
    selectedCategory,
    totalSavings,
    allocatedSavings,
    unallocatedSavings,
    activeWallets,
    allocatedFunds,
    totalBudgetAssigned,
    unallocatedFunds,
    currentMonthSavings
  };
}