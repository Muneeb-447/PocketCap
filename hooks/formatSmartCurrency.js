import { format } from "date-fns";

export const formatSmartCurrency = (amount , threshold =10000)=>{
const num = Number(amount) || 0;
if(Math.abs(num) < threshold){
    return`$${num.toLocaleString("en-US",{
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
    return `$${formatted}${matched.symbol}`
  }
  return `$${num.toFixed(2)}`;
}