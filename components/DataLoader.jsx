"use client";

import { useEffect, useRef } from "react";
import useFinanceStore from "@/store/useFinanceStore";

export default function DataLoader() {
  const hasRun = useRef(false);

  const setWallets = useFinanceStore((state) => state.setWallets);
  const setIncomeSources = useFinanceStore((state) => state.setIncomeSources);
  const setTransactions = useFinanceStore((state) => state.setTransactions);
  const setSubscriptions = useFinanceStore((state) => state.setSubscriptions);
  const setSavingsCards = useFinanceStore((state) => state.setSavingsCards);
  const setSavingsTransactions = useFinanceStore((state) => state.setSavingsTransactions);
  const setUser = useFinanceStore((state) => state.setUser);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const initializeAppData = async () => {
      try {
        const todayStr = new Date().toISOString().split("T")[0];
        const lastRun = localStorage.getItem("last_subscription_process_date");

        // 1. Process subscriptions ONCE per day on boot
        if (lastRun !== todayStr) {
          try {
            const processRes = await fetch("/api/subscriptions/process", {
              method: "POST",
            });
            if (processRes.ok) {
              localStorage.setItem("last_subscription_process_date", todayStr);
            }
          } catch (err) {
            console.error("Subscription process error:", err);
          }
        }

        // 2. Fetch all fresh synced data
        const [walletsRes, incomeRes, txRes, subsRes, savRes, userRes, savTxRes] =
          await Promise.all([
            fetch("/api/wallet"),
            fetch("/api/income"),
            fetch("/api/transaction?limit=50&page=1"),
            fetch("/api/subscriptions"),
            fetch("/api/savings"),
            fetch("/api/settings"),
            fetch("/api/savingsTransaction"),
          ]);

        if (walletsRes.ok) {
          const wData = await walletsRes.json();
          setWallets(wData.wallets || []);
        }
        if (incomeRes.ok) {
          const iData = await incomeRes.json();
          setIncomeSources(iData.incomeSources || []);
        }
        if (txRes.ok) {
          const txData = await txRes.json();
          setTransactions(txData.transactions || []);
        }
        if (subsRes.ok) {
          const subsData = await subsRes.json();
          setSubscriptions(subsData.subscriptions || []);
        }
        if (savRes.ok) {
          const savData = await savRes.json();
          setSavingsCards(savData.savingsCards || []);
        }
        if (userRes.ok) {
          const uData = await userRes.json();
          setUser(uData.user || null);
        }
        if (savTxRes.ok) {
          const savTxData = await savTxRes.json();
          setSavingsTransactions(savTxData.savingsTransactions || []);
        }
      } catch (error) {
        console.error("DataLoader error:", error);
      }
    };

    initializeAppData();
  }, [
    setWallets,
    setIncomeSources,
    setTransactions,
    setSubscriptions,
    setSavingsCards,
    setUser,
    setSavingsTransactions,
  ]);

  return null;
}

export async function syncAndProcessSubscriptions() {
  try {
    // 1. Process pending subscriptions
    await fetch("/api/subscriptions/process", { method: "POST" });

    // 2. Fetch fresh wallets and transactions to reflect balance adjustments
    const [walletsRes, txRes] = await Promise.all([
      fetch("/api/wallet"),
      fetch("/api/transaction?limit=50&page=1"),
    ]);

    if (walletsRes.ok) {
      const wData = await walletsRes.json();
      useFinanceStore.getState().setWallets(wData.wallets || []);
    }

    if (txRes.ok) {
      const txData = await txRes.json();
      useFinanceStore.getState().setTransactions(txData.transactions || []);
    }
  } catch (error) {
    console.error("Failed to sync and process subscriptions:", error);
  }
}