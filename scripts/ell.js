const mod=x=>(x%5+5)%5,inv=[0,1,3,2,4]
function unpack(n){return Array.from({length:17},(_,i)=>Number(BigInt(n)/5n**BigInt(16-i)%5n))}
function times(a,b){return a.map((_,i)=>mod(a.slice(0,i+1).reduce((s,x,j)=>s+x*b[i-j],0)))}
function root(a){
 let z=a.map(()=>0),k=a.findIndex(Boolean)
 if(k<0)return z
 if(k%2||![1,4].includes(a[k]))throw Error()
 z[k/2]=a[k]==1?1:2
 for(let i=1;i<=16-k;i++)z[k/2+i]=mod(inv[2*z[k/2]]*(a[k+i]-times(z,z)[k+i]))
 return z
}
function rank(v){
 let p=[]
 for(let a of v){
 for(let [i,b] of p)a=a.map((x,j)=>mod(x-a[i]*b[j]))
 let i=a.findIndex(Boolean)
 if(i>=0)p.push([i,a.map(x=>mod(x*inv[a[i]]))])
 }
 return p.length
}
const mon=k=>Array.from({length:17},(_,j)=>+(j===k))
const Y=root(mon(0).map((a,i)=>mod(a-(i===4))))
function decode(a){
 let v=[]
 for(let j=8;j>=0;j--)if(j!==1){
 let n=v[v.length]=a[8-j],b=j%2?times(mon(8-j),Y):mon(8-j)
 a=a.map((x,i)=>mod(x-n*b[i]))
 }
 if(a.slice(0,9).some(Boolean))throw Error()
 return v
}
const k=[8,7,6,5,4,3,2,0]
function product(a,b){
 let c=Array(17).fill(0)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 let n=a[i]*b[j],d=k[i]+k[j]
 c[d]+=n
 if(k[i]%2&&k[j]%2)c[d-4]-=n
 }
 return c.map(mod)
}
for(let s of require('fs').readFileSync(0,'utf8').trim().split('\n')){
 let [t,x,y]=s.split(' ').map(unpack)
 let r=Array.from({length:9},(_,k)=>{
 let q=t.map((a,i)=>mod(a+Math.floor(k/3)*(x[i]-a)+k%3*(y[i]-a)))
 let a=root(q)
 if(a[0]!=1||times(a,a).some((v,i)=>v!=q[i]))throw Error()
 return decode(a)
 })
 let w=r.map(a=>product(a,a))
 w.forEach((v,k)=>v.forEach((a,i)=>{if(mod(a-w[0][i]-Math.floor(k/3)*(w[3][i]-w[0][i])-k%3*(w[1][i]-w[0][i])))throw Error()}))
 for(let i of [4,5,7,8]){
 let u=r.filter((_,k)=>k!=i)
 if(rank(u.flatMap(a=>u.map(b=>product(a,b))))!=16)throw Error()
 }
 console.log('verified')
}

