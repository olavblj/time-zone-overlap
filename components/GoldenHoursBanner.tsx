"use client";

import { Clock } from "lucide-react";
import { TeamMember, findGoldenHours, formatHourRange } from "@/lib/timezone-utils";

interface Props {
  members: TeamMember[];
}

export function GoldenHoursBanner({ members }: Props) {
  const goldenHours = findGoldenHours(members);
  
  if (members.length < 2) {
    return null;
  }

  const hasOverlap = goldenHours.length > 0;

  return (
    <div className={`p-4 rounded-lg flex items-center gap-3 ${
      hasOverlap 
        ? "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800" 
        : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
    }`}>
      <Clock className={`w-6 h-6 ${hasOverlap ? "text-yellow-600" : "text-red-600"}`} />
      <div>
        <h3 className={`font-semibold ${hasOverlap ? "text-yellow-800 dark:text-yellow-200" : "text-red-800 dark:text-red-200"}`}>
          {hasOverlap ? "Your team can meet:" : "No overlap found"}
        </h3>
        <p className={`text-sm ${hasOverlap ? "text-yellow-700 dark:text-yellow-300" : "text-red-700 dark:text-red-300"}`}>
          {hasOverlap 
            ? formatHourRange(goldenHours)
            : "Team members don't have overlapping working hours (9am-6pm)"}
        </p>
      </div>
    </div>
  );
}
