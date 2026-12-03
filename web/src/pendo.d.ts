// Types for the Pendo agent's global, used to send Track Events. The agent is loaded by the
// Pendo install snippet, so it can be missing (for example in local development): call it as
// `window.pendo?.track(...)` so the app keeps working without it.
type PendoTrackValue = string | number | boolean | string[];

interface PendoAgent {
  track: (event: string, properties?: Record<string, PendoTrackValue>) => void;
}

interface Window {
  pendo?: PendoAgent;
}
