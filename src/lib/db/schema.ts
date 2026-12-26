export interface VideoProject {
  id: string;
  user_id: string;
  source_url: string;
  title: string;
  status: "pending" | "processing" | "completed" | "failed";
  total_duration: number;
  created_at: string;
}

export interface Clip {
  id: string;
  project_id: string;
  title: string;
  caption: string;
  duration_start: number;
  duration_end: number;
  platform: "tiktok" | "reels" | "shorts";
  status: "pending" | "ready" | "posted";
  created_at: string;
}
