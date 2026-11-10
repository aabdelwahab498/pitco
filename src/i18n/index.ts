import { useLocale, type Locale } from "./locale";
import { messages } from "./messages";

export type Messages = (typeof messages)["ar"];
export const getT = (l: Locale): Messages => messages[l];
/** Active-language UI strings, grouped by namespace: t.common, t.nav, t.home ... */
export const useT = (): Messages => messages[useLocale()];
export * from "./locale";
