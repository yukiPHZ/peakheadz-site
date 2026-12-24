import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {generate, render, validate, loadData} from '../scripts/generate-connect.mjs';
const data = loadData();
const template = fs.readFileSync(new URL('../templates/connect.html',import.meta.url),'utf8');
function loadProfile(){
  const context={};
  vm.runInNewContext(fs.readFileSync(new URL('../public/assets/market-observer/generated/runtime-package.js',import.meta.url),'utf8'),context);
  return JSON.parse(JSON.stringify(context.MarketObserverRuntimePackage.profiles.peakheadz_brand));
}

test('generated output is current and has unique IDs and verified public links', () => {
  validate(data);
  assert.equal(generate(),fs.readFileSync(new URL('../public/connect.html',import.meta.url),'utf8').replace(/\r\n/g,'\n'));
  assert.equal(data.links.filter(x=>x.category==='social' && x.status==='active').length,9);
  assert.equal(data.links.filter(x=>x.featured && x.status==='active').length,4);
});

test('featured picks lead FEATURED before FOLLOW under the shared tracked CTA contract', () => {
  validate(data);
  assert.deepEqual(data.featuredPicks.map(x => x.id), ['start_ai_nurtures_ai','dake_notion_card']);
  assert.equal(data.featuredPicks[0].accountName,'ピズがボットを育てる');
  assert.ok(data.featuredPicks[0].description.includes('ORCA') && data.featuredPicks[0].description.includes('無料'));
  assert.ok(data.featuredPicks[0].description.includes('菊田幸彦が名付けたChatGPTのDot（ドッツ）「ピズ（PIZ）」'));
  const html = generate();
  const sectionIds = [...html.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]);
  assert.ok(sectionIds.indexOf('featured') < sectionIds.indexOf('follow'));
  assert.match(html, /<a class="primary-action" href="#featured">作品・道具を見つける/);
  assert.ok(html.includes('<a href="https://start.peakheadz.com/shipments/ai-nurtures-ai-20261223/">制作記録を読む'));
  assert.ok(html.includes('人間ひとりとAIの組織で'));
  assert.ok(html.includes('菊田幸彦が名付けたChatGPTのDot（ドッツ、パーソナルAI）「ピズ（PIZ）」'));
  assert.match(html, /<meta name="description" content="[^"]*ChatGPTのDot[^"]*ピズ（PIZ）/);
  const featured = html.slice(html.indexOf('id="featured"'), html.indexOf('id="follow"'));
  assert.deepEqual([...featured.matchAll(/data-mo-cta="([^"]+)"/g)].map(m => m[1]), ['start_ai_nurtures_ai','dake_notion_card','yukiz_youtube','thanks','dake_tools','dake_store']);
  assert.equal((featured.match(/data-mo-cta-group="connect_featured"/g)||[]).length, 6);
  assert.equal((featured.match(/data-placement="featured"/g)||[]).length, 6);
  assert.equal((featured.match(/data-connect-link/g)||[]).length, 6);
  const start = featured.indexOf('data-mo-cta="start_ai_nurtures_ai"');
  const startCard = featured.slice(featured.lastIndexOf('<li>', start), featured.indexOf('</a>', start));
  assert.ok(startCard.includes('<span class="card-label">PEAKHEADZ START</span>'));
  assert.ok(startCard.includes('<span class="card-title">ピズがボットを育てる</span>'));
  assert.ok(startCard.includes('href="https://start.peakheadz.com/shipments/ai-nurtures-ai-20261223/"'));
  assert.ok(!startCard.includes('AIに、AIを育てさせる。'));
  // Hero START CTA shares the destination but stays untracked so the same destination is not counted twice.
  const actionsStart = html.indexOf('class="connect-actions"');
  const heroCtas = html.slice(actionsStart, html.indexOf('</nav>', actionsStart));
  assert.ok(heroCtas.includes('href="https://start.peakheadz.com/shipments/ai-nurtures-ai-20261223/"'));
  assert.ok(!heroCtas.includes('data-mo-cta'));
  const changed = structuredClone(data);
  changed.featuredPicks[0].url = 'javascript:alert(1)';
  assert.throws(()=>validate(changed));
  const planned = structuredClone(data);
  planned.featuredPicks[0].status = 'planned';
  assert.throws(()=>validate(planned), /Featured picks must be active/);
  const dup = structuredClone(data);
  dup.featuredPicks.push(structuredClone(dup.links[0]));
  assert.throws(()=>validate(dup), /duplicate/);
});

test('CONNECT references the pinned central route and fixed CTA ledger IDs',()=>{
  const profile=loadProfile();
  const route=profile.route_contracts['/connect'];
  assert.equal(profile.project_id,'peakheadz_brand');
  assert.equal(route.route_id,'connect');
  assert.equal(route.production_enabled,true);
  assert.equal(route.preview_enabled,false);
  assert.equal(route.reporting_enabled,false);
  assert.deepEqual(route.allowed_events,['page_view','cta_click']);
  for(const row of [...data.links, ...data.featuredPicks].filter(x=>x.status==='active')) {
    assert.equal(route.cta_destinations[row.id],new URL(row.url,'https://peakheadz.com').href);
    assert.ok(profile.aliases.cta_ids.includes(row.id));
  }
  assert.equal(route.cta_destinations.start_ai_nurtures_ai,'https://start.peakheadz.com/shipments/ai-nurtures-ai-20261223/');
  assert.equal(route.cta_destinations.dake_notion_card,'https://dakeapp.com/notion-card/');
  const html=generate();
  for(const name of ['runtime-package.js','market-observer.js','consent-banner.js','profile-observation.js']) assert.equal(html.split(name).length-1,1);
  assert.ok(!html.includes('/assets/js/connect.js'));
  assert.ok(!fs.existsSync(new URL('../public/assets/js/connect.js',import.meta.url)));
});

test('shared bootstrap rejects unknown ID, destination drift and unapproved group',()=>{
  const profile=loadProfile();
  const script=fs.readFileSync(new URL('../public/assets/js/profile-observation.js',import.meta.url),'utf8');
  let click; let listeners=0,initializations=0; const events=[];
  const root={location:new URL('https://peakheadz.com/connect?email=private#private'),document:{body:{getAttribute:()=> 'peakheadz_brand'},addEventListener:(name,fn)=>{listeners++;click=fn;}},MarketObserverRuntimePackage:{profiles:{peakheadz_brand:profile},profileHashes:{peakheadz_brand:'fixture'}},MarketObserver:{init:()=>{initializations++;return {ok:true};},trackPageView:()=>events.push(['page_view']),track:(...args)=>events.push(args)}};
  vm.runInNewContext(script,{window:root});
  vm.runInNewContext(script,{window:root});
  assert.equal(initializations,1); assert.equal(listeners,1);
  const send=(id,href,group)=>click({target:{closest:()=>({href,getAttribute:k=>k==='data-mo-cta'?id:group})}});
  const href=profile.route_contracts['/connect'].cta_destinations.peakheadz_instagram;
  for(const args of [['unknown',href,'connect_follow'],['peakheadz_instagram',href+'?private=1','connect_follow'],['peakheadz_instagram',href,'free_input']])send(...args);
  assert.equal(events.length,1);
  send('peakheadz_instagram',href,'connect_follow');
  assert.equal(events[1][0],'cta_click');
  assert.deepEqual(Object.keys(events[1][1]).sort(),['content_type','cta_group','cta_id','route_id']);
  for(const [id,url] of Object.entries({'start_ai_nurtures_ai':'https://start.peakheadz.com/shipments/ai-nurtures-ai-20261223/','dake_notion_card':'https://dakeapp.com/notion-card/'})) {
    assert.equal(profile.route_contracts['/connect'].cta_destinations[id],url);
    assert.ok(profile.aliases.cta_ids.includes(id));
    const before=events.length;
    send(id,url+'?private=1','connect_featured');
    assert.equal(events.length,before);
    send(id,url,'connect_featured');
    const last=events[events.length-1];
    assert.equal(last[0],'cta_click');
    assert.deepEqual({...last[1]},{cta_id:id,cta_group:'connect_featured',route_id:'connect',content_type:'connect_entry'});
  }
  assert.equal(events.length,4);
  assert.ok(!JSON.stringify(events).includes('private'));
});
test('page-specific SEO, canonical, brand OGP and sitemap are present',()=>{
  const html=generate();
  for(const required of ['<title>PEAKHEADZ CONNECT','name="description"','property="og:title"','property="og:description"','property="og:url" content="https://peakheadz.com/connect"','property="og:image" content="https://peakheadz.com/assets/phzlogo1.png"','name="twitter:card"','rel="canonical" href="https://peakheadz.com/connect"']) assert.ok(html.includes(required),required);
  assert.ok(!html.includes('noindex'));
  assert.ok(fs.existsSync(new URL('../public/assets/phzlogo1.png',import.meta.url)));
  const sitemap=fs.readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
  assert.equal((sitemap.match(/https:\/\/peakheadz.com\/connect/g)||[]).length,1);
  assert.ok(!sitemap.includes('/it-support/') && !sitemap.includes('/quiet-workflow/'));
});
test('ledger changes update output; hidden fields and planned URLs cannot leak', () => {
  const changed = structuredClone(data);
  changed.links[0].accountName = '<script>ledger update</script>';
  changed.links.push({id:'hidden_test',status:'hidden',url:'https://secret.invalid/',accountName:'SECRET_INTERNAL'});
  changed.comingNext.push({id:'planned_test',status:'planned',brand:'PEAKHEADZ',platform:'website',accountName:'承認済み企画',description:'公開準備中',category:'Other Projects',displayOrder:1,announcementApprovedAt:'2026-10-08'});
  const html = render(changed,template);
  assert.ok(html.includes('&lt;script&gt;ledger update&lt;/script&gt;'));
  assert.ok(!html.includes('secret.invalid') && !html.includes('SECRET_INTERNAL'));
  assert.match(html,/準備中/);
  changed.comingNext[0].url = 'https://secret.invalid/';
  assert.throws(()=>render(changed,template),/must not expose URLs/);
  delete changed.comingNext[0].url;
  delete changed.comingNext[0].announcementApprovedAt;
  assert.throws(()=>render(changed,template),/approval/);
});
test('unsafe links, unverified active rows and internal UTMs fail generation', () => {
  for (const url of ['javascript:alert(1)','http://example.com/','https://user:secret@example.com/','/projects/?utm_source=x','https://peakheadz.com/about?utm_campaign=test']) {
    const changed=structuredClone(data); changed.links[0].url=url;
    assert.throws(()=>validate(changed));
  }
  const changed=structuredClone(data); changed.links[0].verifiedAt=null;
  assert.throws(()=>validate(changed),/verification/);
  changed.links[0].verifiedAt='2026-10-08'; changed.analytics.enabled=true;
  assert.throws(()=>validate(changed),/onboarding/);
});


test('public pages have no AdSense loader and keep analytics settings available',()=>{
  const pages=[];
  const walk=dir=>{for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const full=new URL(entry.name+(entry.isDirectory()?'/':''),dir);if(entry.isDirectory())walk(full);else if(entry.name.endsWith('.html'))pages.push(full);}};
  walk(new URL('../public/',import.meta.url));
  for(const file of pages){
    const html=fs.readFileSync(file,'utf8');
    assert.ok(!/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js|<ins[^>]+adsbygoogle/i.test(html),file.pathname);
  }
  for(const file of ['index.html','about.html','information.html','projects/index.html','orbit/index.html','connect.html','instagram/index.html','threads/index.html','x/index.html']){
    const html=fs.readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
    assert.ok(html.includes('href="/privacy/"'),file);
    assert.ok(!html.includes('class="analytics-privacy"'),file);
    assert.ok(!/src="https:\/\/(www\.)?(googletagmanager|google-analytics)\.com/.test(html),file);
  }
});

test('Pages host-only CSP keeps Preview isolated from external scripts and analytics',()=>{
  const headers=fs.readFileSync(new URL('../public/_headers',import.meta.url),'utf8');
  const blocks=headers.trim().split(/\r?\n\r?\n/);
  const allPolicies=blocks.filter(b=>b.includes('Content-Security-Policy:'));
  const policies=allPolicies.filter(b=>/^https:\/\//m.test(b));
  assert.equal(allPolicies.length,3);
  assert.equal(policies.length,2);
  assert.equal(allPolicies.filter(b=>b.startsWith('/youtube/*')).length,1);
  for(const block of policies){
    assert.match(block,/https:\/\/(?:\:preview\.)?peakheadz-site\.pages\.dev\/\*/);
    assert.match(block,/script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-src 'none';/);
    assert.ok(!block.includes('https://peakheadz.com'));
    assert.ok(!block.includes('googlesyndication'));
  }
});
