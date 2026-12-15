const names='ABCDEFGHJ',P=[[1,0],[-1,-1],[0,1],[-1,1],[0,0],[1,-1],[0,-1],[1,1],[-1,0]]
for(const [m,p] of [[8,2],[16,2],[9,3],[27,3],[5,5],[25,5]]){
 const Q=new Set(Array.from({length:m},(_,i)=>i*i%m))
 for(const mask of ['AB','AC','AE','AF','BD','BE']){
  let n=0
  for(let e=0;e<m;e++)for(let u=0;u<m;u++)for(let v=0;v<m;v++)
   if((e%p||u%p||v%p)&&P.every(([i,j],k)=>
    mask.includes(names[k])||Q.has((e+i*u+j*v+2*m)%m)))n++
  console.log(mask,m,n)
 }
}
