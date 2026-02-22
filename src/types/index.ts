// ─── Experiment Configuration ────────────────────────────────────────────────
export interface ExperimentConfig {
  startDate: string;       // ISO date string YYYY-MM-DD
  baselineRhr: number;     // bpm, e.g. 50
  targetRhr: number;       // bpm, e.g. 45
  weekCount: number;       // e.g. 8
  zone2MinutesPerWeekGoal: number;  // e.g. 150
  hiitSessionsPerWeekGoal: number;  // e.g. 2
}

// ─── WHOOP / Treadmill Raw Data ───────────────────────────────────────────────
export interface ZoneDurations {
  zone_zero_milli: number;
  zone_one_milli: number;
  zone_two_milli: number;
  zone_three_milli: number;
  zone_four_milli: number;
  zone_five_milli: number;
}

export interface WorkoutScore {
  strain: number;
  average_heart_rate: number;
  max_heart_rate: number;
  kilojoule: number;
  percent_recorded: number;
  distance_meter: number;
  zone_durations: ZoneDurations;
}

export interface RawWorkout {
  id: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  start: string;
  end: string;
  timezone_offset: string;
  sport_name: string;
  score_state: 'SCORED' | 'PENDING_SCORE' | 'UNSCORABLE';
  score: WorkoutScore | null;
  sport_id: number;
}

export interface RawRecovery {
  cycle_id: string;
  sleep_id: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  score_state: 'SCORED' | 'PENDING_SCORE' | 'UNSCORABLE';
  score: {
    user_calibrating: boolean;
    recovery_score: number;       // 0–100
    resting_heart_rate: number;   // bpm
    hrv_rmssd_milli: number;
    spo2_percentage: number;
    skin_temp_celsius: number;
  } | null;
}

export interface WhoopTokens {
  access_token: string;
  refresh_token: string;
  expires_at: number; // unix ms
}

// ─── Processed / Aggregated Data ─────────────────────────────────────────────
export interface DailyRhr {
  date: string;   // YYYY-MM-DD
  rhr: number;    // bpm
}

export interface WeeklyStats {
  weekNumber: number;         // 1-indexed within experiment
  weekLabel: string;          // e.g. "Week 1 (Jan 1–7)"
  startDate: string;          // YYYY-MM-DD
  endDate: string;            // YYYY-MM-DD
  zone2Minutes: number;       // total Zone 2 minutes
  hiitSessions: number;       // count of HIIT workouts
  avgRhr: number | null;      // average resting HR this week
  zone2Goal: number;          // from config
  hiitGoal: number;           // from config
}

export interface ExperimentSummary {
  currentWeek: number;
  currentRhr: number | null;  // most recent scored RHR
  rhrDelta: number | null;    // currentRhr - baselineRhr (negative = improvement)
  rhrTrend: DailyRhr[];
  weeklyStats: WeeklyStats[];
  totalZone2Minutes: number;
  totalHiitSessions: number;
  projectedRhrAtEnd: number | null;  // linear regression projection
}

// ─── API Response Shapes ──────────────────────────────────────────────────────
export interface WhoopPaginatedResponse<T> {
  records: T[];
  next_token?: string;
}

export interface ApiStatusResponse {
  authenticated: boolean;
  authUrl?: string;
}

export interface ApiSummaryResponse {
  summary: ExperimentSummary;
  config: ExperimentConfig;
}
