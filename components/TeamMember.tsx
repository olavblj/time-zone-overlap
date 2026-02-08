"use client";

import { X, Clock } from "lucide-react";
import { TeamMember as TMember, getCurrentTime, getTimezoneOffset } from "@/lib/timezone-utils";
import { useEffect, useState } from "react";

interface Props {
  member: TMember;
  onRemove: () => void;
}

export function TeamMemberCard({ member, onRemove }: Props) {
  const [currentTime, setCurrentTime] = useState(getCurrentTime(member.timezone));
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getCurrentTime(member.timezone));
    }, 1000);
    return () => clearInterval(interval);
  }, [member.timezone]);

  return (
    <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 
                    rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex-1">
        <h3 className="font-medium text-gray-900 dark:text-gray-100">{member.name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {member.timezone.replace(/_/g, " ")} ({getTimezoneOffset(member.timezone)})
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 text-lg font-mono text-blue-600 dark:text-blue-400">
          <Clock className="w-4 h-4" />
          {currentTime}
        </div>
        <button
          onClick={onRemove}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          aria-label="Remove member"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
