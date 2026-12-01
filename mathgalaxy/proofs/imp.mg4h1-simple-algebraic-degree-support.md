# 单生成代数扩张的次数公式
`imp.mg4h1-simple-algebraic-degree-support` · 推出 · strong 边 · 根 `../`

`def.algebraic-element` 代数元与极小多项式 + `def.irreducible-poly` 不可约多项式 + `thm.division-algorithm` 带余除法 + `prop.prime-ideal` 素理想与极大理想 → `thm.simple-algebraic-degree` 单生成代数扩张的次数公式

求值同态 $F[X]\to F[\alpha]$ 的核为 $(m)$。由极小性 $m$ 不可约，故 $F[X]/(m)$ 是域，因而像 $F[\alpha]$ 已为域，等于 $F(\alpha)$。Euclid 除法给每个商类唯一的次数小于 $d=\deg m$ 的代表，所以 $1,\bar X,\ldots,\bar X^{d-1}$ 构成基。 此处极小多项式不可约是因为若 $m=gh$ 且两因子次数均小于 $\deg m$，则 $0=g(\alpha)h(\alpha)$ 迫使其中一项为零，违背极小性。现证 $(m)$ 极大。若理想 $J$ 严格包含 $(m)$，取 $J$ 中非零最低次数多项式 $g$。带余除法说明 $J=(g)$，故 $g$ 整除 $m$；因 $m$ 不可约且 $J$ 严格包含 $(m)$，$g$ 必为非零常数，于是 $J=F[X]$。由极大理想的商域判据，商确

> 续见 proofs/imp.mg4h1-simple-algebraic-degree-support.2.md
