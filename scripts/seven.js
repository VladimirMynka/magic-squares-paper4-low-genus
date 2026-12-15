// All polynomial arrays are in increasing order of degree.
function screen(p, mode, expected) {
  const mod = x => (x % p + p) % p
  const digits = (n,k) => Array.from({length:k}, (_,i) => Math.floor(n/p**i)%p)
  const sum = (...terms) => Array.from(
    {length:Math.max(...terms.map(t => t.length))},
    (_,i) => mod(terms.reduce((s,t) => s+(t[i] || 0),0)))
  function mul(a,b) {
    const out = Array(a.length+b.length-1).fill(0)
    for (let i=0;i<a.length;i++)
      for (let j=0;j<b.length;j++) out[i+j] += a[i]*b[j]
    return out.map(mod)
  }
  const sq = a => mul(a,a)
  const key = a => a.reduceRight((s,c) => p*s+mod(c),0)
  const squares = new Set()
  for (let i=0;i<p**7;i++) squares.add(key(sq(digits(i,7))))
  const ok = (a,b,c) => squares.has(key(sum(a,a,b,mul([-1],c))
                                      .map(z => mod(z*((p+1)/2)))))
  const n = [1,0,-2], Z = [1,0,2], L = [0,2]
  const counts = [0,0,0,0]
  const size = mode === "BE0" ? 2 : 3
  for (let i=1;i<p**(2*size);i++) {
    const v = digits(i,2*size)
    if (v.find(x => x !== 0) !== 1) continue
    const a = v.slice(0,size), b = v.slice(size)
    const d = sum(sq(a),mul([-2],sq(b)))
    const g = sum(sq(a),mul([2],sq(b)))
    const h = sum(g,mul([4],mul(a,b))), j = sum(g,mul([2],mul(a,b)))
    const f = sum(mul(Z,h),mul([0,4],j))
    function inspect(S,U,V) {
      counts[0]++
      if (mode === "AB" ? ok(S,V,U) && ok(V,S,U)
                        : ok(U,V,S) && ok(V,U,S)) {
        counts[key(U)===key(S) ? 1 : key(V)===key(S) ? 2 : 3]++
      }
    }
    if (size === 3) inspect(sq(mul(n,d)),sq(mul(n,h)),sq(f))
    else for (let r=0;r<p;r++) for (let l=0;l<p;l++) {
      if (mod(r*r-2*l*l+1)!==0) continue
      const u = sum(mul([r],sum(sq(Z),mul([2],sq(L)))),mul([4*l],mul(Z,L)))
      inspect(sq(mul(sq(n),d)),sq(mul(d,u)),sq(mul(n,f)))
    }
  }
  if (counts.some((x,i) => x!==expected[i])) throw Error(mode+" "+counts)
  console.log(mode, counts)
}
screen(5,"AB",[3906,124,0,0])
screen(3,"BE",[364,52,16,0])
screen(5,"BE0",[936,0,24,0])
