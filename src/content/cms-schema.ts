import { z } from 'zod';
const text = z.object({ ar: z.string().max(10000), en: z.string().max(10000) });
export const mediaUrl = z.string().max(1000).refine(v => /^https:\/\//.test(v) || /^\/api\/public\/media\/[0-9a-f-]+\.(jpg|png|webp)$/.test(v), 'استخدم رابط صورة يبدأ بـ https');
const image = z.string().min(1).max(1000).refine(v=>/^[a-zA-Z0-9_-]+$/.test(v)||mediaUrl.safeParse(v).success,'رابط الصورة غير صالح');
const category = z.enum(['resorts','sports','residential','landscape','industrial','institutional','universities']);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(120);
export const projectSchema = z.object({ slug, name:text, category, location:text.optional(), areaM2:z.number().positive().optional(), image, gallery:z.array(image).min(1).max(30), featured:z.boolean().optional(), visible:z.boolean().optional(), description:text.optional() });
const serviceSchema = z.object({ slug,title:text,short:text,intro:text,capabilities:z.array(text).max(40),image,gallery:z.array(image).max(30),relatedCategories:z.array(category),visible:z.boolean().optional() });
const clientSchema = z.object({ name:z.string().min(1).max(200),latin:z.string().max(200).optional(),logoUrl:mediaUrl,logoTone:z.preprocess(v=>v===''?undefined:v,z.enum(['dark']).optional()) });
const workPhoto = z.object({id:z.string().max(150),source:z.string().max(300),category:z.enum(['interior','exterior','execution']),small:mediaUrl,large:mediaUrl,srcSet:z.string().max(2500),width:z.number().positive(),height:z.number().positive(),caption:text,alt:text});
export const cmsSchemas = {
 projects:z.array(projectSchema).max(1000).refine(v=>new Set(v.map(p=>p.slug)).size===v.length,'رابط المشروع مكرر'),
 services:z.array(serviceSchema).max(50).refine(v=>new Set(v.map(p=>p.slug)).size===v.length,'رابط الخدمة مكرر'),
 clients:z.array(clientSchema).max(300),
 company:z.object({name:text,shortName:text,address:text,chairman:z.object({name:text,title:text}),phone:z.string().max(100),phoneHref:z.string().max(150),whatsapp:mediaUrl,facebook:mediaUrl,instagram:mediaUrl,email:z.string().email(),brand:z.string().max(100),tagline:z.string().max(300),founded:z.number().int(),mapUrl:mediaUrl}),
 pages:z.object({ar:z.record(z.record(z.string().max(10000))),en:z.record(z.record(z.string().max(10000)))}),
 media:z.record(mediaUrl),
 opening:z.array(z.object({id:z.string(),label:text,description:text,photos:z.array(workPhoto).min(1).max(50)})).length(4),
 stages:z.array(z.object({id:z.string(),groupId:z.enum(['facades','interiors','landscape','sports']),label:text,before:workPhoto,after:workPhoto})).min(1).max(100),
 tracking:z.object({pixelId:z.string().regex(/^$|^[0-9]{15,16}$/,'رقم البيكسل لازم يكون أرقام فقط وطوله 15 أو 16 رقم'),enabled:z.boolean()}).refine(v=>!v.enabled || v.pixelId.length>=15,'أدخل رقم البيكسل قبل تفعيله'),
} as const;
export type CmsKey = keyof typeof cmsSchemas;
export type CmsData = { [K in CmsKey]?: z.infer<(typeof cmsSchemas)[K]> };
export const cmsKey = z.enum(['projects','services','clients','company','pages','media','opening','stages','tracking']);
export function parseCms(key:CmsKey,value:unknown) { return cmsSchemas[key].parse(value); }
export function readCmsRows(rows:{key:string;published:unknown}[]):CmsData {
 const out: Record<string,unknown>={};
 for(const row of rows) {const k=cmsKey.safeParse(row.key);if(!k.success)continue;const r=cmsSchemas[k.data].safeParse(row.published);if(r.success)out[row.key]=r.data;}
 return out as CmsData;
}
