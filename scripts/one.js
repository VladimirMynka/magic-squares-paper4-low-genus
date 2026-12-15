// node one.js D model-index (0 = line, 1..12 = elliptic models)
const D=+process.argv[2], model=+process.argv[3], n=2*D+1
const range=k=>Array.from({length:k},(_,i)=>i), I=range(n)
const mod=a=>(a%5+5)%5, eq=(a,b)=>a.every((x,i)=>x===b[i])
const inv=a=>[0,1,3,2,4][a]
const zero=I.map(()=>0), mon=k=>I.map(i=>+(i===k)), one=mon(0)
function scale(a,c){let r=[];for(let i=0;i<a.length;i++)r.push((a[i]*c+25)%5);return r}
function add(a,b,c=1){let r=[];for(let i=0;i<a.length;i++)r.push((a[i]+b[i]*c+100)%5);return r}
function mul(a,b){
 let r=zero.slice()
 for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n-i;j++)r[i+j]+=a[i]*b[j]
 for(let i=0;i<n;i++)r[i]%=5;return r
}
function div(a,b){
 if(!b[0])throw Error("unit")
 let r=a.slice()
 for(let i=0;i<n;i++){
   r[i]=mod(r[i]*inv(b[0]))
   for(let j=1;j<n-i;j++)r[i+j]-=r[i]*b[j]
 }
 return r
}
function basis(rows){
 let u=[]
 for(let a of rows){
   for(let [i,b] of u)a=add(a,b,-a[i])
   let i=a.findIndex(Boolean)
   if(i<0)continue
   a=scale(a,inv(a[i]))
   for(let q of u)q[1]=add(q[1],a,-q[1][i])
   u.push([i,a])
 }
 return u.sort(([i],[j])=>i-j)
}
function intersect(U,V){
 // kernel of U mod V
 let rows=U.slice()
 for(let [j,b] of basis(V)){
   let a=rows.map(r=>r[j])
   rows=rows.map((r,i)=>add(r,b,-a[i]))
 }
 let A=U.slice()
 for(let j=0;j<n;j++){
   let k=rows.findIndex(r=>r[j])
   if(k<0)continue
   let b=rows.splice(k,1)[0],c=A.splice(k,1)[0]
   rows.forEach((r,i)=>{
     let z=-r[j]*inv(b[j])
     rows[i]=add(r,b,z);A[i]=add(A[i],c,z)
   })
 }
 return A
}
const models=[[0,0]]
for(let a of [0,1,2,3,4])for(let b of [0,1,2])
 if(mod(4*a**3+27*b*b))models.push([a,b])
const [a,b]=models[model], O=null, pts=[O]
if(model)for(let x of range(5))for(let y of range(5))
 if(!mod(y*y-x**3-a*x-b))pts.push([x,y])
// x=z^-2, y=z^-3*Y; s=-x/y=-z/Y
let Y=one.slice(), F=add(add(one,mon(4),a),mon(6),b)
for(let i=1;i<n;i++)Y[i]=mod(3*(F[i]-mul(Y,Y)[i]))
function space(d,P){
 if(!model)return range(d+1).map(mon)
 let A=[]
 for(let k=0;k<=d-(P?1:0);k++)if(k!=1)
    A.push(mul(mon(d-(P?1:0)-k),k%2?Y:one))
 if(P&&d>=2)A.push(mul(mon(d-2),div(add(Y,mon(3),P[1]),add(one,mon(2),-P[0]))))
 let B=basis(A), expected=range(d-1).concat(P?d-1:d)
 if(B.length!==d||!eq(expected,B.map(q=>q[0])))throw Error("RR pivots")
 return B.map(q=>q[1])
}
function affine(U){
 let B=basis(U)
 if(!B.length||B[0][0]!=0)return []
 let ans=[B[0][1]]
 for(let [,u] of B.slice(1))ans=ans.flatMap(x=>range(5).map(k=>add(x,u,k)))
 return ans
}
function key(x,len=n){let s=0;for(let i=0;i<len;i++)s=5*s+x[i];return s}
function unpack(k){let r=zero.slice();for(let i=n-1;i>=0;i--){r[i]=k%5;k=Math.floor(k/5)}return r}
const slots=[0,1,2,3,4,5,6,8]
function check(ok,msg){if(!ok)throw Error(msg)}
// Decode 66 variables: A, B and eight sections in increasing cell order.
// Use one polynomial map modulo 125 for both lifting steps.
function lift(A,B,roots,omit){
 const cells=range(9).filter(i=>i!=omit)
 const X=[A,B,...cells.flatMap(i=>roots[i])]
 const red=x=>(x%125+125)%125
 function rel(p){
   let y=one.slice()
   for(let i=1;i<n;i++){
     let c=i==4?p[0]:i==6?p[1]:0
     for(let j=1;j<i;j++)c-=y[j]*y[i-j]
     y[i]=red(63*c)
   }
   let M=slots.map(i=>I.map(j=>i%2?(y[j-i]||0):+(j==i)))
   let q=[]
   cells.forEach((i,k)=>{
     let v=I.map(j=>red(M.reduce((s,r,l)=>s+p[2+8*k+l]*r[j],0)))
     q[i]=I.map(j=>red(I.slice(0,j+1).reduce((s,l)=>s+v[l]*v[j-l],0)))
   })
   return cells.filter(i=>![0,1,3].includes(i)).flatMap(i=>{
     let x=Math.floor(i/3),z=i%3
     return I.map(j=>red(q[i][j]+(x+z-1)*q[0][j]-x*q[3][j]-z*q[1][j]))
   })
 }
 let y=rel(X)
 check(y.every(v=>v%5==0),"grid")
 let cols=X.map((_,j)=>{
   let p=X.slice();p[j]+=5
   return rel(p).map((v,i)=>mod((v-y[i])/5))
 })
 let J=y.map((_,i)=>cols.map(c=>c[i]))
 let S=X.map((c,i)=>i<2?0:c)
 let W=X.map((c,i)=>i<2?(4+2*i)*c:(slots[(i-2)%8]-8)*c)
 for(let t of [S,W])check(J.every(r=>mod(r.reduce((s,v,i)=>s+t[i]*v,0))==0),"kernel")
 // Freeze A and the leading coefficient of cell 0.
 check(mod(W[0]*S[2]-W[2]*S[0])!=0,"slice")
 let free=range(66).filter(i=>i!=0&&i!=2)
 check(basis(cols).length==64&&basis(free.map(i=>cols[i])).length==64,"rank")
 function step(p,k){
   let f=rel(p)
   check(f.every(v=>v%k==0),"input lift")
   let rhs=f.map(v=>mod(-v/k))
   let R=basis(J.map((r,j)=>free.map(i=>r[i]).concat(rhs[j])))
   if(R.length==65)return null
   check(R.length==64&&R.every(([j],i)=>i==j),"pivots")
   let next=p.slice()
   R.forEach(([j,r])=>{next[free[j]]+=k*r[64]})
   check(rel(next).every(v=>v%(5*k)==0),"correction")
   return next
 }
 let p=step(X,5)
 if(!p)return [64,65]
 console.log("slice",JSON.stringify(p))
 check(step(p,25)===null,"unexpected lift modulo 125")
 return [64,64,65]
}
function cone(rs,o,fn){
 let U=range(9).filter(i=>i!=o)
 let res=[]
 for(let a of [i=>i%3,i=>i/3|0]){
   let edges=U.flatMap((i,j)=>{
     let k=U.findIndex(h=>a(h)==a(i))
     return k==j?[]:[[k,j]]
   })
   for(let s=0;s<32;s++)res.push(fn(edges.map(([k,j],i)=>add(rs[k],rs[j],s>>i&1?4:1))))
 }
 return Math.max(...res)
}
function obstruction(T,U,W,bad){
 let V=basis(space(D,null))
 let M=slots.map(i=>i%2?mul(mon(i),Y):mon(i))
 let roots=range(9).map(i=>{
   let x=add(add(T,add(U,T,-1),Math.floor(i/3)),add(W,T,-1),i%3)
   let r=getroot(x,V)
   if(!r||!eq(mul(r,r),x)){
     check(bad.includes(i),"missing square")
     return null
   }
   check(!bad.includes(i),"unexpected square")
   let coeff=M.map((s,j)=>{
     let c=r[slots[j]]
     r=add(r,s,-c)
     return c
   })
   check(r.every(x=>!x),"root basis")
   return coeff
 })
 let productRank=basis([T,U,W].flatMap(x=>M.map(v=>mul(v,getroot(x,V))))).length
 return om.filter(i=>bad.every(k=>k==i)).map(i=>{
   let rs=roots.filter((_,j)=>j!=i).map(r=>M.reduce((s,v,j)=>add(s,v,r[j]),zero))
   let bound=cone(rs,i,ws=>16-basis(ws.flatMap(w=>M.map(v=>mul(w,v)))).length)
   let ranks=lift(a,b,roots,i)
   check(bound===2&&productRank===16&&ranks.length==2+bad.length,"octic obstruction")
   return [i,ranks,bound,productRank]
 })
}
function getroot(x,V){
 if(x.every(t=>!t))return zero
 let k=x.findIndex(Boolean)
 if(k%2||![1,4].includes(x[k]))return false
 let h=k/2, z=zero.slice()
 z[h]=x[k]==1?1:2
 for(let i=1;i<=D-h;i++){
   let s=x[k+i]
   for(let j=1;j<i;j++)s-=z[h+j]*z[h+i-j]
   z[h+i]=mod(s*inv(2*z[h]))
 }
 let w=zero.slice()
 for(let [i,r] of V)if(z[i])w=add(w,r,z[i])
 return w
}

const tmp=zero.slice(), zbuf=zero.slice(),buf=zero.slice()
function square(x,V){
 let k=0
 while(k<n&&!x[k])k++
 if(k===n)return true
 if(k%2||x[k]===2||x[k]===3)return false
 let h=k/2, z=zbuf
 z.fill(0)
 z[h]=x[k]==1?1:2
 let u=inv(2*z[h])
 for(let i=1;i<=D-h;i++){
   let s=x[k+i]
   for(let j=1;j<i;j++)s-=z[h+j]*z[h+i-j]
   z[h+i]=mod(s*u)
 }
 // Each pivot coefficient is prescribed. Check the reconstructed square.
 let w=buf
 w.fill(0)
 for(let j=0;j<V.length;j++){
   let i=V[j][0], r=V[j][1]
   if(z[i])for(let l=i;l<n;l++)w[l]+=z[i]*r[l]
 }
 for(let i=0;i<n;i++){
   w[i]%=5
   if(i<=D&&w[i]!=z[i])return false
 }
 for(let i=D+1;i<n;i++){
   let s=0
   for(let j=0;j<=i;j++)s+=w[j]*w[i-j]
   if(s%5!=x[i])return false
 }
 return true
}
const om=[7,8,4], counts=[0,0,0]
let tries=0, pairs=0
function plus(P,Q){
 if(!P||!Q)return P||Q
 let [x,y]=P,[u,v]=Q
 if(x==u&&!mod(y+v))return null
 let s=mod(x==u?(3*x*x+a)*inv(mod(2*y)):(y-v)*inv(mod(x-u)))
 let X=mod(s*s-x-u)
 return [X,mod(s*(x-X)-y)]
}
function fixed(T,U,W,V){
 let M=V.map(p=>p[1]), S=[T,U,W].map(x=>getroot(x,V))
 // If no common zero, multiplying by L gives codimension at most one by the pencil trick.
 return basis(S.flatMap(s=>M.map(v=>mul(v,s)))).length < 2*D-1
}
let fixedCount=0, rejected=[0,0,0];let seen=new Set()
for(let P of pts){
 if(seen.has(String(P)))continue
 for(let Q of pts){
   let Z=P
   for(let j=0;j<D;j++)Z=plus(Z,Q)
   seen.add(String(Z))
   if(Z)seen.add(String([Z[0],mod(-Z[1])]))
 }
 let L=space(D,P),V=basis(L), A=new Map()
 for(let d=(model?2:1);d<=D/2;d++)for(let R of pts){
   let M=space(d,R)
   // h such that h*M*M lies in L
   let H=L.map(x=>div(x,mul(M[0],M[0])))
   for(let i=0;i<M.length;i++)for(let j=i;j<M.length;j++){
     let z=mul(M[i],M[j])
     H=intersect(H,L.map(x=>div(x,add(z,mul(M[0],M[0]),z[0]?0:1))))
   }
   if(model&&H.length!==(D-2*d||Number(String(P)===String(plus(R,R)))))throw Error("RR dimension")
   let hs=affine(H)
   if(!hs.length)continue
   let X=affine(M),B=X.map(x=>add(x,X[0],-1))
   // (t,w,r)=(a^2-2ab-b^2,a^2+b^2,a^2+2ab-b^2).
   // at O t=1, w=0 or 1 up to signs
   let J=[0,2] // at (1,2) t=-7=3, w=0
   let xs=X.map(x=>mul(x,x))
   for(let j of J){
     let C=B.map(x=>add(x,X[0],j)),cs=C.map(x=>mul(x,x))
     let c=inv(mod(1-2*j-j*j))
     for(let i=0;i<X.length;i++)for(let k=0;k<C.length;k++){
       let t=scale(add(add(xs[i],cs[k],-1),mul(X[i],C[k]),-2),c)
       let w=scale(add(xs[i],cs[k]),c)
       if(j==0&&eq(w,t))continue
       for(let h of hs){
         let T=mul(t,h),W=mul(w,h)
         if(!model&&(!T[D]||(D==10 ? T[1]>1||T[9]&&T[8] : T[D-1])||[1,2,3,4].some(c=>!mod(T.reduceRight((s,v)=>(s*c+v)%5,0)))))continue
         let u=key(T,D+1), v=key(mul(W,W))
         let g=A.get(u)
         if(!g)A.set(u,g=[key(mul(T,T))])
         if(!g.includes(v))g.push(v)
         tries++
       }
     }
   }
 }
 for(let g of A.values()){
   let t=unpack(g[0])
   if(g.length<2)continue
   let offsets=g.map(v=>add(unpack(v),t,-1))
   for(let p=1;p<g.length;p++)for(let q=1;q<g.length;q++){
     let v=g[p],w=g[q],X=offsets[p],Z=offsets[q]
     pairs++

     for(let i=0;i<n;i++)tmp[i]=(t[i]+X[i]+2*Z[i])%5
     if(!square(tmp,V))continue
     let bad=[4,7,8].filter(i=>!square(add(add(t,X,Math.floor(i/3)),Z,i%3),V))
     if(bad.length>1||[1,2,3,4].some(c=>eq(Z,scale(X,c)))||eq(t,add(unpack(v),unpack(w))))continue
     if(model&&D==8){
       check(a==4&&b==0&&P===null,"octic model")
       console.log(g[0],v,w,JSON.stringify(obstruction(t,unpack(v),unpack(w),bad)))
     }
     if(model&&D==10&&fixed(t,unpack(v),unpack(w),V)){fixedCount++;om.forEach((o,j)=>{if(bad.every(i=>i==o))rejected[j]++});continue};om.forEach((o,j)=>{if(bad.every(i=>i==o)){
       counts[j]++
       if(counts[j]<=2)console.log(o,P,g[0],v,w)
     }})
   }
 }
}
console.log(D,model,[a,b],tries,pairs,counts,fixedCount,rejected)
