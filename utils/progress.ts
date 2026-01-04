export function getStreak(logs: Record<string, boolean>) {
  const dates = Object.keys(logs).sort().reverse();
  let streak = 0;

  for (const d of dates) {
    if (logs[d]) streak++;
    else break;
  }

  return streak;
}
