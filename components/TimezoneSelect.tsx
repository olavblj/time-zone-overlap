"use client";

import { useState, useMemo } from "react";
import { getAllTimezones, getTimezoneOffset } from "@/lib/timezone-utils";

interface Props {
  value: string;
  onChange: (tz: string) => void;
}

export function TimezoneSelect({ value, onChange }: Props) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  
  const timezones = useMemo(() => getAllTimezones(), []);
  
  const filtered = useMemo(() => {
    if (!search) return timezones.slice(0, 20);
    const lower = search.toLowerCase();
    return timezones
      .filter(tz => tz.toLowerCase().includes(lower))
      .slice(0, 20);
  }, [timezones, search]);

  return (
    <div className="relative">
      <input
        type="text"
        value={isOpen ? search : value || "Select timezone..."}
        onChange={e => setSearch(e.target.value)}
        onFocus={() => {
          setIsOpen(true);
          setSearch("");
        }}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        placeholder="Search timezone..."
        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                   bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                   focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      {isOpen && (
        <ul className="absolute z-10 w-full mt-1 max-h-60 overflow-auto bg-white dark:bg-gray-800 
                       border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
          {filtered.map(tz => (
            <li
              key={tz}
              onClick={() => {
                onChange(tz);
                setIsOpen(false);
              }}
              className="px-3 py-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700
                         text-gray-900 dark:text-gray-100 flex justify-between"
            >
              <span>{tz.replace(/_/g, " ")}</span>
              <span className="text-gray-500 text-sm">{getTimezoneOffset(tz)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
