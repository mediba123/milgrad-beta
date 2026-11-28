import { createClient } from "npm:@supabase/supabase-js@2.49.4";

const origins = new Set((Deno.env.get("MILGRAD_ALLOWED_ORIGINS") || "https://mymilgrad.com,https://www.mymilgrad.com").split(",").map(x=>x.trim()).filter(Boolean));
const url=Deno.env.get("SUPABASE_URL")||"";
const anon=Deno.env.get("SUPABASE_ANON_KEY")||"";
const service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
const opts={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}};
Deno.serve(async(req)=>{
  const origin=req.headers.get("origin")||"";
  const headers:Record<string,string>={"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin"};
  if(origins.has(origin)) Object.assign(headers,{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"authorization, apikey, x-client-info, content-type"});
  const send=(status:number,body:Record<string,unknown>)=>new Response(JSON.stringify(body),{status,headers});
  if(!origins.has(origin))return send(403,{error:"Origin not allowed"});
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
  if(req.method!=="POST")return send(405,{error:"Method not allowed"});
  if(Deno.env.get("MILGRAD_ENABLE_DELETION")!=="true"||!url||!anon||!service)return send(503,{error:"Deletion is not enabled"});
  try{
    const token=req.headers.get("authorization")?.match(/^Bearer ([^\s]+)$/i)?.[1];
    if(!token)return send(401,{error:"Sign in again"});
    const identityClient=createClient(url,anon,opts);
    const identity=await identityClient.auth.getUser(token);
    const user=identity.data.user;
    if(identity.error||!user?.id||!user.email)return send(401,{error:"Sign in again"});
    if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return send(415,{error:"JSON required"});
    // Cap streamed input; never log the password, token, or body.
    const reader=req.body?.getReader(); if(!reader)return send(400,{error:"Invalid request"});
    let size=0;const chunks:Uint8Array[]=[];
    while(true){const part=await reader.read();if(part.done)break;size+=part.value.length;if(size>4096){await reader.cancel();return send(413,{error:"Request too large"});}chunks.push(part.value);}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    let body;try{body=JSON.parse(new TextDecoder().decode(bytes));}catch{return send(400,{error:"Invalid request"});}
    if(!body||body.confirmation!=="DELETE"||typeof body.password!=="string"||!body.password.length||body.password.length>128)return send(400,{error:"Confirmation required"});
    // Reauthenticate server-side; identity comes only from the verified token.
    const reauth=createClient(url,anon,opts);
    const verified=await reauth.auth.signInWithPassword({email:user.email,password:body.password});
    if(verified.error||verified.data.user?.id!==user.id||!verified.data.session){
      if(verified.data.session)await reauth.auth.signOut({scope:"local"});
      return send(403,{error:"Unable to verify current password"});
    }
    // Revoke the newly created verification session before the destructive operation.
    const ended=await reauth.auth.signOut({scope:"local"});
    if(ended.error)return send(503,{error:"Could not complete identity verification"});
    // Existing plan and acceptance rows must have ON DELETE CASCADE foreign keys.
    const admin=createClient(url,service,opts);
    const deleted=await admin.auth.admin.deleteUser(user.id,false);
    if(deleted.error)return send(503,{error:"Deletion could not be confirmed"});
    return send(200,{deleted:true});
  }catch{return send(503,{error:"Deletion could not be confirmed"});}
});
