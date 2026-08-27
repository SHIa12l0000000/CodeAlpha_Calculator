const s=document.querySelector('#screen'),h=document.querySelector('#history');let exp='',done=false;
const ops=['+','−','×','÷'];
function show(x=exp||'0'){s.textContent=x;s.scrollLeft=s.scrollWidth}
function num(x){if(done){exp='';h.textContent='';done=false}if(x==='.'){let c=exp.split(/[+−×÷]/).pop();if(c.includes('.'))return;if(!c)exp+='0'}exp+=x;show()}
function op(x){if(!exp)return;if(ops.includes(exp.at(-1)))exp=exp.slice(0,-1)+x;else exp+=x;done=false;show()}
function clearAll(){exp='';h.textContent='';done=false;show()}
function del(){if(done)return clearAll();exp=exp.slice(0,-1);show()}
function percent(){let m=exp.match(/\d*\.?\d+$/);if(!m)return;exp=exp.slice(0,-m[0].length)+(Number(m[0])/100);show()}
function calc(){if(!exp||ops.includes(exp.at(-1)))return;try{let x=exp.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-');if(!/^[0-9+*/. -]+$/.test(x))throw 0;let r=Function('return '+x)();if(!Number.isFinite(r))throw 0;h.textContent=exp+' =';exp=String(Number(r.toPrecision(12)));done=true;show()}catch{exp='';done=true;s.textContent='Error'}}
document.querySelector('.keys').onclick=e=>{let b=e.target.closest('button');if(!b)return;let v=b.dataset.v,a=b.dataset.a;if(v&&/^\d$/.test(v))num(v);else if(v=='.')num(v);else if(ops.includes(v))op(v);else if(a==='clear')clearAll();else if(a==='delete')del();else if(a==='percent')percent();else calc()};
document.onkeydown=e=>{if(/^\d$/.test(e.key))num(e.key);else if(e.key=='.')num('.');else if(e.key=='+')op('+');else if(e.key=='-')op('−');else if(e.key=='*')op('×');else if(e.key=='/'){e.preventDefault();op('÷')}else if(e.key=='%')percent();else if(e.key=='Enter')calc();else if(e.key=='Backspace')del();else if(e.key=='Escape')clearAll()};
document.querySelector('#theme').onclick=()=>document.body.classList.toggle('light');