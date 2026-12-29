const catalog=[["Duplicate keyword remover","Keep first spelling while ignoring case and extra whitespace.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{},"keyword-deduplicator"],["Repeated phrase finder","Count lines containing each repeated two-word phrase.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{},"phrase-counter"],["Keyword grouper","Group by the first matching seed word. Use comma-separated seeds.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Seeds":"Tampa,Orlando"},"keyword-grouper"],["Keyword combination generator","Enter comma-separated alternatives per line. Combine one item from each line.","best,local\npizza,bagels\nTampa,Orlando",{},"keyword-combination-generator"],["Keyword permuter","Generate every word order for up to seven words.","Tampa pizza delivery",{},"keyword-permuter"],["Keyword density","Count words and their share of all words.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{},"keyword-density"],["N-gram analyzer","Count overlapping sequences within each line.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Words":3},"n-gram-analyzer"],["Long-tail keyword filter","Keep terms with at least the selected word count.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Minimum words":3},"long-tail-keyword-filter"],["Keyword exclusion filter","Remove lines containing any comma-separated phrase.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Exclude":"Orlando,near me"},"keyword-exclusion-filter"],["Keyword intent sorter","Label likely intent using English cue words. Review ambiguous terms.","buy shoes\nhow to cook\nbest pizza\nlogin",{},"keyword-intent-sorter"],["Match type generator","Wrap bare keywords in exact or phrase match notation.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Match":["exact","phrase"]},"match-type-generator"],["Negative keyword conflict finder","Flag keywords containing a complete negative phrase, using literal word order.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Negatives":"near me,Orlando"},"negative-keyword-conflict-finder"],["Ad headline length checker","Show remaining characters against your chosen limit. Counts Unicode code points.","pizza delivery Tampa\nPizza delivery Tampa\npizza delivery Orlando\npizza near me",{"Limit":30},"ad-headline-length-checker"],["Bulk UTM builder","Set source, medium and campaign on each URL. Keep unrelated parameters.","https://example.com/pizza?utm_source=ads&city=Tampa",{"Source":"newsletter","Medium":"email","Campaign":"winter"},"bulk-utm-builder"],["Tracking parameter cleaner","Remove UTM tags, gclid, msclkid and fbclid from links.","https://example.com/pizza?utm_source=ads&city=Tampa",{},"tracking-parameter-cleaner"],["Campaign name builder","Combine pipe-separated campaign dimensions into normalized labels.","US | Search | Pizza | Winter",{"Separator":["_","-","."]},"campaign-name-builder"],["URL slug generator","Turn titles into lowercase URL segments, one per line.","Fresh pizza in Tampa",{},"url-slug-generator"],["Canonical tag generator","Create HTML canonical tags from absolute page URLs.","https://example.com/pizza?utm_source=ads&city=Tampa",{},"canonical-tag-generator"],["Sitemap generator","Generate a deduplicated XML sitemap for a single host.","https://example.com/pizza?utm_source=ads&city=Tampa",{},"sitemap-generator"],["Hreflang generator","Enter language code | full URL per line for one translation group.","en-US | https://example.com/us\nen-GB | https://example.com/uk",{},"hreflang-generator"],["Redirect map builder","Create a two-column CSV from old URL | new URL pairs.","https://example.com/old | https://example.com/new",{},"redirect-map-builder"],["Robots file builder","Enter one path per line to disallow for all crawlers. Review before deploying.","/staging/\n/drafts/",{},"robots-file-builder"],["Local landing page titles","Enter one location per line to preview localized headings.","Tampa\nOrlando",{"Service":"Pizza delivery","Brand":"Example Kitchen"},"local-landing-page-titles"],["Local business schema","Generate JSON-LD objects from business name | location URL pairs.","Tampa | https://example.com/tampa",{},"local-business-schema"],["FAQ schema generator","Build FAQPage JSON-LD from question | answer pairs.","Do you deliver? | Yes, within Tampa.",{},"faq-schema-generator"],["Search snippet preview","Preview plain text title, URL and description with editorial length hints.","Fresh pizza in Tampa",{"URL":"https://example.com/","Description":"Explore the menu and order online."},"search-snippet-preview"],["Domain frequency report","Count hostnames across a list of URLs.","https://example.com/pizza?utm_source=ads&city=Tampa",{},"domain-frequency-report"],["URL depth report","Count path segments and flag the deepest URLs first.","https://example.com/pizza?utm_source=ads&city=Tampa",{},"url-depth-report"],["Open Graph tags","Create basic sharing tags for a title, page and image.","Fresh pizza in Tampa",{"Page":"https://example.com/","Image":"https://example.com/photo.jpg"},"open-graph-tags"],["Anchor text report","Find repeated link labels across label | destination pairs.","Tampa | https://example.com/tampa",{},"anchor-text-report"],["Click-through rate","Enter clicks | impressions per line. Use plain numbers and consistent currency units.","85 | 2000",{},"click-through-rate"],["Cost per click","Enter spend | clicks per line. Use plain numbers and consistent currency units.","350 | 200",{},"cost-per-click"],["Cost per acquisition","Enter spend | conversions per line. Use plain numbers and consistent currency units.","450 | 12",{},"cost-per-acquisition"],["Cost per thousand impressions","Enter spend | impressions per line. Use plain numbers and consistent currency units.","320 | 25000",{},"cost-per-thousand-impressions"],["Return on ad spend","Enter revenue | spend per line. Use plain numbers and consistent currency units.","5500 | 1200",{},"return-on-ad-spend"],["Conversion rate","Enter conversions | visits per line. Use plain numbers and consistent currency units.","35 | 1400",{},"conversion-rate"],["Average order value","Enter revenue | orders per line. Use plain numbers and consistent currency units.","23000 | 450",{},"average-order-value"],["Daily budget pacing","Enter remaining budget | remaining days per line. Use plain numbers and consistent currency units.","1200 | 15",{},"daily-budget-pacing"],["Break-even ROAS","Enter sale price | variable cost before ads per line. Use plain numbers and consistent currency units.","100 | 60",{},"break-even-roas"],["Lead target budget","Enter target customers | acquisition cost per line. Use plain numbers and consistent currency units.","30 | 45",{},"lead-target-budget"]];
function compute(id,x,v){
const lines=s=>s.split(/\r?\n/).map(a=>a.trim()).filter(Boolean), rows=lines(x),words=s=>s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[],w=words(x),uniq=a=>[...new Set(a)],list=f=>rows.map(f).join('\n'),json=a=>JSON.stringify(a,null,2),fail=m=>{throw Error(m)},num=s=>String(s).trim()!==''&&Number.isFinite(+s)?+s:fail('Expected a number'),positive=s=>num(s)>0?+s:fail('Use positive values'),integer=s=>Number.isSafeInteger(positive(s))?+s:fail('Use positive integers'), url=s=>{let u=new URL(s);if(!['http:','https:'].includes(u.protocol))fail('Use a full HTTP or HTTPS URL');return u}, esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),freq=a=>{let m=new Map;for(let t of a)m.set(t,(m.get(t)||0)+1);return [...m].sort((a,b)=>b[1]-a[1])},slug=s=>words(s.normalize('NFKD').replace(/\p{M}/gu,'')).join('-'),pair=s=>{let a=s.split('|').map(t=>t.trim());return a.length===2&&a.every(Boolean)?a:fail('Expected two fields separated by |')},csv=s=>'"'+String(s).replaceAll('"','""')+'"',money=n=>Number.isFinite(n)?n.toFixed(2):fail('Value too large'),split=s=>s.split(',').map(t=>t.trim()).filter(Boolean),utf=s=>new TextEncoder().encode(s),cap=n=>{if(n>20000)fail('Reduce input to at most 20,000 combinations')},combinations=a=>{cap(a.reduce((n,r)=>n*r.length,1));return a.reduce((b,r)=>b.flatMap(t=>r.map(c=>(t+' '+c).trim())),[''])},parse=s=>JSON.parse(s),stamp=n=>new Date(n).toISOString()
const legacy=function transform(input, mode) {
  const rows = input.split(/\r?\n/).map(s => s.trim().replace(/\s+/g,' ')).filter(Boolean)
  const unique = new Map(), counts = new Map()
  for (const row of rows) {
    const key = row.toLowerCase()
    if (!unique.has(key)) unique.set(key,row)
    if (!mode) continue
    const words = key.split(' ')
    const pairs = new Set(words.slice(1).map((w,i) => words[i]+' '+w))
    for (const pair of pairs) counts.set(pair,(counts.get(pair)||0)+1)
  }
  if (!mode) return [...unique.values()].join('\n')
  return [...counts].filter(([,n]) => n>1).sort((a,b)=>b[1]-a[1])
    .map(([pair,n]) => n+'\t'+pair).join('\n')
}
const actions=[
()=>legacy(x,0),
()=>legacy(x,1),
s=>{let seeds=split(s.toLowerCase()),m=new Map;cap(rows.length*seeds.length);for(let t of rows){let key=seeds.find(z=>words(t).includes(z))||'Other';if(!m.has(key))m.set(key,[]);m.get(key).push(t)}return json(Object.fromEntries(m))},
()=>{if(rows.length>10||x.length>2000)fail('Limit to 10 groups and 2,000 characters');return combinations(rows.map(split)).join('\n')},
()=>{if(w.length>7||x.length>300)fail('Use up to 7 short words');function perm(a){return !a.length?['']:a.flatMap((t,i)=>perm(a.filter((_,j)=>j!==i)).map(z=>(t+' '+z).trim()))}return uniq(perm(w)).join('\n')},
()=>freq(w).map(([t,n])=>[t,n,(100*n/w.length).toFixed(2)+'%'].join('\t')).join('\n'),
n=>{let z=integer(n);if(z>8)fail('Choose 1–8');return freq(rows.flatMap(t=>{let b=words(t);return b.slice(0,Math.max(0,b.length-z+1)).map((_,i)=>b.slice(i,i+z).join(' '))})).map(([t,c])=>c+'\t'+t).join('\n')},
n=>rows.filter(t=>words(t).length>=integer(n)).join('\n'),
s=>{let b=split(s.toLowerCase());cap(rows.length*b.length);return rows.filter(t=>!b.some(z=>t.toLowerCase().includes(z))).join('\n')},
()=>list(t=>(/\b(buy|order|book)\b/i.test(t)?'Transaction':/\b(how|why|what)\b/i.test(t)?'Information':/\b(best|review|vs)\b/i.test(t)?'Comparison':/\blogin\b/i.test(t)?'Navigation':'Review')+'\t'+t),
m=>list(t=>m==='exact'?'['+t+']':'"'+t+'"'),
s=>{let neg=split(s).map(z=>words(z).join(' '));cap(rows.length*neg.length);return rows.filter(t=>neg.some(z=>(' '+words(t).join(' ')+' ').includes(' '+z+' '))).join('\n')},
n=>list(t=>(integer(n)-[...t].length)+' remaining · '+t),
(s,m,c)=>list(t=>{let z=url(t);for(let [key,val] of Object.entries({source:s,medium:m,campaign:c}))z.searchParams.set('utm_'+key,val);return z.href}),
()=>list(t=>{let z=url(t);for(let key of [...z.searchParams.keys()])if(/^(utm_.*|gclid|msclkid|fbclid)$/i.test(key))z.searchParams.delete(key);return z.href}),
s=>list(t=>t.split('|').map(slug).join(s)),
()=>list(slug),
()=>list(t=>'<link rel="canonical" href="'+esc(url(t).href)+'">'),
()=>{let links=uniq(rows.map(t=>{let z=url(t);z.hash='';return z.href}));if(uniq(links.map(t=>url(t).origin)).length>1)fail('Use one origin');return '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+links.map(z=>'<url><loc>'+esc(z)+'</loc></url>').join('\n')+'\n</urlset>'},
()=>list(t=>{let [lang,z]=pair(t);return '<link rel="alternate" hreflang="'+esc(lang)+'" href="'+esc(url(z).href)+'">'}),
()=> 'from,to\n'+list(t=>pair(t).map(z=>csv(url(z).href)).join(',')),
()=> 'User-agent: *\n'+list(t=>t.startsWith('/')?'Disallow: '+t:fail('Start paths with /')),
(s,b)=>list(t=>s+' in '+t+' | '+b),
()=>json(rows.map(t=>{let [name,z]=pair(t);return {'@context':'https://schema.org','@type':'LocalBusiness',name,url:url(z).href}})),
()=>json({'@context':'https://schema.org','@type':'FAQPage',mainEntity:rows.map(t=>{let [name,text]=pair(t);return {'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}})}),
(z,d)=>x+'\n'+url(z).href+'\n'+d+'\n\nTitle '+[...x].length+' · Description '+[...d].length,
()=>freq(rows.map(t=>url(t).hostname)).map(([z,n])=>n+'\t'+z).join('\n'),
()=>rows.map(t=>[url(t).pathname.split('/').filter(Boolean).length,t]).sort((a,b)=>b[0]-a[0]).map(r=>r.join('\t')).join('\n'),
(z,img)=>Object.entries({title:x,url:url(z).href,image:url(img).href,type:'website'}).map(([k,v])=>'<meta property="og:'+k+'" content="'+esc(v)+'">').join('\n'),
()=>freq(rows.map(t=>pair(t)[0].toLowerCase())).map(([t,n])=>t+'\t'+n).join('\n'),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a/b*100)+"%"}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a/b)}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a/b)}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(1000*a/b)}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a/b)+"×"}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(100*a/b)+"%"}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a/b)}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a/integer(b))+" per day"}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return a>b?money(a/(a-b))+"×":fail("No positive margin")}),
()=>list(t=>{let [a,b]=pair(t).map(num);if(a<0||b<0)fail("Use nonnegative numbers");return money(a*b)})
]
const result=actions[id](...v)
if(typeof result==='number'&&!Number.isFinite(result))fail('Result outside range')
return String(result)
}
const el=id=>document.getElementById(id)
if(el('search')){
 const filter=()=>{let n=0;for(const card of document.querySelectorAll('.card')){
 const visible=el('search').value.trim().toLowerCase().split(/\s+/).every(s=>card.textContent.toLowerCase().includes(s))
 card.hidden=!visible
 if(visible)n++
 }
 el('count').textContent=n?n+' tools':'No tools found. Try another search.'
 }
 el('search').oninput=filter
 filter()
}else{
 const id=+document.querySelector('main').dataset.id
 const [title,help,sample,params,slug]=catalog[id]
 const fields=Array.from(document.querySelectorAll('#params input,#params select'))
 const source=el('source'),result=el('result'),status=el('status')
 function render(){
 result.value=''
 status.textContent='Enter input or load an example.'
 try{
 if(source.value.trim()){
 if(source.value.length>50000||source.value.split('\n').length>5000)throw Error('Limit input to 50,000 characters and 5,000 lines.')
 let settings=fields.map(f=>f.value)
 if(settings.some(t=>!t.trim()))throw Error('Fill in the settings above.')
 if(settings.join('').length*source.value.split('\n').length>1000000)throw Error('Reduce settings or line count.')
 const output=compute(id,source.value,settings)
 if(output.length>2000000)throw Error('Output too large. Reduce your input.')
 result.value=output
 status.textContent=output?output.length.toLocaleString()+' characters in result':'No matches'
 }
 }catch(e){status.textContent=e.message}
 el('copy').disabled=el('download').disabled=!result.value
 }
 el('sample').onclick=()=>{source.value=sample;fields.forEach((f,i)=>{let p=Object.values(params)[i];f.value=Array.isArray(p)?p[0]:p});render()}
 el('clear').onclick=()=>{source.value='';render();source.focus()}
 el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(result.value);status.textContent='Copied'}catch{result.select();status.textContent='Press Ctrl+C or Command+C to copy'}}
 el('download').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([result.value],{type:'text/plain;charset=utf-8'}));a.download=slug+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 document.oninput=render
 el('sample').click()
}