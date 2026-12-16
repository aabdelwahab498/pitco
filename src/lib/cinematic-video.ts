/** Add the asset's public Playback ID here. The supplied Asset ID is intentionally not requested. */
export const MUX_PLAYBACK_ID = "";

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
