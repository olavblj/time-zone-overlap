"use client";

import { TeamMember, getLocalHour, isWorkingHour, findGoldenHours } from "@/lib/timezone-utils";

interface Props {
  members: TeamMember[];
}

export function Timeline({ members }: Props) {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const goldenHours = findGoldenHours(members);

  if (members.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        Add team members to see the timeline
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px]">
        {/* Header row with hours */}
        <div className="flex mb-2">
          <div className="w-32 shrink-0" />
          {hours.map(h => (
            <div
              key={h}
              className={`flex-1 text-center text-xs font-medium py-1 
                ${goldenHours.includes(h) 
                  ? "text-yellow-600 dark:text-yellow-400 font-bold" 
                  : "text-gray-500 dark:text-gray-400"}`}
            >
              {h.toString().padStart(2, "0")}
            </div>
          ))}
        </div>

        {/* Golden hours indicator */}
        <div className="flex mb-4">
          <div className="w-32 shrink-0 text-xs text-gray-500 dark:text-gray-400 pr-2 text-right">
            Golden Hours
          </div>
          {hours.map(h => (
            <div
              key={h}
              className={`flex-1 h-3 ${goldenHours.includes(h) 
                ? "bg-yellow-400 dark:bg-yellow-500" 
                : "bg-gray-100 dark:bg-gray-800"} 
                ${h === 0 ? "rounded-l" : ""} ${h === 23 ? "rounded-r" : ""}`}
            />
          ))}
        </div>

        {/* Member rows */}
        {members.map(member => (
          <div key={member.id} className="flex mb-2">
            <div className="w-32 shrink-0 text-sm text-gray-700 dark:text-gray-300 pr-2 text-right truncate">
              {member.name}
            </div>
            {hours.map(utcHour => {
              const localHour = getLocalHour(utcHour, member.timezone);
              const working = isWorkingHour(localHour);
              const isGolden = goldenHours.includes(utcHour);
              
              return (
                <div
                  key={utcHour}
                  className={`flex-1 h-8 flex items-center justify-center text-xs
                    ${working 
                      ? isGolden 
                        ? "bg-yellow-400 dark:bg-yellow-500 text-yellow-900" 
                        : "bg-green-400 dark:bg-green-600 text-green-900 dark:text-green-100"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"}
                    ${utcHour === 0 ? "rounded-l" : ""} ${utcHour === 23 ? "rounded-r" : ""}`}
                  title={`${member.name}: ${localHour}:00 local`}
                >
                  {localHour}
                </div>
              );
            })}
          </div>
        ))}

        {/* Legend */}
        <div className="flex gap-6 mt-6 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-400 dark:bg-green-600 rounded" />
            <span>Working hours (9-18)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 dark:bg-yellow-500 rounded" />
            <span>Golden hours (all available)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
            <span>Outside working hours</span>
          </div>
        </div>
      </div>
    </div>
  );
}
