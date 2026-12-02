import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},W={e:'#NUM!'},X={e:'#N/A'},Y={e:'#DIV/0!'},Z={e:'#REF!'},$={e:'#NAME?'};
const E=v=>v&&v.e;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const EP=Date.UTC(1899,11,30);
const N=(v,m)=>typeof v=='number'?v:typeof v=='boolean'?+v:v==null?0:E(v)?v:(m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[4]?100:1):V;
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':E(v)?v:''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'||typeof v=='number'?!!v:v==null?false:E(v)?v:(v=v.toLowerCase())=='true'||v=='false'?v=='true':V;
const tk=f=>{let t=[],R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3})|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,x;
while(x=R.exec(f))x[1]?t.push([0,+x[1]]):x[2]?t.push([1,x[2].slice(1,-1).replace(/""/g,'"')]):x[3]?t.push([2,x[3].replace(/\$/g,'')]):x[4]?t.push([3,x[4].toUpperCase()]):t.push([4,x[5]]);
return t;};
const ps=f=>{let T=tk(f),p=0;
const nx=()=>T[p++],isOp=o=>T[p]?.[0]==4&&T[p][1]==o;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{let t=nx(),u;
if(!t)return['X'];
if(t[0]<2)return[t[0]==0?'n':'s',t[1]];
if(t[0]==2)return isOp(':')?(nx(),(u=nx())&&u[0]==2?['g',t[1],u[1]]:['X']):['r',t[1]];
if(t[0]==3){let w=t[1];
if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];
if(isOp('(')){nx();let a=[];if(!isOp(')'))for(;;){a.push(ex(0));if(!isOp(','))break;nx();}if(isOp(')')){nx();return['f',w,a];}return['X'];}
return['N'];}
if(t[0]==4&&t[1]=='('){let e=ex(0);return isOp(')')?(nx(),e):['X'];}
return['X'];};
const ex=m=>{let l=isOp('-')?(nx(),['~',ex(6)]):isOp('+')?(nx(),ex(6)):pr();
while(isOp('%')){nx();l=['%',l];}
for(let t,b;(t=T[p])&&t[0]==4&&(b=BP[t[1]])>=m;)l=b<2?['c',nx()[1],l,ex(2)]:[nx()[1],l,ex(b+1)];
return l;};
let a=ex(0);
return p<T.length?['X']:a;
};
const nz=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const C=(op,a,b)=>{if(E(a))return a;if(E(b))return b;
a=a??nz(b);b=b??nz(a);
let ta=k(a),tb=k(b);if(ta==1&&tb==1){a=a.toLowerCase();b=b.toLowerCase();}
let c=ta-tb?ta<tb?-1:1:a<b?-1:a>b?1:0;
return op=='='?c==0:op=='<>'?c!=0:op=='<'?c<0:op=='>'?c>0:op=='<='?c<=0:c>=0;};
const S=lines=>{let lit={},fm={},eg={},ci={},me={};
for(let ln of lines)if(ln){let[ref,c]=ln.split('\t');
if(c[0]=='=')fm[ref]=ps(c.slice(1));
else lit[ref]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;}
const cn=r=>r.charCodeAt(0)-64,rn=r=>+r.slice(1),ra=(c,r)=>String.fromCharCode(c+64)+r;
const gm=a=>{let x=[cn(a[1]),rn(a[1])],y=a[0]=='r'?x:[cn(a[2]),rn(a[2])];return[x[0]<y[0]?x[0]:y[0],x[1]<y[1]?x[1]:y[1],x[0]>y[0]?x[0]:y[0],x[1]>y[1]?x[1]:y[1]];};
const co=a=>{let g=gm(a),o=[];for(let r=g[1],c;r<=g[3];r++)for(c=g[0];c<=g[2];c++)o.push(ra(c,r));return o;};
const ri=(n,o)=>{if(Array.isArray(n))n[0]=='r'?o.push(n[1]):n[0]=='g'?o.push(...co(n)):n.forEach(x=>ri(x,o));};
for(let ref in fm){let rs=[];ri(fm[ref],rs);eg[ref]=[...new Set(rs.filter(r=>fm[r]))];}
for(let ref in fm){let s={[ref]:1},q=[ref];
while(q.length){let x=q.pop();for(let y of eg[x]){if(y==ref){ci[ref]=1;q.length=0;break;}if(!s[y]){s[y]=1;q.push(y);}}}}
const cl=r=>ci[r]?{e:'#CIRC!'}:r in me?me[r]:r in fm?me[r]=ev(fm[r]):r in lit?lit[r]:null;
const w=(a,n)=>{let v=N(ev(a[n]));return E(v)?v:v-(v%1);};
const RF=a=>a[0]=='r'||a[0]=='g';
const Rn=args=>{let ns=[];
for(let a of args){let vs=RF(a)?co(a).map(cl):[N(ev(a))];for(let v of vs){if(E(v))return v;if(typeof v=='number')ns.push(v);}}
return ns;};
const rg=a=>RF(a)?gm(a):V;
const lk=(list,val,type)=>{let tv=k(val),best=-1;
for(let i=0,c;i<list.length;i++){c=list[i];if(c==null||E(c)||k(c)-tv)continue;if(type==0){if(C('=',c,val))return i;}else{if(type==1?C('>',c,val):C('<',c,val))break;best=i;}}
return best;};
const vl=args=>{let v=ev(args[0]);if(E(v))return v;if(v==null)return X;
let g=rg(args[1]);if(E(g))return g;
let c=w(args,2);if(E(c))return c;
let ap=args.length==4?B(ev(args[3])):true;if(E(ap))return ap;
if(c<1)return V;if(g[0]+c-1>g[2])return Z;
let list=co(['g',ra(g[0],g[1]),ra(g[0],g[3])]).map(cl);
let j=lk(list,v,ap?1:0);
return j<0?X:cl(ra(g[0]+c-1,g[1]+j));};
const ix=args=>{let g=rg(args[0]);if(E(g))return g;
let h=g[3]-g[1]+1,w2=g[2]-g[0]+1,r,c;
if(args.length==2){let x=w(args,1);if(E(x))return x;if(h==1&&w2>1)[r,c]=[1,x];else[r,c]=[x,1];}
else{r=w(args,1);if(E(r))return r;c=w(args,2);if(E(c))return c;}
if(r<1||c<1)return V;if(r>h||c>w2)return Z;
return cl(ra(g[0]+c-1,g[1]+r-1));};
const mt=args=>{let v=ev(args[0]);if(E(v))return v;if(v==null)return X;
let g=rg(args[1]);if(E(g))return g;
let ty=args.length==3?w(args,2):1;if(E(ty))return ty;ty=Math.sign(ty);
if(g[3]>g[1]&&g[2]>g[0])return X;
let list=co(args[1]).map(cl);
let j=lk(list,v,ty);
return j<0?X:j+1;};
const F=(name,args)=>{switch(name){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{
let ns=Rn(args);if(E(ns))return ns;
if(name=='AVERAGE'&&!ns.length)return Y;
let s=ns.reduce((a,b)=>a+b,0);
if(name=='SUM')return isFinite(s)?s:W;
if(name=='AVERAGE')return isFinite(s)?s/ns.length:W;
if(!ns.length)return 0;
return name=='MIN'?Math.min(...ns):Math.max(...ns);}
case 'COUNT':{let c=0;
for(let a of args){let vs=RF(a)?co(a).map(cl):[ev(a)];for(let v of vs)(RF(a)?typeof v=='number':typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(N(v)))&&c++;}
return c;}
case 'IF':{let cd=B(ev(args[0]));
return E(cd)?cd:cd?ev(args[1]):args.length==3?ev(args[2]):false;}
case 'CONCAT':{let s='';
for(let a of args){let vs=RF(a)?co(a).map(cl):[ev(a)];for(let v of vs){if(E(v))return v;s+=T(v);}}
return s;}
case 'LEFT':case 'RIGHT':{let t=T(ev(args[0]));if(E(t))return t;
let n2=args.length==2?w(args,1):1;if(E(n2))return n2;
if(n2<0)return V;
return name=='LEFT'?t.slice(0,n2):n2==0?'':t.slice(-n2);}
case 'LEN':{let t=ev(args[0]);
return E(t)?t:T(t).length;}
case 'DATE':{let y=w(args,0),mo=w(args,1),da=w(args,2);
if(E(y))return y;if(E(mo))return mo;if(E(da))return da;
if(y<1900||y>9999)return W;
let s=(Date.UTC(y,mo-1,da)-EP)/864e5;
return s<61||s>2958465?W:s;}
case 'YEAR':case 'MONTH':case 'DAY':{let s=N(ev(args[0]));if(E(s))return s;s=s-s%1;
if(s<61||s>2958465)return W;
let dt=new Date(EP+s*864e5);
return dt['getUTC'+(name=='YEAR'?'FullYear':name=='MONTH'?'Month':'Date')]() +(name=='MONTH');}
case 'VLOOKUP':return vl(args);
case 'INDEX':return ix(args);
case 'MATCH':return mt(args);
default:return $;}};
const ev=n=>{let v;
if(!n)return V;
switch(n[0]){
case 'n':case 's':case 'b':return n[1];
case 'N':return $;
case 'X':return V;
case 'r':return cl(n[1]);
case 'g':return V;
case '%':return E(v=N(ev(n[1])))?v:v/100;
case '~':return E(v=N(ev(n[1])))?v:-v;
case '+':case '-':case '*':case '/':case '^':{let a=N(ev(n[1])),b=N(ev(n[2]));
if(E(a))return a;if(E(b))return b;
let r=n[0]=='+'?a+b:n[0]=='-'?a-b:n[0]=='*'?a*b:n[0]=='/'?!b?Y:a/b:!a&&!b?W:!a&&b<0?Y:a**b;
return E(r)?r:isFinite(r)?r:W;}
case '&':{let a=ev(n[1]),b=ev(n[2]);return E(a)?a:E(b)?b:T(a)+T(b);}
case 'c':return C(n[1],ev(n[2]),ev(n[3]));
case 'f':return F(n[1],n[2]);}
return V;};
const ft=v=>v==null?'0':E(v)?v.e:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
let o='';
for(let r in fm)o+=r+'\t'+ft(cl(r))+'\n';
return o;
};
for(let id of fs.readdirSync(I)){let p=I+'/'+id,q=O+'/'+id;
fs.mkdirSync(q,{recursive:true});
fs.writeFileSync(q+'/values.txt',S(fs.readFileSync(p+'/workbook.txt','utf8').split('\n')));}
