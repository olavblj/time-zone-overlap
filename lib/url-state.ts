import { TeamMember } from "./timezone-utils";

export function encodeTeam(members: TeamMember[]): string {
  if (members.length === 0) return "";
  const data = members.map(m => ({ n: m.name, t: m.timezone }));
  return btoa(JSON.stringify(data));
}

export function decodeTeam(encoded: string): TeamMember[] {
  if (!encoded) return [];
  try {
    const data = JSON.parse(atob(encoded)) as Array<{ n: string; t: string }>;
    return data.map((d, i) => ({
      id: `member-${i}-${Date.now()}`,
      name: d.n,
      timezone: d.t,
    }));
  } catch {
    return [];
  }
}

export function updateURL(members: TeamMember[]) {
  const encoded = encodeTeam(members);
  const url = new URL(window.location.href);
  if (encoded) {
    url.searchParams.set("team", encoded);
  } else {
    url.searchParams.delete("team");
  }
  window.history.replaceState({}, "", url.toString());
}

export function getTeamFromURL(): TeamMember[] {
  if (typeof window === "undefined") return [];
  const url = new URL(window.location.href);
  const encoded = url.searchParams.get("team");
  return encoded ? decodeTeam(encoded) : [];
}
