"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User, Bell, LogOut, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionRequiredDropdown } from "./action-required-dropdown";
import { getActionRequiredCount } from "./header";

interface UserMenuProps {
  userName: string;
}

export function UserMenu({ userName }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const actionRequiredCount = getActionRequiredCount();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/70 transition-colors"
      >
        <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
          <User className="h-4 w-4 text-primary" />
        </div>
        <span className="text-sm font-medium hidden sm:inline">{userName}</span>
        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-border z-50">
          <div className="p-2">
            <div className="px-3 py-2 mb-2 border-b border-border">
              <p className="text-sm font-medium">{userName}</p>
              <p className="text-xs text-muted-foreground">View profile</p>
            </div>

            <Link
              href="/action-required"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-50 transition-colors text-sm"
              onClick={() => setIsOpen(false)}
            >
              <div className="relative">
                <Bell className="h-4 w-4 text-muted-foreground" />
                {actionRequiredCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center bg-destructive text-destructive-foreground text-[10px] font-semibold rounded-full">
                    {actionRequiredCount > 9 ? "9+" : actionRequiredCount}
                  </span>
                )}
              </div>
              <span>Action Required</span>
              {actionRequiredCount > 0 && (
                <span className="ml-auto text-xs font-semibold text-destructive">{actionRequiredCount}</span>
              )}
            </Link>

            <div className="my-2 border-t border-border" />

            <Link
              href="/logout"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-50 transition-colors text-sm text-muted-foreground"
              onClick={() => setIsOpen(false)}
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

