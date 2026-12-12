import { isCleared } from './aptitudeTracks';

// A level is locked until the previous one is cleared (the server decides `unlocked`); a cleared level has reached its pass mark.
export function levelStatus(pattern) {
  if (!pattern.progress.unlocked) return 'locked';
  return isCleared(pattern) ? 'cleared' : 'open';
}

export const bestScore = (pattern) => Math.round(pattern.progress.bestScore || 0);

// One short line under the title: what the learner has to do next, or what they achieved.
export function levelSummary(pattern, status, levelNumber) {
  const best = bestScore(pattern);
  if (status === 'locked') return `Clear Level ${levelNumber - 1} to unlock`;
  if (status === 'cleared') return `Best ${best}% · pass mark ${pattern.passPercentage}%`;
  if (pattern.progress.attemptsCount > 0) return `Best ${best}% · need ${pattern.passPercentage}%`;
  return `Score ${pattern.passPercentage}% to clear`;
}

export const STATUS_LABEL = { locked: 'Locked', cleared: 'Cleared', open: 'Not cleared' };
