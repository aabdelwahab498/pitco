import {createFileRoute} from "@tanstack/react-router";
import {useEffect,useState} from "react";
import {useQuery,useQueryClient} from "@tanstack/react-query";
import {useServerFn} from "@tanstack/react-start";
import {supabase} from "@/integrations/supabase/client";
import {logOwnAccessEvent} from "@/lib/access-log.functions";
import {Dashboard} from "@/components/admin/Dashboard";
import {Login} from "@/components/admin/AccountPanels";
import {Button} from "@/components/ui/button";
export const Route=createFileRoute("/admin")({head:()=>({meta:[{title:"إدارة الموقع — PITCO"},{name:"description",content:"لوحة PITCO لإدارة المحتوى والصور وطلبات العملاء والتواصل."},{property:"og:title",content:"إدارة الموقع — PITCO"},{property:"og:description",content:"لوحة PITCO لإدارة المحتوى والصور وطلبات العملاء والتواصل."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"},{name:"robots",content:"noindex, nofollow"}]}),component:AdminPage});
function AdminPage(){
 const [state,setState]=useState<{ready:boolean;email:string|null;userId:string|null}>({ready:false,email:null,userId:null});
 useEffect(()=>{let live=true;const apply=(u:{id:string;email?:string}|null|undefined)=>{if(live)setState({ready:true,userId:u?.id ?? null,email:u?.email ?? null});};const {data:sub}=supabase.auth.onAuthStateChange((_e,s)=>apply(s?.user));void supabase.auth.getUser().then(({data})=>apply(data.user));return()=>{live=false;sub.subscription.unsubscribe();};},[]);
 const {ready,userId,email}=state;
 const roles=useQuery({queryKey:["my-roles",userId],enabled:!!userId,queryFn:async()=>{if(!userId)return [];const {data,error}=await supabase.from("user_roles").select("role").eq("user_id",userId);if(error)throw error;return data?.map(r=>r.role) ?? [];}});
 const qc=useQueryClient(),log=useServerFn(logOwnAccessEvent);const staff=!!roles.data?.length;
 useEffect(()=>{if(!userId || !staff)return;const key=`pitco-admin-signin-logged:${userId}`;if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,"1");void log({data:{event:"sign_in"}}).catch(()=>sessionStorage.removeItem(key));},[userId,staff,log]);
 async function signOut(){if(userId)sessionStorage.removeItem(`pitco-admin-signin-logged:${userId}`);await supabase.auth.signOut();qc.clear();}
 if(!ready || (userId && roles.isLoading))return <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">جارٍ تحميل لوحة الإدارة…</div>;
 if(!userId)return <Login/>;
 if(roles.error)return <div className="p-10"><p>تعذر التحقق من الصلاحيات.</p><Button onClick={()=>void roles.refetch()}>إعادة المحاولة</Button></div>;
 if(!staff)return <div dir="rtl" className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background"><p>هذا الحساب ليس لديه صلاحية إدارة الموقع.</p><Button onClick={()=>void signOut()}>تسجيل الخروج</Button></div>;
 return <Dashboard email={email} userId={userId} isOwner={roles.data?.includes("owner") ?? false} signOut={signOut}/>;
}
