import desktopVideo from "@/assets/video/pitco-intro-720.mp4.asset.json";
import mobileVideo from "@/assets/video/pitco-intro-480.mp4.asset.json";

/** Client-supplied opening film, hosted as CDN assets in two sizes. */
export const CINEMATIC_VIDEO = { desktop: desktopVideo.url, mobile: mobileVideo.url } as const;

/** Phones get the lighter file; tablets and desktops the 720p one. */
export function pickCinematicSource(viewportWidth: number): string {
  return viewportWidth < 768 ? CINEMATIC_VIDEO.mobile : CINEMATIC_VIDEO.desktop;
}

export interface VideoConnectionPreference {
  reducedMotion: boolean;
  saveData: boolean;
  effectiveType?: string | undefined;
}

/** Keep the immediate static hero for visitors who ask for less motion or data. */
export function shouldLoadCinematicVideo({
  reducedMotion,
  saveData,
  effectiveType,
}: VideoConnectionPreference): boolean {
  if (reducedMotion || saveData) return false;
  return effectiveType !== "slow-2g" && effectiveType !== "2g";
}
