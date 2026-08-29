
import { CURRENCY_SYMBOLS } from "@/components/setting/options";
import useFinanceStore from "@/store/useFinanceStore";

export const formatSmartCurrency = (amount ,threshold =10000)=>{
  const userCurrency = useFinanceStore.getState().user?.currency || "USD";
  const symbol = CURRENCY_SYMBOLS[userCurrency] || "$";

const num = Number(amount) || 0;
if(Math.abs(num) < threshold){
    return`${symbol} ${num.toLocaleString("en-US",{
        minimumFractionDigits: 2,
        maximumFractionDigits : 2,
    })}`
}


const suffixes = [
    { value: 1e9, symbol: "B" },
    { value: 1e6, symbol: "M" },
    { value: 1e3, symbol: "K" },
  ];

  const matched = suffixes.find(item=>Math.abs(num) >= item.value)

  if (matched) {
    const formatted = (num / matched.value).toFixed(1).replace(/\.0$/, "")
    return `${symbol} ${formatted}${matched.symbol}`
  }
  return `${symbol} ${num.toFixed(2)}`;
}

export const formatCurrency = (amount ,threshold =10000)=>{
  const userCurrency = useFinanceStore.getState().user?.currency || "USD";
  const symbol = CURRENCY_SYMBOLS[userCurrency] || "$";

const num = Number(amount) || 0;
if(Math.abs(num) < threshold){
    return`${symbol} ${num.toLocaleString("en-US",{
        minimumFractionDigits: 0,
        maximumFractionDigits : 0,
    })}`
}


const suffixes = [
    { value: 1e9, symbol: "B" },
    { value: 1e6, symbol: "M" },
    { value: 1e3, symbol: "K" },
  ];

  const matched = suffixes.find(item=>Math.abs(num) >= item.value)

  if (matched) {
    const formatted = (num / matched.value).toFixed(1).replace(/\.0$/, "")
    return `${symbol} ${formatted}${matched.symbol}`
  }
  return `${symbol} ${Math.round(num)}`;
}