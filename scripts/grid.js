// Grid indices use row-major order on {-1,0,1}².
const assert = require('node:assert/strict')
const row = i => [1, Math.floor(i/3)-1, i%3-1]
const det = A => A.length === 1 ? A[0][0] :
  A[0].reduce((s,x,i)=>s+(-1)**i*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==i))),0)
const bracket = (...ids) => det(ids.map(row))
const product = (a,b,c,d) => bracket(a,b,c)*bracket(a,b,d)*bracket(c,d,a)*bracket(c,d,b)
const pairs = [[2,7],[0,5],[3,8],[1,6]]
assert.equal(product(0,5,6,7),24)
const edges=[]
for(let i=0;i<4;i++) for(let j=i+1;j<4;j++) {
  const k=product(...pairs[i],...pairs[j])
  console.log(i,j,k)
  if(k===24)edges.push([i,j])
}
assert.deepEqual(edges,[[0,1],[0,2],[1,3],[2,3]])
for(let n=0;n<16;n++) {
 const signs=pairs.map((_,i)=>1-2*((n>>i)&1))
 if(edges.every(([i,j])=>signs[i]*signs[j]===-1)){
   assert.equal(signs.reduce((x,y)=>x+y),0)
   console.log(signs)
 }
}

// Alternating minors for all five-element subsets in the conic image test.
function* subsets(a,k){
 if(!k) { yield []; return }
 for(let i=0;i<=a.length-k;i++) for(const b of subsets(a.slice(i+1),k-1))yield [a[i],...b]
}
function minor(A,i,j){return det(A.filter((_,k)=>k!==i).map(r=>r.filter((_,l)=>l!==j)))}
function q(A,v){return A.reduce((sum,r,i)=>sum+v[i]*r.reduce((s,x,j)=>s+x*v[j],0),0)}
for(const [mask,want] of [[383,[8,1,0]],[255,[8,0,6]],[495,[4,4,12]]]){
 const points=Array.from({length:9},(_,i)=>i).filter(i=>(mask>>i)&1).map(row)
 const counts={'3,0':0,'3,1':0,'2,0':0}
 for(const five of subsets(points,5)){
  const rows=five.map(([x,y,z])=>[x*x,y*y,z*z,x*y,y*z,z*x])
  const [a,b,c,d,e,f]=rows[0].map((_,j)=>(-1)**j*det(rows.map(r=>r.filter((_,k)=>k!==j))))
  const Q=[[2*a,d,f],[d,2*b,e],[f,e,2*c]]
  if(!det(Q))continue
  const adj=Q.map((r,i)=>r.map((_,j)=>(-1)**(i+j)*minor(Q,j,i)))
  const off=points.filter(v=>q(Q,v)!==0)
  let pairs=0
  for(const [[x,y,z],[u,v,w]] of subsets(off,2))if(!q(adj,[y*w-z*v,z*u-x*w,x*v-y*u]))pairs++
  counts[[off.length,pairs]]++
 }
 console.log(mask,counts)
 assert.deepEqual(Object.values(counts),want)
}
