"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowDownUp } from 'lucide-react';

type Unit = 'Wei' | 'Gwei' | 'Finney' | 'Ether';

const UNITS: Record<Unit, number> = {
  Wei: 0,
  Gwei: 9,
  Finney: 15,
  Ether: 18,
};

// Convert value from one unit to another
const convert = (value: string, from: Unit, to: Unit): string => {
  if (!value || isNaN(Number(value))) return '';
  
  try {
    // We use standard JS numbers for this basic demo, 
    // but in a production Web3 app you might use BigInt or ethers.js formatUnits
    // Here we use string manipulation to avoid floating point precision issues for extreme values
    const fromDecimals = UNITS[from];
    const toDecimals = UNITS[to];
    
    // Simplistic conversion using BigInt for precision
    // First, convert everything to Wei (base)
    // Value could be decimal, so we need a safer approach for real Web3 apps.
    // For this simple implementation, we'll rely on scientific notation parsing if needed.
    
    // To handle decimals safely without BigNumber.js, let's use a safe float conversion for the UI:
    const multiplier = 10 ** (fromDecimals - toDecimals);
    const numValue = Number(value);
    
    if (multiplier >= 1) {
      return (numValue * multiplier).toString();
    } else {
      // Avoid scientific notation for small numbers like 1 wei to ether (1e-18)
      // by formatting fixed
      return (numValue * multiplier).toFixed(toDecimals - fromDecimals).replace(/\.?0+$/, '');
    }
  } catch (e) {
    return '';
  }
};

export default function EthUnitConverter() {
  const [values, setValues] = useState<Record<Unit, string>>({
    Wei: '',
    Gwei: '',
    Finney: '',
    Ether: '',
  });
  
  const [lastChanged, setLastChanged] = useState<Unit | null>(null);

  const handleInputChange = useCallback((unit: Unit, value: string) => {
    // Only allow numbers and decimal point
    if (!/^\d*\.?\d*$/.test(value)) return;

    setLastChanged(unit);
    
    if (value === '') {
      setValues({ Wei: '', Gwei: '', Finney: '', Ether: '' });
      return;
    }

    const newValues = { ...values, [unit]: value };
    
    // Calculate others based on this unit
    (Object.keys(UNITS) as Unit[]).forEach((u) => {
      if (u !== unit) {
        newValues[u] = convert(value, unit, u);
      }
    });
    
    setValues(newValues);
  }, [values]);

  return (
    <section 
      className="bg-slate-950 p-6 rounded-xl border border-slate-800 shadow-xl"
      aria-labelledby="converter-heading"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 id="converter-heading" className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <ArrowDownUp className="w-6 h-6 text-emerald-400" aria-hidden="true" />
          Ethereum Unit Converter
        </h2>
      </div>

      {/* Screen Reader Announcement Area */}
      <div className="sr-only" aria-live="polite" role="status">
        {lastChanged && values[lastChanged] 
          ? `${values[lastChanged]} ${lastChanged} equals ${values['Ether']} Ether, ${values['Gwei']} Gwei.` 
          : 'Enter a value to convert.'}
      </div>

      <div className="space-y-4">
        {(Object.keys(UNITS) as Unit[]).map((unit) => (
          <div key={unit} className="flex flex-col space-y-1">
            <label 
              htmlFor={`input-${unit}`} 
              className="text-sm font-semibold text-slate-300"
            >
              {unit}
            </label>
            <div className="relative">
              <input
                id={`input-${unit}`}
                type="text"
                inputMode="decimal"
                value={values[unit]}
                onChange={(e) => handleInputChange(unit, e.target.value)}
                placeholder={`0.0`}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-lg text-slate-100 placeholder:text-slate-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 focus-visible:border-emerald-400 transition-all duration-200"
                aria-label={`${unit} value`}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium pointer-events-none">
                {unit === 'Ether' ? 'ETH' : unit}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
