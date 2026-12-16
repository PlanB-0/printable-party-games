import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'

const decks = [
 ['charades','Charades',60,'charades-generator','Act it out without a word.','Split into teams. One player silently acts out a card. Their team has 60 seconds to guess for a point. Switch teams each round.'],
 ['kids-charades','Kids’ Charades',60,'charades-generator-for-kids','Little moves for young players.','Help the actor read the card in secret. Take turns acting and guessing together. Start with Very Easy cards and skip the timer.'],
 ['drawing','Draw & Guess',60,'pictionary-word-generator','Grab a pencil and race the clock.','Draw the prompt without letters, numbers or gestures. Give your team one minute to guess for a point, then switch artists.'],
 ['would-you-rather','Would You Rather',48,'would-you-rather','Two choices. Pick just one.','Read both choices aloud. On three, hold up one or two fingers to vote. Invite someone from each side to explain their pick.'],
 ['most-likely-to','Most Likely To',36,'most-likely-to','Who comes to mind first?','Read the question. Count down from three and point to your pick together. Share a kind story or skip a card if anyone prefers.'],
 ['never-have-i-ever','Never Have I Ever',36,'never-have-i-ever','Discover a story you haven’t heard.','Start with five fingers up. Read each card aloud. Put a finger down if you’ve done it. Stories are optional. Reset after five cards.']
]
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const write = (path,data) => {
 fs.mkdirSync(path.slice(0,path.lastIndexOf('/')) || '.',{recursive:true})
 fs.writeFileSync(path,data)
}
const seen = new Set()
const sets = decks.map(([key,name,count,url,tag,rules])=>{
 const cards = JSON.parse(fs.readFileSync('cards/en/'+key+'.json'))
 assert.equal(cards.length,count)
 for(const [i,c] of cards.entries()){
  assert.equal(c.id,key+'-'+String(i+1).padStart(3,'0'))
  if(key==='would-you-rather') assert.equal(c.options.length,2)
  const words=c.options||[c.text]
  assert(words.every(w=>w.trim() && !/^[=+@-]/.test(w)) && c.category.trim())
  const norm=words.join('|').toLowerCase()
  assert(!seen.has(norm),norm)
  seen.add(norm)
 }
 return {key,name,count,url,tag,rules,cards}
})
const all={key:'all',name:'All six games',cards:sets.flatMap(s=>s.cards),count:300}
const blank={key:'blank',name:'Blank cards',count:12,tag:'Write your own prompts.',rules:'Print as many copies as you need. Write a prompt on each card, cut along the dotted lines and shuffle.',cards:Array.from({length:12},()=>({text:''}))}
const packs=[...sets,blank,all]
for(const s of [...sets,all]){
 const file='downloads/data/'+s.key
 write(file+'.json',JSON.stringify(s.cards,null,2)+'\n')
 const rows=s.cards.map(c=>[c.id,c.category,c.difficulty||'',c.text||'',...(c.options||['',''])])
 write(file+'.csv','\uFEFFid,category,difficulty,text,option_a,option_b\r\n'+rows.map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n')
 write(file+'.txt',s.cards.map(c=>c.id+' | '+c.category+' | '+(c.text||c.options.join(' OR '))).join('\n')+'\n')
}
function sheets(s){
 let html=''
 for(let i=0;i<s.count;i+=12){
  html+='<section class="sheet">'+s.cards.slice(i,i+12).map(c=>{
   const body=c.options?c.options.map(escape).join('<em>or</em>'):escape(c.text)
   return `<article><small>${s.name}</small><strong class="${c.options?'choice':''}">${body}</strong><footer>${escape([c.category,c.difficulty].filter(Boolean).join(' · '))}<span>partygame.cc</span></footer></article>`
  }).join('')+'</section>'
 }
 return html
}
const fan=`<div class="fan" aria-hidden="true"><b>✦</b><b>✳</b><div>Charades<i>Penguin</i>Animals</div><div>Draw & Guess<i>☀</i>Objects</div><div>Charades<svg viewBox="0 0 120 84" fill="#ffb448" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M12 58Q30 21 69 17Q85 21 103 53Z" fill="#ffd865"/><path d="M12 58Q54 33 103 53L96 68Q47 53 12 58Z"/><path d="M55 23Q82 6 99 37T94 53Q83 24 55 23Z" fill="#fa725a"/><circle cx="49" cy="39" r="6" fill="#fa725a"/><circle cx="73" cy="36" r="5" fill="#fa725a"/><path d="M28 58v12q4 9 7 0V59M63 62v8q4 10 7 0v-7" fill="#ffd865"/></svg><i>Pizza</i>Food &amp; Drink</div></div>`
function page(s){
 const home=s===all, base=home?'./':'../'
 const title=home?'300 Free Printable Party Game Cards':'Printable '+s.name+(s===blank?'':' Cards')
 const grid=sets.concat(blank).map((d,i)=>`<a class="tile t${i}" href="${base}${d.key}/index.html"><span class="badge">${['★','☀','✎','⇄','☞','✦','＋'][i]}</span><small>${d.count} cards · ${d.count/12} ${d.count===12?'page':'pages'}</small><h3>${d.name} ↗</h3>${d.tag}</a>`).join('')
 const controls=`<div class="controls"><select aria-label="Paper size"><option value="a4">A4</option><option value="letter">US Letter</option></select><a class="primary" download href="${base}downloads/a4/${s.key}.pdf">↓ Download ${home?'300 cards (PDF)':'PDF'}</a><button onclick="window.print()">Print now</button></div>`
 const preview=home?sets.map(d=>`<h3>${d.name}</h3><p>${d.rules}</p>${sheets(d)}`).join(''):sheets(s)
 write(home?'./index.html':s.key+'/index.html',`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | PartyGame.cc</title><meta name="description" content="${title}. ${s.tag||'Six games for friends, families and classrooms.'} Download a free ink-saving PDF in A4 or US Letter and print at home.">
<link rel="stylesheet" href="${base}assets/style.css"><style id="paper">@page{size:A4;margin:0}</style>
<body><header><a href="${base}index.html"><b>✦</b> Party Game</a><a href="${home?'https://partygame.cc/':base+'index.html'}">${home?'Play online ↗':'← All games'}</a></header>
<main><div class="hero"><div><small>${home?'6 games &nbsp; / &nbsp; 300 cards &nbsp; / &nbsp; Free forever':s.count+' cards &nbsp; / &nbsp; '+s.count/12+' printable '+(s.count===12?'page':'pages')}</small>
<h1>${home?'Printable<br>party games<span>.</span>':s.name}</h1><p>${home?'Pick a game, print the cards and cut along the lines. No account or special supplies needed.':s.rules}</p>
${controls}<nav><a href="#preview">Preview cards ↓</a> ${s.url?'<a href="https://partygame.cc/'+s.url+'/">Play online ↗</a>':''}</nav></div>${home?fan:'<div class="sample">'+sheets({...s,count:1,cards:[s.cards[0]]})+'</div>'}</div>
${home?'<h2>Pick a game</h2><div class="grid">'+grid+'</div>':''}
<div class="note">Print single-sided at actual size. Match the paper size above and turn off browser headers and footers. Cut along the dotted lines.</div>
${s===blank?'':'<nav>Get the prompts '+['json','csv','txt'].map(ext=>'<a download href="'+base+'downloads/data/'+s.key+'.'+ext+'">'+ext.toUpperCase()+'</a>').join(' ')+'</nav>'}
<details id="preview"><summary>Preview all ${s.count} cards</summary>${preview}</details>
<p class="credit">Made by <a href="https://partygame.cc/">PartyGame.cc</a> · <a href="${base}CONTENT-LICENSE.md">Card credits &amp; license</a></p></main>
<script src="${base}assets/app.js"></script></body></html>`)
}
packs.forEach(page)
execFileSync(process.execPath,['scripts/pdf.js'],{stdio:'inherit'})
