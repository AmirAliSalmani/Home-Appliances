import { tokens } from "./tokens";

/** Motion tokens in milliseconds, read from the same JSON that generates the CSS variables. */
const ms = (v: string) => Number.parseFloat(v);
export const duration = {
  press: ms(tokens.motion.duration.press),
  state: ms(tokens.motion.duration.state),
  reveal: ms(tokens.motion.duration.reveal),
  ignite: ms(tokens.motion.duration.ignite),
  scene: ms(tokens.motion.duration.scene),
} as const;

export type MotionEnvironment = {
  /** `prefers-reduced-motion: reduce` */
  reducedMotion: boolean;
  /** `navigator.connection.saveData` */
  saveData?: boolean;
  /** `navigator.deviceMemory` in GB, when the browser reports it */
  deviceMemory?: number;
};

/**
 * Decorative motion (the hero sequence, scroll reveals) runs only when this is true.
 * State feedback such as a toggle changing colour does not depend on it.
 */
export function motionAllowed(env: MotionEnvironment): boolean {
  if (env.reducedMotion) return false;
  if (env.saveData) return false;
  if (env.deviceMemory !== undefined && env.deviceMemory <= 1) return false;
  return true;
}

/** Key used so the first-visit hero sequence plays once per visit. */
export const SCENE_PLAYED_KEY = "ds:scene-played";
