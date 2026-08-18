import { AlertCircle } from "lucide-react";

export function FormError({ message }) {
  // The magic trick: If there is no error string, this component completely 
  // vanishes and takes up zero space on your screen.
  if (!message) return null; 

  return (
    <div className="flex items-start gap-3 p-4 my-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
      <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
      <p className="opacity-90 leading-relaxed font-medium">{message}</p>
    </div>
  );
}