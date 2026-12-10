import {useQuery,useQueryClient} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import {Button} from '@/components/ui/button';

export function ContactMessages(){
 const qc=useQueryClient();
 const q=useQuery({queryKey:['contact-messages'],queryFn:async()=>{const {data,error}=await supabase.from('contact_messages').select('*').order('created_at',{ascending:false});if(error)throw error;return data ?? [];}});
 const refresh=()=>qc.invalidateQueries({queryKey:['contact-messages']});
 const setStatus=async(id:string,status:string)=>{await supabase.from('contact_messages').update({status}).eq('id',id);refresh();};
 const remove=async(id:string)=>{if(!confirm('حذف الرسالة نهائيًا؟'))return;await supabase.from('contact_messages').delete().eq('id',id);refresh();};
 const rows=q.data ?? [];
 return <section className="space-y-4">
  <div><h2 className="text-2xl font-bold">رسائل التواصل</h2><p className="text-sm text-muted-foreground">الرسائل المرسلة من صفحة «تواصل معنا». الجديد: {rows.filter(r=>r.status==='new').length}</p></div>
  {q.isLoading && <p className="text-sm text-muted-foreground">جارٍ التحميل…</p>}
  {q.error && <p role="alert" className="text-sm text-destructive">تعذّر تحميل الرسائل.</p>}
  {!q.isLoading && rows.length===0 && <p className="rounded-sm border bg-card p-6 text-sm text-muted-foreground">لا توجد رسائل بعد.</p>}
  {rows.map(r=><article key={r.id} className={`rounded-sm border bg-card p-5 ${r.status==='new'?'border-leaf':''}`}>
   <div className="flex flex-wrap items-center justify-between gap-2">
    <div className="min-w-0"><p className="font-semibold">{r.name} {r.status==='new' && <span className="ms-2 rounded-sm bg-leaf px-2 py-0.5 text-xs text-white">جديدة</span>}</p>
    <a href={`tel:${r.phone.replace(/\s/g,'')}`} className="latin text-sm text-leaf" dir="ltr">{r.phone}</a></div>
    <time className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString('ar-EG')}</time>
   </div>
   <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{r.message}</p>
   <div className="mt-4 flex flex-wrap gap-2">
    <Button size="sm" variant="outline" onClick={()=>setStatus(r.id,r.status==='new'?'read':'new')}>{r.status==='new'?'تمييز كمقروءة':'تمييز كجديدة'}</Button>
    <Button size="sm" variant="outline" onClick={()=>remove(r.id)}>حذف</Button>
   </div>
  </article>)}
 </section>;
}
