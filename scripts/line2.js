const mod=x=>(x%5+5)%5,R=[0,1,2,3,4],P=R.flatMap(x=>R.map(y=>[1,x,y])).concat(R.map(y=>[0,1,y]),[[0,0,1]])
const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0))
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d].map(mod)
for(const o of [7,8,4]){
let g=Array.from({length:9},(_,i)=>[1,(i/3|0)-1,i%3-1]).filter((_,i)=>i!=o)
for(let p of P){
 let s=P.filter(v=>!dot(v,p)).map(v=>g.filter(t=>!dot(v,t)&&cross(t,p).some(Boolean)).length).filter(Boolean)
 if(s.length==4)console.log(o,p,s,P.filter(v=>!dot(v,p)).map(v=>{let w=P.find(z=>!dot(z,p)&&z!=v);return [...new Set(g.filter(t=>!dot(v,t)&&dot(w,t)).map(t=>[1,4].includes(dot(w,t))))].length}).filter(t=>t==2).length)
}
for(let n=1;n<15625;n++)if(n.toString(5)[0]=='1'){
 let [a,b,c,d,e,f]=n.toString(5).padStart(6,'0').split('').map(Number)
 let m=[[2*a,d,e],[d,2*b,f],[e,f,2*c]]
 if(!dot(m[0],cross(m[1],m[2])))continue
 let t=g.filter(v=>!dot(v,m.map(r=>dot(v,r))))
 if(t.length==6)console.log(o,'conic',a,b,c,d,e,f)
}}

