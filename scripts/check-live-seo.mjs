import { readFileSync } from "node:fs";
const origin="https://ecomtik.com";
const expected=[...readFileSync(new URL("../public/sitemap.xml",import.meta.url),"utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const fetchPage=async url=>fetch(url,{redirect:"follow",signal:AbortSignal.timeout(15000),headers:{"User-Agent":"Ecomtik-SEO-Release-Check/1.0"}});
const sitemap=await fetchPage(origin+"/sitemap.xml");
if(!sitemap.ok)throw Error("Live sitemap HTTP "+sitemap.status);
const live=new Set([...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const missing=expected.filter(u=>!live.has(u));
console.log("Expected canonical URLs:",expected.length,"Live sitemap URLs:",live.size,"Missing:",missing.length);
if(missing.length)console.log("Missing from deployed sitemap:",missing.join("\n"));
const failed=[];
for(let i=0;i<expected.length;i+=6){
 await Promise.all(expected.slice(i,i+6).map(async url=>{
  try{
   const response=await fetchPage(url);
   const html=await response.text();
   const canonical=[...html.matchAll(/<link\b[^>]*>/gi)].find(m=>/\brel=["']canonical["']/i.test(m[0]))?.[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
   const noindex=(response.headers.get("x-robots-tag")??"").includes("noindex")||[...html.matchAll(/<meta\b[^>]*>/gi)].some(m=>/name=["'](?:robots|googlebot)["']/i.test(m[0])&&/noindex/i.test(m[0]));
   if(response.status!==200||response.url!==url||canonical!==url||noindex||!/<h1\b/i.test(html))failed.push({url,status:response.status,final:response.url,canonical,noindex});
  }catch(e){failed.push({url,error:String(e)})}
 }));
}
console.log("Failed URL checks:",JSON.stringify(failed,null,2));
if(missing.length||failed.length)process.exitCode=1;
