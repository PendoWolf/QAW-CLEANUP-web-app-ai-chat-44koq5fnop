// Pendo agent analytics, loaded by the Pendo install snippet. It may be absent,
// for example when the snippet is blocked, so callers use optional chaining.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
