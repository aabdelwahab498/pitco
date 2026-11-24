import { createContext, useContext, useMemo } from 'react';
import { images } from './images';
import { openingSpecialties,workStages } from './photography';
import type { CmsData } from './cms-schema';
export const SiteContentContext = createContext<CmsData>({});
export const useSiteContent = () => useContext(SiteContentContext);
export function useImages(): Record<string,string> {
 const cms=useSiteContent();
 return useMemo(()=>new Proxy({...images,...cms.media} as Record<string,string>,{get:(target,key)=>typeof key==='string' && (/^https:\/\//.test(key)||key.startsWith('/api/public/media/')) ? key : Reflect.get(target,key)}),[cms.media]);
}
export function usePhotography(){const cms=useSiteContent();return {opening:cms.opening ?? openingSpecialties,stages:cms.stages ?? workStages};}
