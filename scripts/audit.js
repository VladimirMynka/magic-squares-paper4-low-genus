// Confirm the complete Appendix B ledger, its handoff to Lean, and CAS outputs.
const assert=require('node:assert/strict')
const read=name=>require('node:fs').readFileSync(__dirname+'/../'+name,'utf8')
const result=name=>read('evidence/'+name)
const lean=read('lean/curves-seven-eight-cert/CurvesSevenEightCert/EightNineCurves.lean')
const lifts=JSON.parse(lean.match(/def lifts .*:= (\[[\s\S]*?\]\])/)[1])
const slices=result('one-8-10.txt').split('\n').filter(l=>l.startsWith('slice ')).map(l=>JSON.parse(l.slice(6)))
assert.equal(slices.length,4)
assert.deepEqual(slices,lifts)
console.log('All four first lifts equal StrategicE.SecondOrder.lifts in order.')
const line=[[8,18],[282,1664],[8748,93268],[260611,4325935],[5444291,129992738]]
const elliptic=[[0,0],[1440,3718],[77250,213690],[3267250,12206580],[110597500,518709486]]
for(let d=2;d<=10;d+=2){
 const totals=[0,0]
 for(let i=0;i<=(d===2?0:12);i++){
  const summary=result('one-'+d+'-'+i+'.txt').trim().split('\n').at(-1)
  const numbers=summary.match(/\d+/g).map(Number)
  assert.deepEqual(numbers.slice(0,2),[d,i])
  if(i===0)assert.deepEqual(numbers.slice(4,6),line[d/2-1])
  else { totals[0]+=numbers[4]; totals[1]+=numbers[5] }
  const survivors=i===10&&d===8?[8,12,8]:[0,0,0]
  const discards=i===10&&d===10?[240,160,240,160]:[0,0,0,0]
  assert.deepEqual(numbers.slice(6),survivors.concat(discards))
 }
 assert.deepEqual(totals,elliptic[d/2-1])
 console.log('Degree',d,'line and elliptic counts',line[d/2-1],totals)
}
const records=result('rats').trim().split('\n').filter(l=>!l.startsWith('//'))
assert.equal(records.length,236*6)
assert(!records.some(l=>/BAD|ALL|\?/.test(l)))
for(const file of ['contact.txt','proof.txt'])
 assert.deepEqual(result(file).trim().split('\n').filter(l=>!l.startsWith('//')),['_[1]=1'])
assert.equal(result('gen.err'),'')
assert.deepEqual(result('check.txt').trim().split('\n').map(l=>l.slice(0,2)),['AB','AC','AJ','BD','BE'])
assert.equal(result('four.txt'),'')
assert.equal(result('bridge.txt'),'')
assert.equal(result('search.txt').trim().split('\n').at(-1),'278466')
console.log('Two unit ideals, 236 records, five models, no four-label output, no bridge survivor, 278466 chart evaluations.')
for(const [file,row] of Object.entries({
 'wh5.txt':'5 793766 1058432355 4992190 0 0 0',
 'wh25.txt':'25 17018 26660160 3440 0 0 0',
 'qt.txt':'5398 124560277 537 0'
}))assert.equal(result(file).trim(),row)
assert.deepEqual(result('triples.txt').split('\n').filter(l=>/^\d/.test(l)),['7 41496 -138600 180625'])
assert.deepEqual(result('ell.txt').trim().split('\n'),Array(4).fill('verified'))
console.log('Rational search totals, primitive triple and four elliptic products match.')
