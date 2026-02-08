export interface TeamMember {
  id: string;
  name: string;
  timezone: string;
}

export function getAllTimezones(): string[] {
  try {
    return Intl.supportedValuesOf("timeZone");
  } catch {
    // Fallback for older browsers
    return [
      "America/New_York",
      "America/Chicago",
      "America/Denver",
      "America/Los_Angeles",
      "America/Sao_Paulo",
      "Europe/London",
      "Europe/Paris",
      "Europe/Berlin",
      "Asia/Dubai",
      "Asia/Kolkata",
      "Asia/Singapore",
      "Asia/Tokyo",
      "Asia/Shanghai",
      "Australia/Sydney",
      "Pacific/Auckland",
      "UTC",
    ];
  }
}

export function getLocalHour(utcHour: number, timezone: string): number {
  const date = new Date();
  date.setUTCHours(utcHour, 0, 0, 0);
  
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "numeric",
    hour12: false,
  });
  
  const localHour = parseInt(formatter.format(date), 10);
  return localHour === 24 ? 0 : localHour;
}

export function isWorkingHour(localHour: number): boolean {
  return localHour >= 9 && localHour < 18;
}

export function getCurrentTime(timezone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function getTimezoneOffset(timezone: string): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    timeZoneName: "shortOffset",
  });
  const parts = formatter.formatToParts(new Date());
  const offset = parts.find(p => p.type === "timeZoneName")?.value || "";
  return offset;
}

export function findGoldenHours(members: TeamMember[]): number[] {
  if (members.length === 0) return [];
  
  const goldenHours: number[] = [];
  
  for (let utcHour = 0; utcHour < 24; utcHour++) {
    const allWorking = members.every(member => {
      const localHour = getLocalHour(utcHour, member.timezone);
      return isWorkingHour(localHour);
    });
    
    if (allWorking) {
      goldenHours.push(utcHour);
    }
  }
  
  return goldenHours;
}

export function formatHourRange(hours: number[]): string {
  if (hours.length === 0) return "No overlap found";
  
  const ranges: string[] = [];
  let start = hours[0];
  let end = hours[0];
  
  for (let i = 1; i <= hours.length; i++) {
    if (i < hours.length && hours[i] === end + 1) {
      end = hours[i];
    } else {
      ranges.push(`${start.toString().padStart(2, "0")}:00-${((end + 1) % 24).toString().padStart(2, "0")}:00`);
      if (i < hours.length) {
        start = hours[i];
        end = hours[i];
      }
    }
  }
  
  return ranges.join(", ") + " UTC";
}
