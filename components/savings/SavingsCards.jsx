import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import AddFundsModal from "@/components/savings/AddFunds";
import RemoveFundsModal from './RemoveFundsModal';
import useFinanceStore from '@/store/useFinanceStore';
import RowActions from '../mywallet/RowActions';
import EditGoalModal from './EditGoalModal';
import { formatSmartCurrency } from '@/hooks/formatSmartCurrency';
import { TrendingUp, AlertCircle, PiggyBank, Home, Car, GraduationCap, Heart, Baby, Laptop, Camera, Gamepad2, ShieldAlert, Stethoscope, Plane, Gift } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

const GOAL_ICONS = {
  // Major Goals
  home: Home,
  car: Car,
  education: GraduationCap,
  wedding: Heart,
  baby: Baby,

  // Tech & Hobbies
  laptop: Laptop,
  camera: Camera,
  gamepad: Gamepad2,

  // Essentials & Funds
  emergency: ShieldAlert,
  health: Stethoscope,
  piggybank: PiggyBank,

  // Lifestyle
  plane: Plane,
  gift: Gift,
};

const SavingsCards = ({ UpdateComponent }) => {
  const savingsCards = useFinanceStore(state => state.savingsCards)
  const removeSavingsCard = useFinanceStore(state => state.removeSavingsCard)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");


  const currentDate = new Date();

  const handleDelete = async (id) => {

    setIsSubmitting(true)
    setError("")
    try {
      const res = await fetch(`/api/savings?id=${id}`, {
        method: "DELETE",
      })

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to delete");
      }

      const data = await res.json()
      removeSavingsCard(id)

    }
    catch (error) {
      setError(error.message || "An error occurred")
    } finally {
      setIsSubmitting(false)
    }

  }

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {savingsCards.map((goal) => {
        const iconKey = (goal.categoryIcon || "").toLowerCase().trim();
        const Icon = GOAL_ICONS[iconKey] || PiggyBank;
        // The Math Engine: Calculate percentage and remaining amount
        const progressPercentage = Math.min(Math.round((goal.savedAmount / goal.targetAmount) * 100), 100);
        const amountRemaining = goal.targetAmount - goal.savedAmount;
        const isExpired = new Date(goal.targetDate).getTime() < new Date().getTime();
        const isCompleted = (goal.savedAmount || 0) >= (goal.targetAmount || 0);
        const isOnTrack = !isExpired;

        return (
          <Card key={goal._id} className="border-zinc-200 shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow group">
            <CardContent className="p-6">

              {/* Top Row: Icon, Status Badge, and More Options */}
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-emerald-50 rounded-xl">
                  <Icon className="w-6 h-6 text-emerald-600" />
                </div>

                {/* Wrapped the Badge and new Icon in a flex container */}
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className={`text-[10px] uppercase tracking-wider font-semibold ${isOnTrack
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-700'
                      }`}
                  >
                    {isCompleted ? (<span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-600" /> Completed</span>) :
                      
                        isOnTrack?(
                      <span className = "flex items-center gap-1" > <TrendingUp className="w-3 h-3" /> On Track</span>
                  ) : (
                  <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Behind</span>
                    )
                    }
                </Badge>

                <RowActions
                  item={goal}
                  onDelete={handleDelete}
                  UpdateComponent={EditGoalModal}
                  editLabel="Edit Goal"
                />
              </div>
            </div>

            {/* Middle Row: Name and Math */}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-zinc-900">{goal.name}</h3>

              <div className="flex items-end justify-between mt-2">
                <div>
                  <span className="text-2xl font-bold text-zinc-900">{formatSmartCurrency(goal.savedAmount)}</span>
                  <span className="text-sm text-zinc-500 font-medium"> / {formatSmartCurrency(goal.targetAmount)}</span>
                </div>
              </div>
            </div>

            {/* The Shadcn Progress Bar */}
            <div className="space-y-2 mb-8">
              <div className="flex justify-between text-xs font-semibold text-zinc-600">
                <span>{progressPercentage}% Completed</span>
                <span>{formatSmartCurrency(amountRemaining)} to go</span>
              </div>
              {/* Tailwind trick to override default Shadcn color to Emerald */}
              <Progress
                value={progressPercentage}
                className="h-1.75 bg-zinc-100 [&>div]:bg-emerald-500"
              />
            </div>

            {/* Bottom Row: Your original Add/Remove Modals layout */}
            <div className='flex flex-col gap-5'>
              <AddFundsModal className="" goalName={goal.name} amountRemaining={amountRemaining} goalId={goal._id} />
              <RemoveFundsModal className="" goalName={goal.name} amountRemaining={amountRemaining} goalId={goal._id} />
            </div>

          </CardContent>
          </Card>
  );
})}
    </div >
  )
}

export default SavingsCards;