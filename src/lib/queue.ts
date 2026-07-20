export type QueueItemStatus =
  | "queued"
  | "downloading"
  | "converting"
  | "completed"
  | "failed";

export type QueueItemSource = "youtube" | "file";

export interface QueueItem {
  id: string;
  name: string;
  source: QueueItemSource;
  status: QueueItemStatus;
  progress: number;
  error?: string;
}

export function makeId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
