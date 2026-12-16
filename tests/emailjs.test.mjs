import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';
const source=fs.readFileSync(new URL('../public/assets/emailjs-contact.js',import.meta.url),'utf8');
const data={name:'Test Person',email:'test@example.com',message:'Eine ausreichend lange Testanfrage.',service:'webdesign',privacy:true,submissionId:'test-reference'};
function client(fetch){const context={fetch,AbortSignal};vm.runInNewContext(source,context);return context.PetersEmail}
test('EmailJS only sends on explicit call and maps contact and reply fields',async()=>{let calls=0,payload;const api=client(async(url,init)=>{calls++;assert.equal(url,'https://api.emailjs.com/api/v1.0/email/send');payload=JSON.parse(init.body);return new Response('OK')});assert.equal(calls,0);const result=await api.send(data);assert.equal(result.status,'accepted');assert.deepEqual(Object.keys(payload.template_params).sort(),['message','name']);assert.equal(payload.template_params.name,data.name);assert.match(payload.template_params.message,/test@example.com/);assert.match(payload.template_params.message,/Testanfrage/);assert.equal(payload.template_id,'template_osvroo9')});
test('Rejected provider responses and malformed success never confirm delivery',async()=>{for(const response of [new Response('Forbidden',{status:403}),new Response('unexpected'),new Response('OK',{status:500})]){await assert.rejects(client(async()=>response).send(data))}});
test('Honeypot and missing privacy stop transmission; double click sends once',async()=>{let calls=0,release;const api=client(()=>{calls++;return new Promise(resolve=>{release=resolve})});await assert.rejects(api.send({...data,website:'spam'}));await assert.rejects(api.send({...data,privacy:false}));assert.equal(calls,0);const first=api.send(data);await assert.rejects(api.send(data));assert.equal(calls,1);release(new Response('OK'));await first});
test('Live site copies accepted inquiries to inbox, without retrying an accepted email',async()=>{
 const calls=[];
 const context={location:{hostname:'peters-digital-factory.de'},AbortSignal,fetch:async(url,b)=>{calls.push([url,b]);if(calls.length===1)return new Response('OK');throw Error('offline')}};
 vm.runInNewContext(source,context);
 assert.equal((await context.PetersEmail.send(data)).status,'accepted');
 assert.equal(calls.length,2);
 assert.equal(calls[1][0],'https://aquise-theta.vercel.app/api/inbox');
 assert.equal(JSON.parse(calls[1][1].body).email,data.email);
});
