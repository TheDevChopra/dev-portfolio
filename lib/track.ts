/** Send one event to every analytics tool that is loaded (GA4, Clarity, Vercel). Safe to call anywhere. */
import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number | boolean>;
type W = Window & { gtag?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void };

export function track(name: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  try { w.gtag?.("event", name, props); } catch {}
  try {
    w.clarity?.("event", name);
    for (const [k, v] of Object.entries(props)) w.clarity?.("set", k, String(v));
  } catch {}
  try { vercelTrack(name, props); } catch {}
}
