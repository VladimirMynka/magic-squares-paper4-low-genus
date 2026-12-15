const grid=[[1,0],[-1,-1],[0,1],[-1,1],[0,0],[1,-1],[0,-1],[1,1],[-1,0]]
const names="ABCDEFGHJ", masks=['AB','AC','AE','AF','AJ','BD','BE','BH']
function match(g){
 if(!g.length)return [[]]
 return [...g.slice(1)].flatMap(t=>match(g.slice(1).replace(t,'')).map(s=>[g[0]+t,...s]))
}
const trim=p=>{while(p.length&&!p.at(-1))p.pop();return p}
const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)))
const mul=(a,b)=>{if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0n)
a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]+=v*w));return trim(c)}
const neg=a=>a.map(x=>-x)
function gcd(a,b){return b?gcd(b,a%b):a}
function prim(p){if(!p.length)return [];let d=p.reduce(gcd)||1n;if(p.at(-1)*d<0n)d=-d;return p.map(x=>x/d)}
function pgcd(a,b){
 if(!b.length)return prim(a)
 while(a.length>=b.length)a=prim(add(mul(a,[b.at(-1)]),neg(mul(b,[...Array(a.length-b.length).fill(0n),a.at(-1)]))))
 return pgcd(b,a)
}
const edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]
function matrix(g){
 let [x,y]=grid[g[3]]
 function X(i,t){
 let [u,v]=grid[t]
 if(i===3)return trim([BigInt(u-x),BigInt(v-y)])
 let [a,b]=grid[g[i][0]],[c,d]=grid[g[i][1]]
 return trim([BigInt((u-a)*(d-b)-(v-b)*(c-a))])
 }
 return g.flatMap((s,i)=>[...s].map(t=>edges.map(([j,k])=>{
 let f=X(j===i?k:j,t),q=mul(f,f)
 return i===j?q:i===k?neg(q):[]
 })))
}
function minors(M){
 let D=new Map([[0,[1n]]])
 function det(i){
 if(D.has(i))return D.get(i)
 let s=[],r=i.toString(2).replaceAll('0','').length-1
 for(let j=0;j<7;j++)if(i>>j&1)s=add(neg(s),mul(M[j][r],det(i^(1<<j))))
 D.set(i,s);return s
 }
 return Array.from({length:7},(_,i)=>det(127^(1<<i))).reduce(pgcd,[])
}
function* casesG(h){
 let g=[...'012345678'].filter(t=>!h.includes(names[t])).join('')
 for(let s of g)for(let l of match(g.replace(s,'')))yield [...l,s]
}
const show=g=>g.map(s=>[...s].map(i=>names[i]).join('')).join(' ')
function ker(M,n=6){
 let piv=[],a=M.map(r=>r.slice())
 for(let j=0;j<n;j++){
 let i=a.findIndex((r,i)=>i>=piv.length&&r[j])
 if(i<0)continue
 let r=a[i];a[i]=a[piv.length];a[piv.length]=r
 for(let k=0;k<a.length;k++)if(k!==piv.length&&a[k][j])a[k]=prim(a[k].map((x,l)=>x*r[j]-a[k][j]*r[l]))
 piv.push(j)
 }
 return Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i)).map(i=>{
 let d=piv.reduce((z,j,k)=>z*a[k][j],1n)
 let v=Array(n).fill(0n);v[i]=d;piv.forEach((j,k)=>v[j]=-d*a[k][i]/a[k][j]);return prim(v)
 })
}
function eva(f,x,y){return f.reduceRight((s,c,i)=>s*x+c*y**BigInt(f.length-1-i),0n)}
function* roots(p){
 yield [1n,0n]
 if(!p.length)return
 if(!p[0])yield [0n,1n]
 let a=p.find(t=>t),b=p.at(-1)
 for(let i=1n;i<=(a<0?-a:a);i++)if(a%i===0n)
 for(let j=1n;j<=b;j++)if(b%j===0n&&gcd(i,j)===1n)
 for(let x of [i,-i])if(!eva(p,x,j))yield [x,j]
}
function mat(g,x,y){
 let M=matrix(g)
 return M.map((r,l)=>r.map((p,i)=>eva(p,x,y)*y**BigInt(l!==6&&edges[i][1]===3?3-p.length:0)))
}
function pf(v){let [a,b,c,d,e,f]=v;return b*c*d*e-a*c*d*f+a*b*e*f}
function rank5(M,j){
 let m=M.map(r=>r.filter((_,k)=>k!==j))
 let a=[]
 for(let i=0;i<7;i++)for(let k=0;k<i;k++){
 let t=m.filter((_,l)=>l!==i&&l!==k)
 function det(r){
 if(r===0)return [1n]
 let s=[],p=r.toString(2).replaceAll('0','').length-1
 for(let b=0;b<5;b++)if(r>>b&1)s=add(neg(s),mul(t[b][p],det(r^(1<<b))))
 return s
 }
 a=pgcd(a,det(31))
 }
 return a
}
function line(g,x,y){
 return g.map((s,i)=>{
 let [a,b]=grid[s[0]]
 if(i===3)return [y,x,-BigInt(a)*y-BigInt(b)*x]
 let [c,d]=grid[s[1]]
 return [BigInt(d-b),BigInt(a-c),BigInt(b*c-a*d)]
 })
}
function* candidates(V){
 if(V.length===1){if(!pf(V[0]))yield V[0];return}
 if(V.length!==2)throw Error('dim')
 let [u,v]=V
 let [a,b,c,d,e,f]=u.map((z,i)=>[z,v[i]])
 let F=(...ps)=>ps.reduce(mul)
 let p=prim(add(add(F(b,c,d,e),neg(F(a,c,d,f))),F(a,b,e,f)))
 if(!p.length)throw Error('allpf')
 for(let [x,y] of roots(p)){
 let w=u.map((z,i)=>z*y+x*v[i])
 if(w.every(Boolean)&&!pf(w))yield w
 }
}
for(let h of masks){
 let count=[0,0,0,0]
 for(let g of casesG(h)){
 let M=matrix(g),d=minors(M)
 if(!d.length){
 let V=ker(mat(g,19n,31n))
 if(V.length===3){
 if(!ker(line(g,19n,31n),3).length||!ker(line(g,1n,0n),3).length)throw Error('rank')
 count[0]++;continue
 }
 if(V.length!==1||!V[0].includes(0n))throw Error('zero')
 if(rank5(M,V[0].indexOf(0n)).length)throw Error("identical")
 d=rank5(M,V[0].findIndex(Boolean))
 if(!d.length)throw Error('5')
 count[1]++
 }
 for(let [x,y] of roots(d)){
 let L=line(g,x,y)
 if(ker(L,3).length)continue
 let V=ker(mat(g,x,y))
 if(!V.length||V[0].some((_,i)=>V.every(v=>!v[i])))continue
 count[2]++
 for(let w of candidates(V)){
 count[3]++
 console.log(h,show(g),x+'/'+y,w.join(','))
 }
 }
 }
 console.error(h,count)
}
