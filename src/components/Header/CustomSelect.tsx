"use client";

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomSelectProps {
  options: Array<{ label: string; value: string }>;
  onSelectChange?: (value: string) => void;
}

const CustomSelect = ({ options, onSelectChange }: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setSelectedOption((current) => {
      const match = options.find((option) => option.value === current.value);
      return match ?? options[0];
    });
  }, [options]);

  const updateMenuPosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    setMenuStyle({
      position: "fixed",
      top: rect.bottom + 6,
      left: rect.left,
      minWidth: Math.max(rect.width, 176),
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;

    updateMenuPosition();

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen, updateMenuPosition]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleOptionClick = (option: { label: string; value: string }) => {
    setSelectedOption(option);
    onSelectChange?.(option.value);
    setIsOpen(false);
  };

  const menu = (
    <div
      ref={menuRef}
      className={cn(
        "minimal-select__menu minimal-select__menu--portal",
        !isOpen && "minimal-select__menu--hidden"
      )}
      style={menuStyle}
      role="listbox"
      aria-hidden={!isOpen}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="option"
          aria-selected={selectedOption.value === option.value}
          className={cn(
            "minimal-select__option",
            selectedOption.value === option.value &&
              "minimal-select__option--selected"
          )}
          onClick={(e) => {
            e.stopPropagation();
            handleOptionClick(option);
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className={cn("minimal-select", isOpen && "minimal-select--open")}>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          "minimal-select__trigger",
          isOpen && "minimal-select__trigger--open"
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((open) => !open);
        }}
      >
        <span className="minimal-select__label">{selectedOption.label}</span>
        <ChevronDown
          className={cn(
            "minimal-select__chevron size-3.5 shrink-0",
            isOpen && "minimal-select__chevron--open"
          )}
          strokeWidth={2}
          aria-hidden
        />
      </button>

      {mounted && isOpen ? createPortal(menu, document.body) : null}
    </div>
  );
};

export default CustomSelect;
