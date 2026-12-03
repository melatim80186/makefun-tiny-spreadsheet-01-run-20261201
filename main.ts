let S='',P=0,V,F,M,IP,ES,ED;
const f=require('fs'),{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
A=['#VALUE!'],D=['#DIV/0!'],U=['#NUM!'],G=['#N/A'],K=['#REF!'],W=['#NAME?'],Z=['#CIRC!'],
OP=[['=','<>','<=','>=','<','>'],['&'],['+','-'],['*','/'],['^']],
X=v=>Array.isArray(v),
N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;if(X(v))return v;let t=v.trim(),p=t.endsWith('%');if(p)t=t.slice(0,-1);return/^[+-]?\d*\.?\d+(e[+-]?\d+)?$/i.test(t)?+t*(p?0.01:1):A},
T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':X(v)?v:''+ +v.toPrecision(15),
B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v==null?false:X(v)?v:{true:1,false:0}[v.toLowerCase()]??A,
J=v=>{v=N(v);return X(v)?v:Math.trunc(v)},
Y=v=>typeof v=='number'?0:typeof v=='string'?1:2,
C=(a,b)=>{a=a==null?[0,'',false][Y(b)]:a;b=b==null?[0,'',false][Y(a)]:b;let x=Y(a),y=Y(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x<2?a<b?-1:a>b?1:0:a==b?0:a?1:-1},
rf=()=>{let m=/^\$?([A-Z])\$?(\d+)/i.exec(S.slice(P));if(!m)return 0;P+=m[0].length;return[m[1].toUpperCase().charCodeAt(0)-65,+m[2]]},
pr=()=>{let c=S[P];
 if(c=='('){P++;let n=E(0);P++;return n}
 if(c=='"'){let m=/^"(([^"]|"")*)"/.exec(S.slice(P));P+=m[0].length;return()=>m[1].replace(/""/g,'"')}
 {let a=P;while(S[P]>='0'&&S[P]<='9'||S[P]=='.')P++;if(P>a){let v=+S.slice(a,P);return()=>v}}
 let r=rf();
 if(r){if(S[P]==':'){P++;let q=rf();if(q){let[a,b]=r,[e,f]=q,g=()=>A;g.c=[Math.min(a,e),Math.min(b,f),Math.max(a,e),Math.max(b,f)];rc(g.c).forEach(k=>ES.add(k));return g}}let c=r[0],d=r[1],k=c*1000+d,g=()=>cl(k);g.c=[c,d,c,d];ES.add(k);return g}
 let a=P;while(/[a-z]/i.test(S[P]||''))P++;
 let w=S.slice(a,P).toLowerCase();
 if(w=='true'||w=='false'){let v=w=='true';return()=>v}
 if(S[P]=='('){P++;let g=[];for(;S[P]!=')';P++){g.push(E(0));if(S[P]!=',')break}P++;return()=>fn(w,g)}
 return()=>W},
E=m=>{let l;
 if(m==5){if(S[P]=='-'||S[P]=='+'){let c=S[P++],a=E(5);return c=='-'?()=>op('neg',a):()=>a()}l=pr();for(;S[P]=='%';P++)l=((a)=>()=>op('%',a))(l);return l}
 l=E(m+1);let o;
 while(o=OP[m].find(o=>S.startsWith(o,P))){P+=o.length;let a=l,b=E(m+1),p=o;l=()=>op(p,a,b)}
 return l},
cl=k=>{if(k in M)return M[k];if(IP[k])return Z;if(k in F){IP[k]=1;let v=F[k]();delete IP[k];M[k]=v;return v}return V[k]??null},
op=(o,a,b)=>{a=a();if(X(a))return a;
 if(o=='%'||o=='neg'){a=N(a);return X(a)?a:o=='%'?a/100:0-a}
 if(/[+*/^-]/.test(o)&&X(a=N(a)))return a
 b=b();if(X(b))return b;
 if(o=='&')return T(a)+T(b);
 if('<=>'.includes(o[0])){let c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
 if(X(b=N(b)))return b;
 if(o=='^'&&a==0&&b<=0)return b==0?U:D;
 if(o=='/'&&b==0)return D;
 let r=[a+b,a-b,a*b,a/b,a**b]['+-*/^'.indexOf(o)];
 return isFinite(r)?r:U},
rc=d=>{let o=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)o.push(c*1000+r);return o},
vs=a=>a.flatMap(x=>x.c?rc(x.c).map(j=>[cl(j)]):[[x(),1]]),
ag=(a,m)=>{let s=0,c=0,lo=1/0,hi=-1/0;
 for(let[v,u]of vs(a)){if(X(v))return v;if(u){v=N(v);if(X(v))return v}if(typeof v=='number'){s+=v;c++;if(v<lo)lo=v;if(v>hi)hi=v}}
 s=isFinite(s)?s:U;return[s,c?X(s)?s:s/c:D,c?lo:0,c?hi:0][m]},
cn=a=>{let c=0;for(let[v,u]of vs(a)){if(typeof v=='number')c++;else if(!X(v)&&u&&(typeof v=='boolean'||typeof v=='string'&&!X(N(v))))c++}return c},
cc=a=>{let s='';for(let[v]of vs(a)){if(X(v))return v;s+=T(v)}return s},
lk=(v,l,y)=>{let b=-1,i=0;for(let x of l){if(typeof x==typeof v){let c=C(x,v);if(!y){if(!c)return i}else if(y<0){if(c>=0)b=i;else break}else{if(c<=0)b=i;else break}}i++}return b},
vl=a=>{if(a.length<3||a.length>4)return A;
 let v=a[0]();if(X(v))return v;if(v==null)return G;
 let d=a[1].c;if(!d)return A;
 let c=J(a[2]());if(X(c))return c;
 let ap=a.length>3?B(a[3]()):true;if(X(ap))return ap;
 if(c<1)return A;
 if(c>d[2]-d[0]+1)return K;
 let l=rc([d[0],d[1],d[0],d[3]]).map(cl);
 let p=lk(v,l,ap?1:0);if(p<0)return G;
 return cl((d[0]+c-1)*1000+d[1]+p)},
ix=a=>{if(a.length<2||a.length>3)return A;
 let d=a[0].c;if(!d)return A;
 let r=J(a[1]());if(X(r))return r;
 let c=1;if(a.length>2){c=J(a[2]());if(X(c))return c}else if(d[3]==d[1]&&d[2]>d[0])c=r,r=1;
 if(r<1||c<1)return A;
 if(r>d[3]-d[1]+1||c>d[2]-d[0]+1)return K;
 return cl((d[0]+c-1)*1000+d[1]+r-1)},
mt=a=>{if(a.length<2||a.length>3)return A;
 let v=a[0]();if(X(v))return v;if(v==null)return G;
 let d=a[1].c;if(!d)return A;
 let y=a.length>2?J(a[2]()):1;if(X(y))return y;y=y>0?1:y<0?-1:0;
 if(d[3]>d[1]&&d[2]>d[0])return G;
 let p=lk(v,rc(d).map(cl),y);return p<0?G:p+1},
lr=(a,rt)=>{if(a.length<1||a.length>2)return A;
 let t=T(a[0]());if(X(t))return t;
 let n=a.length>1?J(a[1]()):1;if(X(n))return n;
 if(n<0)return A;
 return rt?n==0?'':t.slice(-n):t.slice(0,n)},
fn=(m,a)=>{let f={sum:x=>ag(x,0),average:x=>ag(x,1),min:x=>ag(x,2),max:x=>ag(x,3),count:cn,concat:cc,vlookup:vl,index:ix,match:mt,left:x=>lr(x,0),right:x=>lr(x,1),len:x=>{if(x.length!=1)return A;let t=T(x[0]());if(X(t))return t;return t.length},if:x=>{if(x.length<2||x.length>3)return A;let c=B(x[0]());if(X(c))return c;return c?x[1]():x[2]?x[2]():false},date:x=>{if(x.length!=3)return A;let o=x.map(y=>J(y()));let v=o.find(X);if(v)return v;let[y,mo,d]=o;if(y<1900||y>9999)return U;let s=Date.UTC(y,mo-1,d)/864e5+25569;return!(s>=61&&s<=2958465)?U:s}}[m];if(f)return f(a);
 if(m=='year'||m=='month'||m=='day'){if(a.length!=1)return A;let s=N(a[0]());if(X(s))return s;s=Math.floor(s);if(!(s>=61&&s<=2958465))return U;let d=new Date((s-25569)*864e5);return d['getUTC'+{year:'FullYear',month:'Month',day:'Date'}[m]]()+(m=='month'?1:0)}
 return W},
rd=v=>v==null?'0':{number:''+v,string:JSON.stringify(v),boolean:v?'TRUE':'FALSE'}[typeof v]||v[0];
for(let id of f.readdirSync(I)){let d=I+'/'+id;if(!f.existsSync(d+'/workbook.txt'))continue;
 V={};F={};M={};IP={};ED={};
 let od=[];
 for(let ln of f.readFileSync(d+'/workbook.txt','utf8').split(/\r?\n/)){if(!ln)continue;
  let[R,ct2]=ln.split('\t');if(ct2==undefined)continue;
  let k=(R.charCodeAt(0)-65)*1000+ +R.slice(1);
  if(ct2[0]=='=')F[k]=(S=ct2.slice(1).replace(/"[^"]*"| /g,m=>m==' '?'':m),P=0,ES=ED[k]=new Set(),E(0)),od.push([k,R]);
  else V[k]=ct2[0]=="'"?ct2.slice(1):ct2=='TRUE'||ct2=='FALSE'?ct2=='TRUE':/^-?\d+(\.\d+)?$/.test(ct2)?+ct2:ct2}
 let CY={};
 for(let k in F){let q=[k],s={[k]:1};
  while(q.length){let x=q.pop();for(let y of ED[x]){if(!(y in F))continue;if(y==k){CY[k]=1;q=[];break}if(!s[y]){s[y]=1;q.push(y)}}}}
 for(let k in CY)M[k]=Z;
 let o='',p=O+'/'+id;
 for(let[k,R]of od)o+=R+'\t'+rd(cl(k))+'\n';
 f.mkdirSync(p,{recursive:true});
 f.writeFileSync(p+'/values.txt',o)}
