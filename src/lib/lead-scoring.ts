/** Shared lead-scoring settings (browser-safe). */
export const CALL_THRESHOLD = 70;
export const IDEAL_CUSTOMER = `- Companies, developers, hotels/resorts, sports clubs, universities or government bodies (not small private homes).
- Large projects: landscaping, irrigation networks, swimming pools, or sports turf, ideally 5,000 m² or more.
- Clear scope and location in Egypt, with a reachable phone or email.`;
export type LeadInput = { name: string; service: string; location: string; message: string; email: string; phone: string };
export type LeadScore = { score: number; summary: string; reasons: string[]; worthCall: boolean };
