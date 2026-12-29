/* Agency Calculators | GPL-2.0-or-later */
(function(){
'use strict';
const specs = {
  ctr: ['Click-through rate','Clicks|Impressions',[84,2000],(a,b)=>100*a/b,'%','Clicks ÷ impressions × 100'],
  cpc: ['Cost per click','Ad spend|Clicks',[350,200],(a,b)=>a/b,'money','Spend ÷ clicks'],
  cpa: ['Cost per acquisition','Ad spend|Acquisitions',[450,12],(a,b)=>a/b,'money','Spend ÷ acquisitions'],
  cpm: ['Cost per thousand impressions','Ad spend|Impressions',[320,25000],(a,b)=>1000*a/b,'money','Spend ÷ impressions × 1,000'],
  roas: ['Return on ad spend','Attributed revenue|Ad spend',[5500,1200],(a,b)=>a/b,'×','Revenue ÷ spend, before other costs'],
  conversion: ['Conversion rate','Conversions|Visits',[35,1400],(a,b)=>100*a/b,'%','Conversions ÷ visits × 100'],
  aov: ['Average order value','Revenue|Orders',[23000,450],(a,b)=>a/b,'money','Revenue ÷ orders'],
  pacing: ['Daily budget pacing','Remaining budget|Days remaining',[1200,15],(a,b)=>a/b,'money','Remaining budget ÷ whole days left'],
  breakeven: ['Break-even ROAS','Sale price|Variable cost excluding ads',[100,60],(a,b)=>a/(a-b),'×','Price ÷ contribution before ads. Fixed costs excluded.'],
  budget: ['Acquisition budget','Target customers|Cost per acquisition',[30,45],(a,b)=>a*b,'money','Target customers × cost per acquisition']
};
function calculate(key,a,b){
 if(![a,b].every(n=>Number.isFinite(n)&&n>=0)) throw Error('Use two nonnegative numbers.');
 if(key==='breakeven'&&a<=b)throw Error('Price must exceed variable cost.');
 if(key==='pacing'&&!Number.isSafeInteger(b)) throw Error('Use whole days.');
 if(key==='budget'&&!Number.isSafeInteger(a)) throw Error('Use whole customers.');
 const n=specs[key][3](a,b);
 if(!Number.isFinite(n))throw Error(b===0?'Second value must be greater than zero.':'Result is out of range.');
 return n;
}
if(typeof module!=='undefined'&&module.exports&&typeof document==='undefined'){module.exports={calculate,specs};return}
if(customElements.get('sa-calculator'))return;
class Calculator extends HTMLElement{
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const key=this.getAttribute('tool')||'roas';
 if(!Object.hasOwn(specs,key)){root.textContent='Unknown calculator';return}
 const [name,labels,values,,unit,formula]=specs[key];
 const currency=this.getAttribute('currency')||'USD';
 root.innerHTML='<style>*{box-sizing:border-box}section{background:var(--sa-surface,#fff);color:var(--sa-ink,#123449);padding:clamp(16px,4vw,28px);font:16px/1.5 system-ui;border:1px solid #bfcfd5;border-radius:18px}h2{font-size:1.35em;line-height:1.25;margin:0 0 18px}label{display:block;font-size:.9em;margin:10px 0}input{display:block;border:1px solid #879ea4;border-radius:8px;padding:10px;width:100%;font:inherit;color:inherit;background:transparent}output{display:block;overflow-wrap:anywhere;color:var(--sa-accent,#006b58);font-weight:750;font-size:1.75em;margin:14px 0 6px}small{display:block}button{border:0;padding:10px 0 0;font:inherit;background:none;color:inherit;text-decoration:underline;cursor:pointer}</style><section><h2></h2><label><input type="number" min="0" step="any"></label><label><input type="number" min="0" step="any"></label><output aria-live="polite"></output><small></small><button type="button">Reset example</button></section>';
 root.querySelector('h2').textContent=name;
 root.querySelector('small').textContent=formula;
 const fields=[...root.querySelectorAll('input')],result=root.querySelector('output');
 fields.forEach((el,i)=>el.before(labels.split('|')[i]));
 function render(){
 try{let n=calculate(key,...fields.map(el=>el.valueAsNumber));
 result.textContent=(unit==='money'?currency+' ':'')+n.toLocaleString('en-US',{maximumFractionDigits:4,minimumFractionDigits:2})+(unit==='money'?'':unit);
 }catch(e){result.textContent=e.message}
 }
 function reset(){fields.forEach((el,i)=>el.value=values[i]);render()}
 root.addEventListener('input',render);
 root.querySelector('button').onclick=reset;reset()
 }
}
customElements.define('sa-calculator',Calculator)
})();