const R=n=>Array.from({length:n},(_,i)=>i),F=R(25)
const m=x=>(x%5+5)%5,e=(x,y)=>m(x)+5*m(y)
const tab=f=>F.map(i=>F.map(j=>f(i%5,i/5|0,j%5,j/5|0)))
const A=tab((a,b,c,d)=>e(a+c,b+d)),M=tab((a,b,c,d)=>e(a*c+2*b*d,a*d+b*c))
const inv=F.map(x=>M[x].indexOf(1)), sq=F.map(x=>M[x][x])
const scale=(a,c)=>a.map(x=>M[x][c])
const add=(a,b,c=1)=>a.map((x,i)=>A[x][M[b[i]][c]])
function mul(a,b){
 let r=R(a.length+b.length-1).fill(0)
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=A[r[i+j]][M[a[i]][b[j]]]
 return r
}
function div(a,b){
 let r=a.slice(), d=b.length-1
 for(let i=r.length-1;i>=d;i--)for(let j=0;j<d;j++)
    r[i-d+j]=A[r[i-d+j]][M[M[4][r[i]]][b[j]]]
 return r.slice(0,d).some(Boolean)?null:r.slice(d)
}
function test(a){
 let k=a.findIndex(Boolean)
 if(k<0)return R(D+1).fill(0).join(".")
 let z=sq.indexOf(a[k])
 if(k%2||z<0)return false
 let h=k/2,b=[z]
 for(let i=1;i<=D-h;i++){
   let c=a[k+i]
   for(let j=1;j<i;j++)c=A[c][M[4][M[b[j]][b[i-j]]]]
   b.push(M[c][inv[M[2][z]]])
 }
 return mul(b,b).every((x,i)=>x==a[k+i])?R(h).fill(0).concat(b).join('.'):false
}
const D=+process.argv[2], polys=k=>R(25**k).map(v=>R(k).map(i=>Math.floor(v/25**i)%25).concat(1))
function gcd(a,b){
 while(b.length){
   b=scale(b,inv[b.at(-1)])
   while(a.length>=b.length){
     let z=M[4][a.at(-1)]
     for(let i=0;i<b.length;i++)a[a.length-b.length+i]=A[a[a.length-b.length+i]][M[z][b[i]]]
     a.pop()
   }
   while(!a.at(-1)&&a.length)a.pop()
   ;[a,b]=[b,a]
 }
 return a
}
function cone(rs,o,fn){
 let U=R(9).filter(i=>i!=o)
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
let cnt=[0,0,0],pairs=0,num=0
let forms=D==4 ? polys(3).map(u=>u.slice(0,3).concat(0,1)) :
 [[1],...[1,2,3,4].flatMap(d=>polys(d-1).map(u=>u.slice(0,d-1).concat(0,1)))]
for(let t of forms){
 let best=t.join()
 if(F.slice(1).some(c=>{
   let x=1
   return t.slice().reverse().map(v=>{let y=M[x][v];x=M[x][c];return y}).reverse().join()<best
 }))continue
 num++
 let pad=(v,d)=>v.concat(R(d+1-v.length).fill(0)),T=pad(mul(t,t),2*D),g=new Map()
 for(let d of [1,2]){
   let L=R(d+1).flatMap(polys).filter(h=>h.length<=t.length&&div(t,h))
   for(let a of L)for(let b of L){
     if(a.length+b.length-1>t.length)continue;let h=div(t,mul(a,b))
     if(!h||h.length>D-2*d+1||a.join()>=b.join())continue
     let X=pad(mul(h,mul(a,a)),D),Y=pad(mul(h,mul(b,b)),D)
     for(let c=1;c<=12;c++){ // use both representatives when sign pairs straddle the enumeration
       for(let s of [c,c+12]){
         let w=scale(add(scale(X,s),Y,inv[s]),inv[10])
         let v=add(mul(w,w),T,4)
         if(v.some(Boolean))g.set(v.join(),v)
       }
     }
   }
 }
 for(let x of g.values())for(let y of g.values()){
   pairs++
   if(!test(add(add(T,x),y,2)))continue;let bad=[4,7,8].filter(k=>!test(add(add(T,x,k/3|0),y,k%3)))
   ;[7,8,4].forEach((o,j)=>{if(bad.every(k=>k==o)){
     let rs=R(9).filter(i=>i!=o).map(i=>test(add(add(T,x,i/3|0),y,i%3)).split('.').map(Number))

     let f=rs.reduce((a,b)=>{b=b.slice();while(b.length&&!b.at(-1))b.pop();return gcd(a,b)},[])
     if(f.length==1&&rs.some(r=>r[D])){
 ++cnt[j];if(D!=4)return
 let b=R(5).map(j=>rs.map(r=>r[j])), c=b.map(v=>v.map(t=>e(t%5,-(t/5|0))))
 let piv=[]
 for(let a of c){
   for(let [i,v] of piv)a=add(a,v,M[4][a[i]])
   let j=a.findIndex(Boolean)
   if(j>=0)piv.push([j,scale(a,inv[a[j]])])
 }
 let r=b.map(a=>{for(let [i,v] of piv)a=add(a,v,M[4][a[i]]);return a})
 function len(P){
   let l=P.map(v=>{v=v.slice();while(v.length&&!v.at(-1))v.pop();return v})
   return D-Math.max(...l.map(v=>v.length))+l.reduce(gcd,[]).length
 }
 console.log(len(R(8).map(i=>r.map(v=>v[i]))),cone(rs,o,len))
}
   }})
 }
}
console.log(num,pairs,cnt)
