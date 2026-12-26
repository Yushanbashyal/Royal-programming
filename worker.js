// Cloudflare Worker. Add a secret named ANTHROPIC_API_KEY. Set ORIGIN to your site.
const ORIGIN='https://YOURNAME.github.io';
export default{async fetch(req,env){
  const h={'Access-Control-Allow-Origin':ORIGIN};
  if(req.method!=='POST'||req.headers.get('Origin')!==ORIGIN)return new Response('Forbidden',{status:403,headers:h});
  const {messages,lang}=await req.json();
  if(!Array.isArray(messages)||JSON.stringify(messages).length>6000)return new Response('Bad request',{status:400,headers:h});
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},
    body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:400,messages,system:`You are Royal Programming's website advisor. Reply briefly in language "${lang}". Help choose: business site, online store, portfolio or web app. Do not invent prices, past clients or guarantees; a written quote comes by email.`})});
  const d=await r.json();
  return Response.json({reply:d.content?.find(c=>c.type==='text')?.text||''},{headers:h});
}};
