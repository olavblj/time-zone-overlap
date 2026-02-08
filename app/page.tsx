"use client";

import { useState, useEffect } from "react";
import { Plus, Share2, Check } from "lucide-react";
import { TeamMember } from "@/lib/timezone-utils";
import { getTeamFromURL, updateURL } from "@/lib/url-state";
import { TimezoneSelect } from "@/components/TimezoneSelect";
import { TeamMemberCard } from "@/components/TeamMember";
import { Timeline } from "@/components/Timeline";
import { GoldenHoursBanner } from "@/components/GoldenHoursBanner";
import { DarkModeToggle } from "@/components/DarkModeToggle";

export default function Home() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [newName, setNewName] = useState("");
  const [newTimezone, setNewTimezone] = useState("");
  const [copied, setCopied] = useState(false);

  // Load from URL on mount
  useEffect(() => {
    const team = getTeamFromURL();
    if (team.length > 0) {
      setMembers(team);
    }
  }, []);

  // Update URL when members change
  useEffect(() => {
    updateURL(members);
  }, [members]);

  const addMember = () => {
    if (!newName.trim() || !newTimezone) return;
    
    const member: TeamMember = {
      id: `member-${Date.now()}`,
      name: newName.trim(),
      timezone: newTimezone,
    };
    
    setMembers(prev => [...prev, member]);
    setNewName("");
    setNewTimezone("");
  };

  const removeMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  const shareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            🌍 Time Zone Overlap
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Find when your remote team can actually meet
          </p>
        </div>
        <DarkModeToggle />
      </div>

      {/* Add member form */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Add Team Member
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Name"
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyDown={e => e.key === "Enter" && addMember()}
          />
          <div className="flex-1">
            <TimezoneSelect value={newTimezone} onChange={setNewTimezone} />
          </div>
          <button
            onClick={addMember}
            disabled={!newName.trim() || !newTimezone}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium
                       hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed
                       flex items-center gap-2 justify-center"
          >
            <Plus className="w-5 h-5" />
            Add
          </button>
        </div>
      </div>

      {/* Team members list */}
      {members.length > 0 && (
        <div className="space-y-3 mb-6">
          {members.map(member => (
            <TeamMemberCard
              key={member.id}
              member={member}
              onRemove={() => removeMember(member.id)}
            />
          ))}
        </div>
      )}

      {/* Golden hours banner */}
      <div className="mb-6">
        <GoldenHoursBanner members={members} />
      </div>

      {/* Timeline */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Working Hours Timeline (UTC)
          </h2>
          {members.length > 0 && (
            <button
              onClick={shareLink}
              className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300
                         rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              {copied ? "Copied!" : "Share"}
            </button>
          )}
        </div>
        <Timeline members={members} />
      </div>

      {/* Footer */}
      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        Working hours: 9:00 AM - 6:00 PM local time • Numbers show local hour for each member
      </p>
    </main>
  );
}
