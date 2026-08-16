"use client";
import { useEffect } from "react";
import useFinanceStore from "@/store/useFinanceStore";

export default function DataLoader() {
  const setWallets = useFinanceStore((state) => state.setWallets);
  const setIncomeSources = useFinanceStore((state) => state.setIncomeSources);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch both endpoints at the exact same time for maximum speed
        const [walletsRes, incomeRes] = await Promise.all([
          fetch("/api/wallet"),
          fetch("/api/income")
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
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, [setWallets, setIncomeSources]);

  // This component is invisible! It just runs the logic in the background.
  return null; 
}