// Standalone check in the affine coordinate ring. Coordinates are
// (1,x,...,x^4,y,xy,x^2y) in degree 8 and (1,...,x^8,y,...,x^6y) in 16.
const assert=require("node:assert/strict")
const idx=n=>Array.from({length:n},(_,i)=>i), mod=x=>(x%5+5)%5
const ones=(n,i)=>idx(n).map(j=>+(i===j))
const add=(a,b,c=1)=>a.map((v,j)=>v+c*b[j])
const lin=(v,c)=>v.map(x=>x*c)
const t=[1,0,4,0,1,0,0,0], f=k=>add(t,[0,0,0,0,0,1,0,1],k)
const data=[
 [t,[4,3,0,3,1,4,2,1],f(2),[4,3,0,3,1,1,3,4],[1,3,2,2,1,0,0,0],f(1),f(3),f(4)],
 [t,[4,2,0,2,1,3,1,2],f(4),[4,2,0,2,1,2,4,3],[1,2,2,3,1,0,0,0],f(2),f(1),f(3)]
]
function prod(u,v,A=4,B=0){
 let q=Array(16).fill(0)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   let c=u[i]*v[j]
   if(i<5&&j<5)q[i+j]+=c
   else if(i>=5&&j>=5){
     q[i+j-7]+=c
     q[i+j-9]+=A*c
     q[i+j-10]+=B*c
   }else q[4+i+j]+=c
 }
 return q
}
const residual=q=>[2,4,5,6,7].flatMap(k=>{
 let i=Math.floor(k/3),j=k%3
 return add(add(add(q[k],q[0],i+j-1),q[3],-i),q[1],-j)
})
function F(p){
 let v=idx(8).map(i=>p.slice(2+8*i,10+8*i))
 return residual(v.map(x=>prod(x,x,p[0],p[1])))
}
function jac(v){
 return idx(66).map(j=>{
   let q=v.map((w,i)=>{
     if(j>=2)return (i===Math.floor((j-2)/8))?lin(prod(w,ones(8,(j-2)%8)),2):Array(16).fill(0)
     // Only y^2 changes. Derivatives are x and 1.
     let p=Array(16).fill(0)
     for(let l=5;l<8;l++)for(let m=5;m<8;m++)p[l+m-9-j]+=w[l]*w[m]
     return p
   })
   return residual(q).map(mod)
 })
}
// Column echelon with the preimage attached. Free parameters are derived,
// without imposing the jet slice.
function reduce(C){
 let piv=[],ker=[]
 function rem(a){
   a=a.map(mod)
   for(let [i,r] of piv)a=add(a,r,-a[i]).map(mod)
   return a
 }
 C.forEach((v,j)=>{
   let a=rem(v.concat(ones(C.length,j))),i=a.findIndex(Boolean)
   if(i>=v.length)ker.push(a.slice(v.length))
   else piv.push([i,lin(a,[0,1,3,2,4][a[i]]).map(mod)])
 })
 return {piv,ker,rem}
}
function verify(v){
 let p=[4,0,...v.flat()]
 let J=jac(v), {piv,ker,rem}=reduce(J)
 assert.equal(piv.length,64);assert.equal(ker.length,2)
 let first=F(p)
 assert(first.every(x=>x%5===0))
 let u=rem(first.map(x=>x/5).concat(Array(66).fill(0)))
 assert(u.slice(0,80).every(x=>!x))
 let count=0
 for(let a=0;a<5;a++)for(let b=0;b<5;b++){
   let c=add(add(u.slice(80),ker[0],a),ker[1],b).map(mod)
   let r=F(add(p,c,5))
   assert(r.every(x=>x%25===0))
   let obstruction=rem(r.map(x=>x/25).concat(Array(66).fill(0)))
   assert(obstruction.slice(0,80).some(Boolean))
   count++
 }
 let q=v.map(w=>prod(w,w))
 let extra=add(add(lin(q[0],-3),q[1],2),q[3],2).map(mod)
 assert(extra.slice(9).every(x=>!x));assert.equal(extra[0],1)
 // A polynomial square root is forced through degree four by the unit constant.
 // A pure y multiple would have square vanishing at x=0.
 let h=ones(8,0)
 for(let k=1;k<=4;k++)h[k]=mod(3*(extra[k]-prod(h,h)[k]))
 let diff=add(prod(h,h),extra,-1).map(mod)
 assert(diff.some(Boolean))
 let ranks=[]
 for(let a of [i=>i%3,i=>Math.floor(i/3)]){
   let edges=idx(8).map(i=>[idx(8).find(j=>a(i)==a(j)),i]).filter(([j,i])=>i!=j)
   for(let mask=0;mask<32;mask++){
     let rows=edges.flatMap(([l,i],k)=>idx(8).map(j=>
       prod(add(v[l],v[i],mask>>k&1?1:-1),ones(8,j))))
     ranks.push(reduce(rows).piv.length)
   }
 }
 assert.equal(Math.min(...ranks),14)
 // Recover the jet key from the square via the odd part times Y.
 // Here Y^2=1-z^4 through order 16.
 function jet(r){
   let a=Array(17).fill(0), y=[1,2,3,4,0]
   for(let i=0;i<=8;i++)a[16-2*i]=mod(r[i])
   for(let i=0;i<=6;i++)for(let k=0;13-2*i+4*k<=16;k++)
       a[13-2*i+4*k]+=r[9+i]*y[k]
   return a.reduce((s,x)=>5*s+mod(x),0)
 }
 console.log(q.slice(0,4).map(jet),extra.slice(0,9).join(""),diff.join(""),count,Math.min(...ranks))
}
for(let v of data){verify(v);verify([0,3,6,1,4,7,2,5].map(i=>v[i]))}
