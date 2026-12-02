import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const EM='#VALUE!|#DIV/0!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|'),EC={};
const E=c=>EC[c]??={e:c};
const EV=E('V'),EU=E('U'),ED=E('D'),EA=E('A');
const iE=v=>v?.e!==undefined;
const fin=x=>isFinite(x)?x:EU;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function parse(s){
const ts=[...s.matchAll(TR)],S=[],G=[];let i=0;
const isO=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=[0,ts[i++][5],a,nx()];return a;};
function prim(){
const t=ts[i++];
if(t[1])return[1,+t[1]];
if(t[2])return[1,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);const r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];const n=[p===q?2:3,r];return(p===q?S:G).push(n),n;}
if(t[4]){const w=t[4].toUpperCase();if(isO('(')){i++;const a=[];if(!isO(')'))do a.push(cmp());while(isO(',')?++i:0);i++;return[4,w,a];}return w==='TRUE'||w==='FALSE'?[1,w==='TRUE']:[4,w];}
const e=cmp();return i++,e;}
function un(){let a=isO('-')||isO('+')?[6,ts[i++][5],un()]:prim();while(isO('%'))a=[6,'%',a,i++];return a;}
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'= < > <= >= <>');
return[cmp(),S,G];}
function W(text){
const M={},fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,ct]=line.split('\t');
const x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1)};
if(ct[0]==='='){[x.ast,x.s,x.g]=parse(ct.slice(1));fs.push(x);}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
M[x.r*32+x.c]=x;}
for(const f of fs){const out=new Set();for(const[,q]of f.s){const t=M[q[1]*32+q[0]];if(t&&t.ast)out.add(t);}for(const[,[c1,r1,c2,r2]]of f.g)for(const t of fs)if(t.c>=c1&&t.c<=c2&&t.r>=r1&&t.r<=r2)out.add(t);f.d=[...out];}
for(const f of fs){const seen=new Set(),st=[...f.d];for(let i=0;i<st.length;i++){const w=st[i];if(w===f){f.k=1;break;}if(!seen.has(w)){seen.add(w);st.push(...w.d);}}}
const V=(c,r)=>{const x=M[r*32+c];return!x?null:!x.ast?x.v:x.k?E('C'):x.v??=ev(x.ast)??0;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:iE(v)?v:typeof v==='boolean'?+v:(m=>m===null?EV:m[2]?+m[1]/100:+m[1])(NR.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':iE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:iE(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:EV)(v.toUpperCase());
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cp=(a,b)=>{if(a===null||b===null){if(a===b)return 0;const t=a===null?b:a,d=[0,'',false][R(t)];a===null?a=d:b=d;}const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rc=n=>n[0]>>1===1?n[1]:null;
const wk=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const z=f(V(c,r));if(z!==undefined)return z;}};
const itr=(a,fr,fv)=>{for(const g of a){const q=rc(g);const z=q?wk(q,fr):fv(ev(g));if(z!==undefined)return z;}};
const nums=a=>{const o=[];const z=itr(a,v=>iE(v)?v:void(typeof v==='number'&&o.push(v)),v=>{const x=N(v);if(iE(x))return x;o.push(x);});return iE(z)?z:o;};
const lk=(v,q,t)=>{let f=-1,k=0;wk(q,x=>{const j=k++;if(x===null||iE(x)||R(x)!==R(v))return;const o=cp(x,v),ok=t===0?o===0:t===1?o<=0:o>=0;if(ok)f=j;if(t===0?ok:!ok)return 1;});return f;};
const gi=(a,i)=>{const v=N(ev(a[i]));return iE(v)?v:Math.trunc(v);};
const sd=(a,l)=>{if(!a.length||a.length>2)return EV;const t=T(ev(a[0]));if(iE(t))return t;const n=a.length<2?1:gi(a,1);if(iE(n)||n<0)return iE(n)?n:EV;return l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,k)=>{if(a.length!==1)return EV;const n=N(ev(a[0]));if(iE(n))return n;const s=~~n;if(s<61||s>2958465)return EU;const t=new Date(864e5*(s-25569));return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const ag=(a,f)=>{const x=nums(a);return iE(x)?x:f(x);};
const vu=(a,m)=>{
if(a.length<3-m||a.length>4-m)return EV;
const v=ev(a[0]);if(iE(v))return v;if(v===null)return EA;
const q=rc(a[1]);if(!q)return EV;
if(m){let t=1;if(a.length===3){t=gi(a,2);if(iE(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return EA;const k=lk(v,q,t);return k<0?EA:k+1;}
const col=gi(a,2);if(iE(col))return col;
const ap=a.length<4?true:B(ev(a[3]));if(iE(ap))return ap;
if(col<1)return EV;if(col>q[2]-q[0]+1)return E('R');
const k=lk(v,[q[0],q[1],q[0],q[3]],ap?1:0);
return k<0?EA:V(q[0]+col-1,q[1]+k);};
const F={
SUM:a=>ag(a,x=>fin(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((p,q)=>p+q,0)/x.length):ED),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;itr(a,v=>{n+=typeof v==='number';},v=>{const tv=typeof v;if(tv==='number'||tv==='boolean'||(tv==='string'&&!iE(N(v))))n++;});return n;},
IF:a=>{if(a.length>>1!==1)return EV;const c=B(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>vu(a,0),MATCH:a=>vu(a,1),
INDEX:a=>{if(a.length>>1!==1)return EV;const q=rc(a[0]);if(!q)return EV;let row=gi(a,1),col=a.length===3?gi(a,2):1;const e=[row,col].find(iE);if(e)return e;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return EV;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E('R');return V(q[0]+col-1,q[1]+row-1);},
CONCAT:a=>{let s='';const add=v=>{const t=T(v);if(iE(t))return t;s+=t;};const z=itr(a,add,add);return iE(z)?z:s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return EV;const t=T(ev(a[0]));return iE(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return EV;const y=gi(a,0),m=gi(a,1),d=gi(a,2);const e=[y,m,d].find(iE);if(e)return e;if(y<1900||y>9999)return EU;const ms=y*12+m-1,yy=~~(ms/12),s=Date.UTC(yy,ms-yy*12,1)/864e5+d-1+25569;return s<61||s>2958465?EU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 2:return V(n[1][0],n[1][1]);
case 6:{const w=ev(n[2]),x=N(w);if(iE(x))return x;if(n[1]==='%')return x/100;if(n[1]==='+')return w;return-x||0;}
case 4:return n[2]&&F[n[1]]?F[n[1]](n[2]):E('N');
case 0:{
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=T(a),t=T(b);return iE(s)?s:iE(t)?t:s+t;}
if('=<>'.includes(o[0])){if(iE(a))return a;if(iE(b))return b;return({'=':q=>q===0,'<>':q=>q!==0,'<':q=>q<0,'>':q=>q>0,'<=':q=>q<=0,'>=':q=>q>=0})[o](cp(a,b));}
const x=N(a);if(iE(x))return x;const y=N(b);if(iE(y))return y;
const r=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?(y===0?ED:x/y):x===0&&y===0?EU:x===0&&y<0?ED:Math.pow(x,y);
return iE(r)?r:r!==r?EU:fin(r);}
default:return n[0]===1?n[1]:EV;}}
const fm=v=>iE(v)?EM['VDRNAUC'.indexOf(v.e)]:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
let o='';for(const x of fs)o+=x.ref+'\t'+fm(V(x.c,x.r))+'\n';return o;}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of rd(I)){mk(O+'/'+id,{recursive:true});wf(O+'/'+id+'/values.txt',W(rf(I+'/'+id+'/workbook.txt','utf8')));}
