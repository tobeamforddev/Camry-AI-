import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  description?: string;
}

interface CustomDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  triggerClassName?: string;
  variant?: 'dark' | 'light';
  align?: 'left' | 'right';
  icon?: React.ReactNode;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select option',
  triggerClassName,
  variant = 'dark',
  align = 'left',
  icon,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative inline-block w-full" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={
          triggerClassName ||
          "w-full flex items-center justify-between gap-2 px-3 py-1.5 bg-gray-100/90 hover:bg-gray-200/80 border border-gray-200/80 rounded-lg text-xs font-semibold text-gray-800 font-poppins transition-all cursor-pointer shadow-2xs"
        }
      >
        <div className="flex items-center gap-1.5 truncate">
          {icon && <span className="shrink-0">{icon}</span>}
          <span className="truncate">{selectedOption?.label || placeholder}</span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-500 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Custom Dropdown Menu matching screenshot */}
      {isOpen && (
        <div
          className={`absolute z-50 mt-1.5 min-w-[170px] w-full rounded-2xl p-2 shadow-2xl border transition-all animate-in fade-in zoom-in-95 duration-150 ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${
            variant === 'dark'
              ? 'bg-[#383a3f] border-gray-600/60 text-white shadow-black/40'
              : 'bg-white border-gray-200 text-gray-800 shadow-xl'
          }`}
        >
          <div className="space-y-0.5 max-h-64 overflow-y-auto">
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-medium font-poppins flex items-center gap-2 transition-all cursor-pointer ${
                    variant === 'dark'
                      ? isSelected
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-gray-200 hover:bg-white/10 hover:text-white'
                      : isSelected
                      ? 'bg-gray-100 text-gray-900 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="w-4 h-4 flex items-center justify-center shrink-0">
                    {isSelected && (
                      <Check
                        className={`w-3.5 h-3.5 stroke-[2.5] ${
                          variant === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}
                      />
                    )}
                  </div>
                  {option.icon && <span className="shrink-0">{option.icon}</span>}
                  <div className="truncate flex-1">
                    <div>{option.label}</div>
                    {option.description && (
                      <div
                        className={`text-[10px] ${
                          variant === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        {option.description}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
