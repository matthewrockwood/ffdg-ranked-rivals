import { getChallengeData } from "@/lib/supabase"; import Dashboard from "@/components/Dashboard";
export const dynamic="force-dynamic";
export default async function Page(){ const data=await getChallengeData(); return <Dashboard {...data}/>; }
