import {useEffect} from 'react';
import {useRouterState} from '@tanstack/react-router';
import {useSiteContent} from '@/content/cms-context';
import {supabase} from '@/integrations/supabase/client';
import {canTrack,onConsentChange,saveChoices} from '@/lib/consent';
import {Button} from '@/components/ui/button';
import {useLocale} from '@/i18n/locale';
type Pixel=((...args:unknown[])=>void)&{callMethod?:(...args:unknown[])=>void;queue:unknown[][];push?:Pixel;loaded:boolean;version:string};
declare global{interface Window{fbq?:Pixel;_fbq?:Pixel;}}
function loadPixel(id:string){
 if(!window.fbq){const fn:Pixel=Object.assign(function(...args:unknown[]){if(fn.callMethod)fn.callMethod.apply(fn,args);else fn.queue.push(args);},{queue:[] as unknown[][],loaded:true,version:'2.0'});fn.push=fn;window.fbq=fn;window._fbq=fn;const s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';s.id='pitco-meta-pixel';document.head.appendChild(s);}
 window.fbq?.('consent','grant');window.fbq?.('init',id,{}, {agent:'lovable'});
}
export function SiteTracking(){
 const pathname=useRouterState({select:s=>s.location.pathname});const cms=useSiteContent();const locale=useLocale();const tracking=cms.tracking;
 useEffect(()=>{if(location.hostname==='localhost' || location.hostname.startsWith('id-preview--'))return;const device=innerWidth<768?'mobile':innerWidth<1024?'tablet':'desktop';void supabase.rpc('record_site_view',{view_path:pathname,view_device:device});},[pathname]);
 useEffect(()=>{let live=true;let sent=false;async function sync(){if(!tracking?.enabled || !tracking.pixelId){window.fbq?.('consent','revoke');return;}const allowed=await canTrack('advertising');if(!live)return;if(!allowed){window.fbq?.('consent','revoke');return;}if(!window.fbq)loadPixel(tracking.pixelId);else window.fbq('consent','grant');if(!sent){window.fbq?.('track','PageView',{}, {eventID:crypto.randomUUID()});sent=true;}}void sync();const off=onConsentChange(()=>{void sync();});return()=>{live=false;off();};},[tracking?.enabled,tracking?.pixelId,pathname]);
 if(!tracking?.enabled)return null;
 return <div className="container-site pt-4 pb-2 text-end"><Button variant="link" size="sm" className="h-auto text-xs text-muted-foreground underline-offset-4 hover:underline" onClick={()=>{saveChoices({advertising:'denied'});window.fbq?.('consent','revoke');}}>{locale==='ar'?'إيقاف تتبّع الإعلانات':'Disable advertising tracking'}</Button></div>;
}
