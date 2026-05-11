import type { HistoryEntry } from '../types';

const MAX_HISTORY = 50;

export function createHistoryEntry(components: HistoryEntry['components'], connections: HistoryEntry['connections']): HistoryEntry {
  return {
    components: JSON.parse(JSON.stringify(components)),
    connections: JSON.parse(JSON.stringify(connections)),
  };
}

export function pushHistory(
  history: HistoryEntry[],
  historyIndex: number,
  entry: HistoryEntry,
): { history: HistoryEntry[]; historyIndex: number } {
  // Trim any redo states
  const newHistory = history.slice(0, historyIndex + 1);
  newHistory.push(entry);

  // Limit history size
  if (newHistory.length > MAX_HISTORY) {
    newHistory.shift();
    return { history: newHistory, historyIndex: newHistory.length - 1 };
  }

  return { history: newHistory, historyIndex: newHistory.length - 1 };
}

export function canUndo(historyIndex: number): boolean {
  return historyIndex > 0;
}

export function canRedo(history: HistoryEntry[], historyIndex: number): boolean {
  return historyIndex < history.length - 1;
}
