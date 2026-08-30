"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import AddFundsModal from "@/components/savings/AddFunds";
import RemoveFundsModal from "./RemoveFundsModal";
import useFinanceStore from "@/store/useFinanceStore";
import RowActions from "../mywallet/RowActions";
import EditGoalModal from "./EditGoalModal";
import { formatSmartCurrency } from "@/hooks/formatSmartCurrency";
import { CURRENCY_SYMBOLS } from "../setting/options";
import {
  TrendingUp,
  AlertCircle,
  PiggyBank,
  Home,
  Car,
  GraduationCap,
  Heart,
  Baby,
  Laptop,
  Camera,
  Gamepad2,
  ShieldAlert,
  Stethoscope,
  Plane,
  Gift,
  CheckCircle2,
} from "lucide-react";

const GOAL_ICONS = {
  home: Home,
  car: Car,
  education: GraduationCap,
  wedding: Heart,
  baby: Baby,
  laptop: Laptop,
  camera: Camera,
  gamepad: Gamepad2,
  emergency: ShieldAlert,
  health: Stethoscope,
  piggybank: PiggyBank,
  plane: Plane,
  gift: Gift,
};

export default function SavingsCards() {
  const savingsCards = useFinanceStore((state) => state.savingsCards) || [];
  const removeSavingsCard = useFinanceStore((state) => state.removeSavingsCard);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const user = useFinanceStore((state) => state.user);
  const symbol = CURRENCY_SYMBOLS[user?.currency] || "$";

  const handleDelete = async (id) => {
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/savings?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to delete");
      }

      removeSavingsCard(id);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (savingsCards.length === 0) {
    return (
      <div className="text-center py-12 px-4 bg-white rounded-2xl border border-zinc-200/80 shadow-xs">
        <PiggyBank className="w-10 h-10 mx-auto text-zinc-300 mb-2.5 stroke-[1.5]" />
        <p className="text-sm font-semibold text-zinc-800">No savings goals yet</p>
        <p className="text-xs text-zinc-500 mt-0.5">
          Create your first goal to start tracking progress.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  xs:mx-10 2xs:mx-20 sm:mx-0 xl:mx-10 2xl:grid-cols-4 gap-4 sm:gap-5">
      {savingsCards.map((goal) => {
        const iconKey = (goal.categoryIcon || "").toLowerCase().trim();
        const Icon = GOAL_ICONS[iconKey] || PiggyBank;

        const target = Number(goal.targetAmount) || 0;
        const saved = Number(goal.savedAmount) || 0;
        const progressPercentage =
          target > 0 ? Math.min(Math.round((saved / target) * 100), 100) : 0;
        const amountRemaining = Math.max(0, target - saved);

        const isExpired = goal.targetDate
          ? new Date(goal.targetDate).getTime() < Date.now()
          : false;
        const isCompleted = target > 0 && saved >= target;
        const isOnTrack = isCompleted || !isExpired;

        return (
          <Card
            key={goal._id}
            className="border-zinc-200/80 shadow-xs hover:shadow-md transition-all duration-200 rounded-2xl overflow-hidden bg-white flex flex-col justify-between"
          >
            <CardContent className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
              <div>
                {/* Header: Icon, Status Badge, Row Actions */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="p-2 sm:p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Badge
                      variant="secondary"
                      className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-lg border-0 ${
                        isOnTrack
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {isCompleted ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Completed
                        </span>
                      ) : isOnTrack ? (
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          On Track
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Behind
                        </span>
                      )}
                    </Badge>

                    <RowActions
                      item={goal}
                      onDelete={handleDelete}
                      UpdateComponent={EditGoalModal}
                      editLabel="Edit Goal"
                    />
                  </div>
                </div>

                {/* Goal Info & Balance */}
                <div className="mb-4">
                  <h3 className="text-sm sm:text-base font-bold text-zinc-700 truncate leading-snug">
                    {goal.name}
                  </h3>

                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl sm:text-2xl font-bold text-zinc-700 tracking-tight">
                      {formatSmartCurrency(saved, symbol)}
                    </span>
                    <span className="text-xs sm:text-sm text-zinc-400 font-medium">
                      / {formatSmartCurrency(target, symbol)}
                    </span>
                  </div>
                </div>

                {/* Progress Bar & Subtext */}
                <div className="space-y-1.5 mb-5">
                  <div className="flex justify-between text-[11px] sm:text-xs font-medium text-zinc-500">
                    <span className="text-zinc-700 font-semibold">{progressPercentage}%</span>
                    <span>{formatSmartCurrency(amountRemaining, symbol)} left</span>
                  </div>
                  <Progress
                    value={progressPercentage}
                    className="h-1.5 bg-zinc-100 [&>div]:bg-emerald-500 rounded-full"
                  />
                </div>
              </div>

              {/* Action Buttons: Clean Side-by-Side Grid */}
              <div className="flex flex-col gap-2 pt-2 border-t border-zinc-100">
                <AddFundsModal
                  goalName={goal.name}
                  amountRemaining={amountRemaining}
                  goalId={goal._id}
                />
                <RemoveFundsModal
                  goalName={goal.name}
                  amountRemaining={amountRemaining}
                  goalId={goal._id}
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}