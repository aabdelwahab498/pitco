import {useSiteContent} from "@/content/cms-context";
import type {CmsData} from "@/content/cms-schema";
import { useLocale, type Locale } from "./locale";
import { messages } from "./messages";

export type Messages = (typeof messages)["ar"];
export const getT = (l: Locale,cms:CmsData={}): Messages => Object.fromEntries(Object.entries(messages[l]).map(([key,value])=>[key,{...value,...cms.pages?.[l]?.[key]}])) as Messages;
/** Active-language UI strings, grouped by namespace: t.common, t.nav, t.home ... */
export const useT = (): Messages => getT(useLocale(),useSiteContent());
export * from "./locale";
