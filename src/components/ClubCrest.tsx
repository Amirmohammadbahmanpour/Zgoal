import React from "react";

export function ClubCrest({ teamName, size = 28 }: { teamName: string; size?: number }) {
  if (teamName.includes("استقلال")) {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className="shrink-0">
        <path d="M18 5L7 9.5V19c0 6.8 4.7 12.6 11 14 6.3-1.4 11-7.2 11-14V9.5L18 5z" fill="#1D4ED8" stroke="#F8FAFC" strokeWidth="1.6" />
        <path d="M18 9.5l2.2 4.5 4.8.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9-3.5-3.4 4.8-.7z" fill="#FACC15" />
        <circle cx="14" cy="3" r="1.3" fill="#FACC15" />
        <circle cx="22" cy="3" r="1.3" fill="#FACC15" />
      </svg>
    );
  }
  if (teamName.includes("پاس")) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <path d="M16 2L5 6v10c0 7.2 4.7 13.4 11 15 6.3-1.6 11-7.8 11-15V6L16 2z" fill="#15803D" stroke="#BBF7D0" strokeWidth="1.5" />
        <circle cx="16" cy="15" r="6" fill="none" stroke="#F8FAFC" strokeWidth="1.8" />
        <path d="M13 15l2 2 4-4" stroke="#F8FAFC" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (teamName.includes("آریا")) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <path d="M16 2L5 6v10c0 7.2 4.7 13.4 11 15 6.3-1.6 11-7.8 11-15V6L16 2z" fill="#0369A1" stroke="#BAE6FD" strokeWidth="1.5" />
        <path d="M16 8l6 13h-3l-1.3-3h-3.4L13 21h-3l6-13zm0 4.5l-1.2 3.2h2.4L16 12.5z" fill="#F8FAFC" />
      </svg>
    );
  }
  if (teamName.includes("فجر")) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <path d="M16 2L5 6v10c0 7.2 4.7 13.4 11 15 6.3-1.6 11-7.8 11-15V6L16 2z" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
        <path d="M16 7c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="#FDE047" />
      </svg>
    );
  }
  if (teamName.includes("عقاب")) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <path d="M16 2L5 6v10c0 7.2 4.7 13.4 11 15 6.3-1.6 11-7.8 11-15V6L16 2z" fill="#B91C1C" stroke="#FECACA" strokeWidth="1.5" />
        <path d="M9 13l7 4 7-4-2 6-5 3-5-3-2-6z" fill="#F8FAFC" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
      <circle cx="16" cy="16" r="13" fill="#166534" stroke="#4ADE80" strokeWidth="1.6" />
      <path d="M16 8l2 5h5l-4 3 1.5 5-4.5-3-4.5 3 1.5-5-4-3h5z" fill="#FACC15" />
    </svg>
  );
}
