import {createServerFn} from '@tanstack/react-start';
import {z} from 'zod';
import {requireSupabaseAuth} from '@/integrations/supabase/auth-middleware';
import {cmsKey,parseCms,readCmsRows} from '@/content/cms-schema';
import type {Json} from '@/integrations/supabase/types';
export const getPublishedContent = createServerFn({method:'GET'}).handler(async()=>{
 const {publicContentClient}=await import('./public-content.server');
 const {data,error}=await publicContentClient().from('site_content').select('key,published,updated_at');
 if(error)throw new Error('تعذر تحميل المحتوى المنشور');const cms=readCmsRows(data ?? []);const {data:contact}=await publicContentClient().from('site_settings').select('phone,whatsapp,email,facebook,instagram').eq('id',1).maybeSingle();if(contact){const {companyRecord}=await import('@/content/company');const base=cms.company ?? companyRecord;cms.company={...base,...Object.fromEntries(Object.entries(contact).filter(([,v])=>!!v)),phoneHref:contact.phone?`tel:${contact.phone.replace(/[^0-9+]/g,'').replace(/^0/,'+20')}`:base.phoneHref};}return cms;
});
export const getAdminContent = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data:staff}=await context.supabase.rpc('is_staff',{_user_id:context.userId});if(!staff)throw new Error('غير مصرح');
 const {data,error}=await context.supabase.from('site_content').select('*');if(error)throw error;return data ?? [];
});
export const saveContent = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>{
 const v=z.object({key:cmsKey,value:z.unknown(),publish:z.boolean(),expected:z.string().nullable()}).parse(input);
 const value=parseCms(v.key,v.value);if(JSON.stringify(value).length>2000000)throw new Error('المحتوى أكبر من الحد المسموح');return {...v,value};
}).handler(async({data,context})=>{
 const {data:staff}=await context.supabase.rpc('is_staff',{_user_id:context.userId});if(!staff)throw new Error('غير مصرح');
 const stamp=new Date().toISOString();const value=JSON.parse(JSON.stringify(data.value)) as NonNullable<Json>;
 if(data.expected){
 const {data:saved,error}=await context.supabase.from('site_content').update({draft:value,...(data.publish?{published:value}:{}),updated_at:stamp}).eq('key',data.key).eq('updated_at',data.expected).select('key').maybeSingle();
 if(error)throw error;if(!saved)throw new Error('تغير المحتوى بواسطة مشرف آخر. أعد التحميل قبل الحفظ');
 } else {const {error}=await context.supabase.from('site_content').insert({key:data.key,draft:value,published:data.publish?value:{},updated_at:stamp});if(error)throw new Error('تعذر الحفظ؛ أعد تحميل أحدث نسخة');}
 return {ok:true};
});
