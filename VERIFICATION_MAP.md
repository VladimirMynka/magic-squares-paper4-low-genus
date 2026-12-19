# Paper 4 verification map

The section numbers refer to the revised manuscript. All theorem statements concern geometry or arithmetic over fields. Their proofs use the paper in addition to the finite checks below. TCB-0 applies to the Lean declarations under their stated hypotheses. The kernel does not execute the external enumerations or identify their inputs with curves.

[Replay commands](README.md) · [249 full declaration names and axioms](evidence/axiom_report.txt) · [Lean sources](lean/curves-seven-eight-cert/CurvesSevenEightCert) · [v1 archive](evidence/full_extended_monograph.tex)

## Theorems in order

| Theorem | Paper argument and completeness | Checked ingredients |
| --- | --- | --- |
| 1, seven roots (§§2–9) | The grid covers the omission orbits. Removing the fixed divisor of each progression gives an even base degree. The generic-point calculation rules out sections meeting the distinct locus. The numerical alternatives still require separate quartic and sextic exclusions, including nonsplit normalizations. | `StrategicB.burnside`, `CurvesSevenEightCert.sevenOrbits`, `StrategicB.configurations`, `StrategicB.apertureDegree`, `CurvesSevenEightCert.sevenCases`. |
| 2, octics (§§10–19) | Squaring gives an elementary abelian cover. Branch counts, parity supports and incidence bound the possible images. §§11–16 impose the marked-line, contact and sign restrictions. §§17–19 cover both possible genera of a quartic image and separate exhaustiveness from existence and arithmetic. The count is over Q modulo signs with fixed labels. | `CurvesSevenEightCert.octicCases`, `StrategicF.noK4`, `StrategicF.conicCount`, `StrategicF.quarticCount`, `StrategicF.contactBudget`, `Wave6S.contactBudget`, `Wave6S.contactResultant`, `Wave4M.supports`. See the elimination protocol below. |
| 3, eight and nine roots (§§20–26) | Projection, splitting, good models, specialization with multiplicities and the intersection inequalities reduce the proof to bounded component degrees and Frobenius orbits. §§24–26 treat rational degree twelve, genus two and squaring at equality. | `StrategicE.burnside`, `CurvesSevenEightCert.eightOrbits`, `StrategicE.conicCovers`, `StrategicE.linesFive`, `StrategicE.pairConflict`, `StrategicE.noMultiple`, `StrategicE.noMixed`, `StrategicE.pairAtTwelve`, `StrategicE.smallGenusTwo`. `CurvesSevenEightCert.eightBound` requires N > 10, supplied in genus at most one by the paper. |
| 4, hourglass group (§3) | Descent bounds the rank. Nodal exponents and halving give the full group. | `Hourglass.twist`, `Hourglass.marked`, `Hourglass.node`. The rank and generators require the paper. |
| 5, generic points (§3) | Complementary abscissae are integral at the two rational places. The specialized units force the common abscissa. The exponent argument uses the rank hypothesis also for ramified extensions. | `Hourglass.torus`, `Hourglass.nodal_rigidity`, `CurvesSevenEightCert.hourglassUnits`, `Hourglass.exponent_rigidity`. |
| 6, BH degree (§6) | The three circle parameters restrict pole and zero divisors. Proportional functions and the remaining mixed configurations are treated separately. | `Hourglass.norm_obstruction`, `Hourglass.mixed_identity`, `Hourglass.sextic_identity`, `Hourglass.mixed_divisors`. |
| 7, AF and BD (§8) | Field degrees at common zeros and signed differences constrain the sextic after the quartic exclusion. | `StrategicB.noFive`, `StrategicB.Tangents.noTriangle`, `StrategicB.Sextic.reduction`, `StrategicB.Sextic.af`, `StrategicB.Sextic.bd`, `StrategicB.Sextic.contact`. |
| 8, AJ and BH (§11) | Balance on the tree of the marked normalization controls attachment directions without good reduction of the map. | `StrategicF.Octic.signBalance`, `StrategicF.Octic.gapIdentity`, `StrategicF.Octic.directions`, `StrategicF.Octic.expansion`, `StrategicF.Octic.antipodal`. |
| 9, AC (§12) | The terminal configurations force a coefficient forbidden modulo nine. The paper proves the unit hypothesis. | `StrategicF.Endpoint.terminal`, `StrategicF.Endpoint.cubicObstruction`, `CurvesSevenEightCert.endpointCubic`. |
| Unnumbered theorem, parallel apertures (§16) | Local valuations and the group argument apply to every index. The bounded searches in Supplement D have no role in this implication. | Paper proof. [search.gp](scripts/search.gp) and [symbolic.gp](scripts/symbolic.gp) concern the separate searches only. |
| Unnumbered theorem, elliptic quartic exclusion (§17) | The net in the complete embedding gives the reciprocal relation. All admissible pairings are tested including infinity. The final determinant product excludes the residual AE case. | `Wave3G.reciprocalPfaffian`, `Wave3G.plucker`, `Wave3G.polarSquare`, `Wave3G.aePolar`, [quartic.js](scripts/quartic.js), [output](evidence/quartic.txt). |

## Reproducing the external parts

The [B](evidence/supplement/B.tex), [C](evidence/supplement/C.tex), [D](evidence/supplement/D.tex) and [E](evidence/supplement/E.tex) extracts preserve the extended listings. Use [enumerate.sh](scripts/enumerate.sh) and [cas.sh](scripts/cas.sh) for paths and command order. Run in a disposable copy. The files below contain actual inputs or outputs. A checksum only tests byte identity.

### Seven roots and classification

* §§4–5 derive the local conditions for `StrategicB.Descent.candidates`. They give upper bounds. The paper constructs the sections and proves the lower bounds. §9 reduces the remaining polynomial identities to finite coefficient choices. [seven.js](scripts/seven.js) tests the three families [AB, BE and BE0](evidence/seven.txt). The separate norm filter is `StrategicB.Torus25.empty`.
* §§13–15 use [contact.sing](scripts/contact.sing) and [gen.gp](scripts/gen.gp) with [generated input](evidence/proof.sing). Inverting the required factors restricts to the indicated open sets. Both ideals contain 1. The exceptional factors require the case splits in the text. [signs.js](scripts/signs.js) and [residues.js](scripts/residues.js) test the sign partitions and residue constraints.
* §19 starts with the allowed support distributions. [replay.js](scripts/replay.js) generates [Singular input](evidence/replay.sing) for 540 systems before the two scale charts. The inverse variable removes forbidden zeros. Factoring a univariate member and following every rational linear factor exhausts rational solutions. Unit ideals terminate empty branches. Six linear pivots determine a record. The [236 records](evidence/rats) reduce by sign to 118 tests in [check.gp](evidence/check.gp). The square-class and divisibility tests leave [five rows](evidence/check.txt). The [quartic audit](evidence/supplement/quartic-audit.js) matches the saved inputs to the generator and checks the sign pairs using the actual radical formula. For four empty labels it enumerates all 972 omitted collinear cases. Of these 444 put an empty label on the node line and 528 fail the two ratio tests. [four.gp](evidence/four.gp) tests rational contacts via the dual conic and the remaining singleton. [No row survives](evidence/four.txt).
* §§18–19 check the models by `Wave3G.abOctic`, `Wave3G.beOctic`, `Wave4M.ac`, `Wave4M.aj`, `Wave4M.bd`. The quotient identities and local computations include `Wave3G.abQuotient`, `Wave3G.beQuotient`, `Wave3G.beLocal`, `Wave4M.companion`, `Wave4M.ajDescent`, `Wave4M.orders`. The isogenies, descent bounds and treatment of rational points are paper arguments.

### Eight roots

* §§20–21 use [grid.js](scripts/grid.js) for maximal minors, determinant products and signs. §22 normalizes line bundles on the line and all twelve elliptic models. [one.js](scripts/one.js) groups progressions by corner jets and tests all ordered pairs against the square dictionary. [two.js](scripts/two.js) uses the divisor enumeration over the quadratic field.
* Of 28 elliptic mask cases, 24 fail at 25. [The remaining four slices](evidence/one-8-10.txt) are compared to `StrategicE.SecondOrder.lifts` by [audit.js](scripts/audit.js). The unit actions and `StrategicE.sliceTransverse` account for the two omitted coordinates. `StrategicE.SecondOrder.obstructionI`, `StrategicE.SecondOrder.obstructionII`, `StrategicE.SecondOrder.obstructionIII` and `StrategicE.SecondOrder.obstructionIV` are combined in `CurvesSevenEightCert.fourObstructions`. §22 proves that the packed test gives augmented rank 65 with 64 corrections. [three.js](scripts/three.js) independently tests all 100 first lifts.
* §§23–25 use [wh.cpp](scripts/wh.cpp), [qt.cpp](scripts/qt.cpp), [ell.js](scripts/ell.js) with [keys](scripts/keys) and [line2.js](scripts/line2.js) for the residual components, products and incidence tests. The cycle inequalities and descent from Frobenius orbits are proved in the text.
* §25 uses [gg.cpp](scripts/gg.cpp). Moving a nonbranch rational point to infinity permits the leading-coefficient chart. The all-branched exception contributes two equivalent equations by scaling x by 2. Thus 286 models cover 285 classes. Row echelon two-planes and projective kernels exhaust the pencils. Each equal-corner join is tested against every square up to sign. The [first](evidence/gg0.txt), [second](evidence/gg1.txt), [third](evidence/gg2.txt) and [fourth](evidence/gg3.txt) shards record 38,867,145 joins before filtering. [joins.js](scripts/joins.js) independently squares the 48 surviving triples and verifies [their line equations](evidence/joins.txt). Completeness uses the generator and §25.

## Manuscript offsets

The revised 186,761-character source is kept in the paper directory. Positions count Unicode characters from zero, at the beginning of each section command.

* main.tex SHA-256 `90e5bd7d63da2021f6d7abd6a51945afabf1ad3c04090714f65ca56679344fa0`
* references.bib SHA-256 `26d60d4efcd364baa4b3ea62a4b897458b0fccf6c28520226d77d844b5a8677b`

| Section | Title | Start |
| --- | --- | ---: |
| 1 | Degrees in the signed roots | 2749 |
| 2 | The seven-root surfaces | 6810 |
| 3 | The hourglass and its two specializations | 8929 |
| 4 | Elliptic quotients of progression pencils | 16589 |
| 5 | All sections and a rank jump | 21001 |
| 6 | The hourglass in degrees below eight | 30521 |
| 7 | The plane image and the quartic exclusion | 36062 |
| 8 | Sextics with a mixed cell or three common endpoints | 43825 |
| 9 | Two endpoint pencils on AB, AE and BE | 53957 |
| 10 | Octics and the degree of the square map | 70010 |
| 11 | The marked line at three on AJ and BH | 76861 |
| 12 | A cubic coefficient modulo nine on AC | 86574 |
| 13 | The missing maxima on BH | 91600 |
| 14 | The contact equations on AC | 95618 |
| 15 | Sign involutions and integral restrictions | 100905 |
| 16 | The parallel aperture obstruction | 104098 |
| 17 | Fourfold covers and elliptic quartics | 106051 |
| 18 | Two sharp genus-one examples | 112999 |
| 19 | Classification over the rational quartic | 117472 |
| 20 | Eight and nine roots | 129205 |
| 21 | Geometric bounds and the splitting conics | 135132 |
| 22 | Reduction at five and the two lifting obstructions | 141813 |
| 23 | Special cycles and the intersection pairing | 155411 |
| 24 | Rational components at degree twelve | 160941 |
| 25 | Genus two at degree eight | 164656 |
| 26 | Squaring at the first remaining degrees | 172879 |
| 27 | Verification Boundary | 181160 |
| A | Formal specification and exact reproduction map | 182529 |
