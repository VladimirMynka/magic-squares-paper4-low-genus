// Check every output join in F_5[x,y]/(y²-f) independently of the C++ search.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const digits=(n,k)=>Array.from({length:k},(_,i)=>Math.floor(n/5**i)%5)
function square(key,f){
 const root=digits(key,9), result=Array(19).fill(0)
 root.forEach((a,i)=>root.forEach((b,j)=>{
   if(i<6||j<6)result[i+j+(i>=6||j>=6?5:0)]+=a*b
   else f.forEach((c,k)=>result[i+j-12+k]+=a*b*c)
 }))
 return result.map(x=>x%5)
}
const totals=Array(6).fill(0), counts={}, seen=new Set()
for(let shard=0;shard<4;shard++){
 const lines=fs.readFileSync(__dirname+'/../evidence/gg'+shard+'.txt','utf8').trim().split('\n')
 lines.at(-1).split(' ').slice(1).forEach((x,i)=>totals[i]+=Number(x))
 for(const line of lines){
  if(!line.startsWith('hit '))continue
  assert(!seen.has(line))
  seen.add(line)
  const [n,t,v,w,mask]=line.slice(4).split(' ').map(Number)
  const [T,V,W]=[t,v,w].map(x=>square(x,digits(n,7)))
  const onLine=(a,b,c)=>T.every((x,i)=>(a*x+b*V[i]+c*W[i])%5===0)
  const equation=mask===15?'m':onLine(-3,1,2)?'S+2D':'2S+D'
  assert(mask===15?onLine(-1,1,1):onLine(-3,1,2)||onLine(-3,2,1))
  counts[n]=(counts[n]||0)+1
  console.log(line,equation)
 }
}
assert.deepEqual(counts,{16276:32,16978:16})
assert.deepEqual(totals,[286,27553920,38867145,48,48,36])
console.log(totals,counts)
