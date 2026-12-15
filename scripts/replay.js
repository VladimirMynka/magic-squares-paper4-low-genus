const N="ABCDEFGHJ",G=Object.fromEntries([...N].map((s,i)=>[s,[[1,0],[-1,-1],[0,1],[-1,1],[0,0],[1,-1],[0,-1],[1,1],[-1,0]][i].concat(1)]))
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),L=([a,b])=>cross(G[a],G[b]),det=(a,b,c)=>dot(L(a+b),G[c])
function* pick(s,k,p=''){if(!k)yield p;else for(let i=0;i<s.length;i++)yield*pick(s.slice(i+1),k-1,p+s[i])}
const sub=(s,t)=>[...s].filter(i=>!t.includes(i)).join('')
const sq=n=>n>=0&&Number.isInteger(Math.sqrt(n))
const out=console.log
if(process.argv[2]=="four"){
console.log(`
cleanm(w)=subst(subst(subst(w,x,0),y,0),z,0)
go(label,k,l,M,idx,jdx,mode)={
my(q=[x,k*x+z,y,l*y+n*z],C=sum(i=1,3,M[4,i]*q[i]^2)-q[4]^2,H=matrix(3,3,i,j,deriv(deriv(C,[x,y,z][i]),[x,y,z][j])),W=vector(9,j,sum(i=1,3,M[j,i]*q[i]^2)));if(!subst(subst(subst(C,z,0),x,1),y,0),return());my(L=(W[idx]-subst(subst(subst(W[idx],z,0),x,1),y,0)/subst(subst(subst(C,z,0),x,1),y,0)*C)/z,T=vectorv(3,i,deriv(L,[x,y,z][i])));H=cleanm(H);T=cleanm(T);my(D=T~*matadjoint(H)*T);
if(D==0,print("ALL ",label);return());
my(N=polrootsrat(D));
for(i=1,#N,my(r=N[i]);if(!r,next);my(h=subst(H,n,r),p=matadjoint(h)*subst(T,n,r));if(!matdet(h),next);
my(v=if(p[3],[1,t,0]~,[0,1,t]~),u=(v~*h*v)*p-2*(v~*h*p)*v,w=subst(subst(subst(subst(W,n,r),x,u[1]),y,u[2]),z,u[3]),A=w[idx]/u[3],B=w[jdx]);
if(mode!=2&&poldegree(B,t)==4&&poldegree(gcd(B,deriv(B,t)),t)==0,next);

if(mode==2&&!issquare(B/w[idx]),next);
print(label," ",r," ",w))}`.replace('polrootsrat(D)','rroots(D)').replace('go(label','rroots(d)={my(m=factor(d)[,1]);return(apply(p->-polcoeff(p,0)/polcoeff(p,1),select(p->poldegree(p)==1,m)))}\ngo(label'))
for(let h of ['AB','AC','AE','AF','AJ','BD','BE','BH']){
let s=sub(N,h)
for(let U of pick(s,4)){
if([...pick(U,3)].some(t=>!det(...t)))continue
let O=sub(s,U)
for(let A of pick(O,2)){
let B=sub(O,A),m=det(...(A+B))?0:2
for(let d of sub(U,U[0])){
let [i,j,k,l]=U[0]+d+sub(U,U[0]+d),a=det(...A,i),b=det(...A,j),c=det(...A,k),e=det(...A,l)
if(!a||!b||!c||!e||!sq(a*b)||!sq(c*e))continue
let names=i+j+k+l+sub(N,U)
let M=[...names].map(q=>[det(q,j,k),det(i,q,k),det(i,j,q)].join(',')).join(';')
for(let mode of (m?[2]:[0,1,3])){
let [f,g]= mode==3?[A[1],A[0]]:A
console.log(`go("${h} ${f+g} ${B} ${names.slice(0,4)} ${mode}",${Math.sqrt(a*b)}/(${a}),${Math.sqrt(c*e)}/(${c}),[${M}]/(${det(i,j,k)}),${1+names.indexOf(f)},${1+names.indexOf(mode==2?g:B)},${mode})`)
}
}
}
}
}
} else if(process.argv[2]=="check"){
let lines=require('fs').readFileSync('rats','utf8').trim().split('\n').filter(s=>!s.startsWith("//"))
while(lines.length){
let [name,a,b,c,d,k]=lines.splice(0,6),[h,A,B,F,U]=name.split(' ')
if(b.startsWith("-"))continue
let [x,y]=A,u=U[0],P=F=='-'?cross(L(A),L(B)):G[F],H=det(x,y,u)
let i=dot(cross(P,G[y]),G[B[0]]),j=dot(cross(G[x],P),G[B[0]])
function val(q){return '(('+det(q,y,u)+'+'+det(x,q,u)+'*t^2)*Q+'+det(x,y,q)+'*f^2)/('+H+')'}
console.log(`R=t^2+(${i})/(${j});f=(${a})+(${b})*t+(${c})*R;D=-(${det(B[0],y,u)}+${det(x,B[0],u)}*t^2)/(${det(x,y,B[0])});Q=lift(Mod(f^2,R)/D)+(${k})*R;S=(${val(B[0])})/R;V=[${[...N].map(val)}];if(${[...U].map(q=>'issquare('+val(q)+')').join('&&')}&&${B.length==2?'issquare(('+val(B[1])+')/(R*S))':1}&&${F!='-'?'issquare(('+val(F)+')/(Q*R*S))':1},print("${name} ",[f,Q,R,S,V]))`)
}
} else {
out(`
proc rat(ideal J,string n)
{
if(J[1]==1){return();}
int i;
poly p;
ideal K;
for(i=1;i<=size(J);i++){
 p=J[i];
 if(deg(p)>1 && size(variables(p))==1){
 K=factorize(p,1);
 for(i=1;i<=size(K);i++){
 if(deg(K[i])==1){rat(std(J+ideal(K[i])),n);}
 }
 return();
 }
}
for(i=1;i<=size(J);i++){if(deg(J[i])>1){"BAD";J;return();}}
if(size(J)!=6){"BAD";J;return();}
n;reduce(a,J);reduce(b,J);reduce(c,J);reduce(d,J);reduce(k,J);
}
ring rr=0,(z,k,d,c,b,a,t),lp;
option(redSB);
proc run(string name,poly R,poly D,poly T,number C,poly g,poly B,poly W,poly extra)
{
poly f=a+b*t+c*R;
poly Q=reduce(f^2*D,std(ideal(R)))/number(reduce(D^2,std(ideal(R))))+k*R;
poly S=(f^2-D*Q) div R;
if(f^2-D*Q!=R*S || (g^2-C*f^2-T*Q)!=R*((g^2-C*f^2-T*Q) div R)){"BAD";name;}
matrix mm=coeffs((g^2-C*f^2-T*Q) div R,t);
ideal I=flatten(mm);
poly V=B*S+W*Q;
I=I,disc(S),disc(V);
poly guard=disc(Q)*normR(f,R)*extra*b;
ideal J=I,a-1,z*guard-1; J=std(J);
if(J[1]!=1){rat(J,name);}
J=I,a,b-1,z*guard*c-1; J=std(J);
if(J[1]!=1){rat(J,name);}
}
proc disc(poly q){return(subst(diff(q,t),t,0)^2-2*subst(q,t,0)*diff(diff(q,t),t));}
proc normR(poly f,poly R){return(a^2+b^2*subst(R,t,0));}
proc flatten(matrix m){ideal i=m;return(i);}

`)
function call(s){out(s.replace(/([0-9]+)\/(-?[0-9]+)/g,"number($1)/number($2)"))}
for(let h of ['AB','AC','AE','AF','AJ','BD','BE','BH']){
let s=sub(N,h)
for(let A of pick(s,2))for(let F of ['',...sub(s,A)])for(let B of pick(sub(s,A+F),F?1:2)){
solve(A,B,F)
if(F)for(let BB of pick(sub(s,A+F),2))if(BB[0]===B)solve(A,BB,F)
}
function solve(A,B,F){
if(B.length===2&&A>B)return
let U=sub(s,A+B+F),l=L(A),m=L(B+F),P=F?G[F]:cross(l,m)
if(F&&(dot(l,P)||dot(m,P))||!P.some(Boolean))return
let [x,y]=A
let i=dot(cross(P,G[y]),G[B[0]]),j=dot(cross(G[x],P),G[B[0]])
if(!i||!j||(!F&&[...s].some(t=>!dot(l,G[t])&&!dot(m,G[t]))))return
let u=[...U].find(q=>det(x,y,q)&&dot(m,G[q]))
if(!u)return
let v=[...sub(U,u)].find(q=>dot(m,G[q]))||sub(U,u)[0]
let H=det(x,y,u)
function coords(q){return [det(q,y,u),det(x,q,u),det(x,y,q)]}
let [p,q,r]=coords(B[0]),[e,f,g]=coords(v)
let R='(t2+('+i+'/'+j+'))'
let D='(-('+p+'+'+q+'*t2)/number('+r+'))'
let T='(('+ (e*H)+'+'+f*H+'*t2)/('+H*H+'))'
let [p2,q2,r2]=B.length==2?coords(B[1]):[0,0,0]
let W='('+((p2*r-p*r2)*j)+'/'+(H*r*i)+')'
let o=dot(m,G[u]),n=dot(m,G[v]),gs=[]
if(sq(o*n))gs.push('('+Math.sqrt(o*n)+'/'+o+')*(a+b*t)+d*'+R)
if(n&&sq(-i*j*n*o))gs.push('('+Math.sqrt(-i*j*n*o)+'/'+(-i*o)+')*(a*t-b*('+i+'/'+j+'))+d*'+R)
for(let gg of gs)call(`run("${h} ${A} ${B} ${F||'-'} ${u+v+sub(U,u+v)} ${gs.indexOf(gg)}",${R},${D},${T},${g}/${H},${gg},${r2}/${H},${W},1);`)
}
}
out('quit;')
}
