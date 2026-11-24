import {createFileRoute} from '@tanstack/react-router';
export const Route=createFileRoute('/api/public/media/$file')({server:{handlers:{GET:async({params})=>{
 if(!/^[0-9a-f-]+\.(jpg|png|webp)$/.test(params.file))return new Response(null,{status:404});
 const path=`/api/public/media/${params.file}`;
 const {publicContentClient}=await import('@/lib/public-content.server');
 const {data:allowed}=await publicContentClient().rpc('media_is_published',{media_path:path});
 if(!allowed)return new Response(null,{status:404});
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data,error}=await supabaseAdmin.storage.from('site-media').download(params.file);
 if(error || !data)return new Response(null,{status:404});
 return new Response(data,{headers:{'Content-Type':data.type,'Cache-Control':'public,max-age=60','X-Content-Type-Options':'nosniff'}});
}}}});
