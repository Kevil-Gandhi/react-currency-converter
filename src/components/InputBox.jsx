import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();
  
  return (
    <div className={`backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-4 shadow-lg ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Amount section */}
        <div className="flex-1">
          <label
            htmlFor={amountInputId}
            className="block text-white/90 text-sm font-medium mb-2"
          >
            {label}
          </label>
          <input
            id={amountInputId}
            className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 text-lg font-semibold"
            type="number"
            placeholder="0.00"
            disabled={amountDisable}
            value={amount}
            onChange={(e) =>
              onAmountChange && onAmountChange(Number(e.target.value) || 0)
            }
          />
        </div>

        {/* Currency section */}
        <div className="flex-shrink-0 sm:w-32">
          <label className="block text-white/90 text-sm font-medium mb-2">
            Currency
          </label>
          <select
            className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-3 py-3 text-white cursor-pointer outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 font-medium uppercase"
            value={selectCurrency}
            disabled={currencyDisable}
            onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          >
            {currencyOptions.map((currency) => (
              <option key={currency} value={currency} className="bg-gray-800 text-white">
                {currency.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default InputBox;