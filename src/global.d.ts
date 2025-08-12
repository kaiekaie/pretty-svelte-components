interface TimeTracker {
  activity: string;
  startTime: Date;
  id: string;
  elapsedTime?: number;
  stopped?: boolean;
}
