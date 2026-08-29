import React from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export function Feedback({ feedback }) {
  if (!feedback) return null;

  // Normalize feedback whether passed as a string or an object { type, message }
  const message = typeof feedback === "object" ? feedback.message : feedback;
  const type = typeof feedback === "object" ? feedback.type : "error";

  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div
      className={`flex items-start gap-3 p-3.5 sm:p-4 my-3 sm:my-4 text-xs sm:text-sm border rounded-xl animate-in fade-in slide-in-from-top-2 duration-300 ${
        isSuccess
          ? "text-emerald-700 bg-emerald-50 border-emerald-200/80"
          : "text-red-700 bg-red-50 border-red-200/80"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0 text-emerald-600" />
      ) : (
        <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0 text-red-600" />
      )}
      <p className="leading-relaxed font-medium">{message}</p>
    </div>
  );
}