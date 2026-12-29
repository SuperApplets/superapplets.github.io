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
