import {createRequire} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL,fileURLToPath} from 'node:url'
const {chromium}=createRequire(import.meta.url)('playwright')
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'})
const test=process.argv.includes('--test')
try {
 const page=await browser.newPage()
 for(const key of ['all','blank',...fs.readdirSync('cards/en').map(f=>f.slice(0,-5))]){
  const path=(key==='all'?'':key+'/')+'index.html'
  await page.goto(pathToFileURL(path).href)
  if(test && key==='all'){
   await page.setViewportSize({width:375,height:800})
   const direct=await page.pdf({preferCSSPageSize:true})
   assert.equal(direct.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length,25)
   await page.click('a[href="#preview"]')
   await page.locator('details article').first().waitFor()
  }
  const count=await page.locator('details article').count()
  await page.locator('details').evaluate(d=>d.open=true)
  for(const width of [375,1280]){
   await page.setViewportSize({width,height:850})
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path)
  }
  for(const size of ['a4','letter']){
   await page.selectOption('select',size)
   await page.emulateMedia({media:'print'})
   const bad=await page.locator('details article').evaluateAll(cards=>cards.filter(c=>c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1).map(c=>c.innerText))
   assert.deepEqual(bad,[])
   const file='downloads/'+size+'/'+key+'.pdf'
   assert.equal(fileURLToPath(await page.locator('.primary').evaluate(a=>a.href)),process.cwd()+'/'+file)
   if(!test){
    fs.mkdirSync('downloads/'+size,{recursive:true})
    await page.pdf({path:file,preferCSSPageSize:true,tagged:false})
   }
   const pdf=fs.readFileSync(file).toString('latin1')
   assert.equal(pdf.match(/\/Type\s*\/Page\b/g)?.length,count/12,file)
   await page.emulateMedia({media:'screen'})
  }
  for(const link of await page.locator('a').evaluateAll(as=>as.map(a=>a.href).filter(v=>v.startsWith('file:')))){
   if(test) assert(fs.existsSync(fileURLToPath(link)),link)
  }
  console.log(path,count)
 }
}finally{await browser.close()}
