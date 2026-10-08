import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Globe, ChevronDown, Check, Search, X } from 'lucide-react';
import { useCurrency } from '@/hooks/useCurrency';
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { SUPPORTED_COUNTRIES } from '@/data/currencyData';
import { toast } from 'sonner';

export const CountryCurrencyPicker: React.FC = () => {
  const { currentCountry, currentCurrency, setCountry } = useCurrency();
  const { data: publicSettings } = usePublicSettingsQuery();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const allowedCurrencies = publicSettings?.currencies;

  const availableCountries = useMemo(() => {
    if (!allowedCurrencies || allowedCurrencies.length === 0) {
      return SUPPORTED_COUNTRIES;
    }
    return SUPPORTED_COUNTRIES.filter((c) =>
      allowedCurrencies.includes(c.currency)
    );
  }, [allowedCurrencies]);

  const filteredCountries = availableCountries.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.currency.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSelectCountry = (code: string, currency: string, name: string) => {
    setCountry(code);
    setIsOpen(false);
    setSearchQuery('');
    toast.success(`Currency switched to ${currency}`, {
      description: `Showing prices for ${name}`,
      duration: 3000,
    });
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button: Clean Currency Display */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-slate-200/90 text-slate-700 hover:text-slate-950 text-xs font-semibold shadow-xs hover:border-slate-300 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#ca9e48]/40"
        title="Change Currency"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="text-slate-800 font-bold tracking-wider">{currentCurrency}</span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-950/15 z-50 overflow-hidden animate-in fade-in duration-150">
          {/* Header */}
          <div className="p-3.5 bg-[#faf8f5] border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#c59e4b]" />
              <span className="text-xs font-bold text-slate-900">Select Country & Currency</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search Box */}
          <div className="p-2.5 border-b border-slate-100 bg-white">
            <div className="relative flex items-center">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search country or currency..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#c59e4b] focus:bg-white transition"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 inset-y-0 my-auto pointer-events-none" />
            </div>
          </div>

          {/* Country List */}
          <div className="max-h-64 overflow-y-auto p-1.5 divide-y divide-slate-50">
            {filteredCountries.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                No matching country or currency found.
              </div>
            ) : (
              filteredCountries.map((item) => {
                const isSelected = currentCountry.code === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleSelectCountry(item.code, item.currency, item.name)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition text-xs ${
                      isSelected
                        ? 'bg-[#faf6ee] text-[#1b3829] font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg leading-none" role="img" aria-label={item.name}>
                        {item.flag}
                      </span>
                      <div>
                        <div className="text-slate-900 font-semibold">{item.name}</div>
                        <div className="text-[11px] text-slate-400">
                          {item.currency} ({item.symbol})
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#c59e4b] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Note */}
          <div className="p-2.5 bg-[#faf8f5] border-t border-slate-100 text-[10px] text-slate-500 text-center">
            Rates auto-synced daily for accurate estimates
          </div>
        </div>
      )}
    </div>
  );
};
