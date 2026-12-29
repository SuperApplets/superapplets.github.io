import {readFileSync} from 'node:fs'
import {Script} from 'node:vm'
import assert from 'node:assert/strict'
const code=readFileSync('tools.js','utf8')
new Script(code)
const {catalog,compute}=Function(code.split('const el=id=>')[0]+';return {catalog,compute}')()
assert.equal(new Set(catalog.map(r=>r[4])).size,catalog.length)
catalog.forEach(([t,h,x,p,s],i)=>assert.ok(readFileSync(s+'/index.html','utf8').includes('data-id="'+i+'"')))
catalog.forEach(([title,h,sample,p],id)=>{
let result=compute(id,sample,Object.values(p).map(v=>String(Array.isArray(v)?v[0]:v)))
if(!result||/NaN|Infinity|undefined/.test(result))throw Error(title+' failed '+result)
console.log(title+': '+result.slice(0,24).replaceAll('\n',' '))
})
assert.equal(compute(0,'A b\na B',[]),'A b')
assert.equal(compute(1,'a b\na b',[]),'2\ta b')
assert.throws(()=>compute(30,'2 | 0',[]))
assert.equal(compute(34,'4 | 2',[]),'2.00×')

const titles=new Set(), descriptions=new Set()
for(const slug of ['',...catalog.map(row=>row[4]+'/')]){
 const page=readFileSync(slug+'index.html','utf8')
 titles.add(page.match(/<title>(.*?)<\/title>/)[1])
 descriptions.add(page.match(/name="description" content="([^"]+)"/)[1])
 const url=page.match(/rel="canonical" href="([^"]+)"/)[1]
 assert.ok(readFileSync('sitemap.xml','utf8').includes('<loc>'+url+'</loc>'))
 const blocks=[...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1]))
 assert.equal(blocks.at(-1).url,url)
 assert.ok(page.includes('og:image'))
 if(slug)assert.ok(page.includes('Worked example')&&blocks[0]['@type']==='BreadcrumbList')
 else assert.ok(page.includes('google-site-verification'))
 for(const [,target] of page.matchAll(/href="\/(.*?)"/g))if(target.endsWith('/'))assert.ok(catalog.some(row=>row[4]+'/'===target))
}
assert.equal(titles.size,catalog.length+1)
assert.equal(descriptions.size,catalog.length+1)

const {calculate,specs} = (await import('./calculators/calculators.js')).default
Object.keys(specs).forEach((k,j)=>assert.equal(calculate(k,10,2),[500,5,5,5000,5,500,5,5,1.25,20][j]))
assert.throws(()=>calculate('pacing',10,0))
assert.throws(()=>calculate('breakeven',1,1))
assert.throws(()=>calculate('cpc',-1,2))
