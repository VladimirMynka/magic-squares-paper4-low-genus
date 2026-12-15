const names='ABCDEFGHJ',P=[[1,0],[-1,-1],[0,1],[-1,1],[0,0],[1,-1],[0,-1],[1,1],[-1,0]]
const triples=['DCH','JEA','BGF','DJB','CEG','HAF','DEF','BEH']
function det(a,b,c){let [[x,y],[u,v],[s,t]]=[a,b,c].map(k=>P[names.indexOf(k)]);return (u-x)*(t-y)-(v-y)*(s-x)}
const sq=(a,b)=>a*b>0&&Number.isInteger(Math.sqrt(a*b))
for(const mask of ['AB','AE','AF','BD','BE']){
let L=[...names].filter(k=>!mask.includes(k)),T=triples.filter(t=>[...t].every(k=>L.includes(k)))
for(let i=1;i<128;i++){
let S=L.filter((k,j)=>i>>j&1),small=k=>S.includes(k)
if(S.length>3||S.length==3&&det(...S))continue
let field=0,ok=true
for(let t of T){
let a=[...t].filter(small).length
if(!a||a==3)continue
let f=small(t[1])==(a==1)?-1:2
if(field&&field!=f)ok=false
field=f
let O=L.filter(k=>!t.includes(k)),v=k=>det(t[0],t[1],k)
let swap=O.every(k=>O.every(j=>small(j)!=small(k)||sq(v(k),v(j))))
let fix=a==2&&S.every(k=>t.includes(k))&&O.every(k=>sq(v(k),v(O[0]))||sq(f*v(k),v(O[0])))
if(!swap&&!fix)ok=false
}
if(S.length>=2){
let v=k=>det(S[0],S[1],k),O=L.filter(k=>v(k))
if(field&&!O.every(k=>sq(v(k),v(O[0]))||sq(field*v(k),v(O[0]))))ok=false
}
if(ok)console.log(mask,S.join(''),field)
}}
