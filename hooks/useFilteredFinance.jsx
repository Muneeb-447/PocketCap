import { useMemo } from "react";
import useFinanceStore from "@/store/useFinanceStore";

export function useFilteredFinance() {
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

  // 2. Filtered Total Spendings
  const totalSpendings = useMemo(() => {
    return filteredTransactions
      .filter((t) => (t.type ? t.type === "expense" : true))
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  }, [filteredTransactions]);

  // 3. Filtered Monthly Savings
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

  // 4. Total Income
  const totalIncome = useMemo(() => {
    return incomeSources.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [incomeSources]);

   const allocatedSavings = useMemo (()=>{
    return (savingsCards || []).reduce((sum, card) => sum + (Number(card.savedAmount || card.balance || 0)),0)},[savingsCards])


const totalSavings = useMemo(() => {
  return savingsTransactions.reduce((total, item) => {
    const amount = Number(item.amount) || 0;
    
    // If you track type explicitly:
    if (item.type === "deduction" ) {
      return total - amount;
    }
    if(item.type === "addition"){
      return total + amount;
    }
  }, 0);
}, [savingsTransactions]);

  const unallocatedSavings = useMemo(() => {
  return Math.max(0, (Number(totalSavings) || 0) - (Number(allocatedSavings) || 0));
}, [totalSavings, allocatedSavings]);


  return {
    filteredTransactions,
    totalSpendings,
    monthlySavings,
    totalIncome,
    selectedMonth,
    selectedYear,
    selectedCategory,
    totalSavings,
    allocatedSavings,
    unallocatedSavings
  };
}