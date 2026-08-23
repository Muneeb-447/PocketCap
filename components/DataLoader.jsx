"use client";
import { useEffect } from "react";
import useFinanceStore from "@/store/useFinanceStore";

export default function DataLoader() {
  const setWallets = useFinanceStore((state) => state.setWallets);
  const setIncomeSources = useFinanceStore((state) => state.setIncomeSources);
  const setTransactions = useFinanceStore((state) => state.setTransactions);
  const setSubscriptions = useFinanceStore((state) => state.setSubscriptions);
  const setSavingsCards = useFinanceStore(state => state.setSavingsCards)
  const updateSavingsCards = useFinanceStore(state => state.updateSavingsCard)
  const setUser = useFinanceStore((state) => state.setUser);
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch both endpoints at the exact same time for maximum speed
        const [walletsRes, incomeRes, txRes, subsRes, savRes , userRes] = await Promise.all([
          fetch("/api/wallet"),
          fetch("/api/income"),
          fetch("/api/transaction?limit=10"),
          fetch("/api/subscriptions"),
          fetch("/api/savings"),
          fetch("/api/settings"),
        ]);

        if (walletsRes.ok) {
          const wData = await walletsRes.json();
          console.log("Wallets data fetched:", wData.wallets);
          setWallets(wData.wallets);
        }

        if (incomeRes.ok) {
          const iData = await incomeRes.json();
          console.log("Income data fetched:", iData.incomeSources);
          setIncomeSources(iData.incomeSources);
        }

        if (txRes.ok) {
          const txData = await txRes.json();
          setTransactions(txData.transactions);
        }
        if (subsRes.ok) {
          const subsData = await subsRes.json();
          setSubscriptions(subsData.subscriptions);
        }

        if (savRes.ok) {
          const savData = await savRes.json();
          setSavingsCards(savData.savingsCards);
        }
        
        if (userRes.ok) {
          const uData = await userRes.json();
          setUser(uData.user);
        }

      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, [setWallets, setIncomeSources, setTransactions, setSubscriptions, setSavingsCards, updateSavingsCards , setUser,]);


  // Inside your DataLoader.jsx useEffect

  useEffect(() => {
    // ... your existing fetchWallets and fetchIncome code ...

    // NEW: The Silent Automation Trigger
    const checkSubscriptions = async () => {
      try {
        // We use POST to trigger the backend math
        const res = await fetch("/api/subscriptions/process", {
          method: "POST"
        });

        // If the server actually processed payments, we should force 
        // the DataLoader to re-fetch the wallets so the UI shows the new balances!
        const data = await res.json();
        if (res.ok && data?.message?.includes("Successfully")) {
          console.log("Automated payments processed!");
          // Call your fetchWallets() and fetchTransactions() functions here again 
          // so Zustand updates the UI instantly with the fresh data!
        }
      } catch (error) {
        console.error("Failed to run automation check", error);
      }
    };

    // Fire the trigger!
    checkSubscriptions();

  }, []);


  // This component is invisible! It just runs the logic in the background.
  return null;
}