# 限制到增广的核，用 $S^0$ 的对换排除自然分裂
`imp.reduced-homology-properties` · 推出 · strong 边 · 根 `../`

`def.reduced-homology` 约化同调 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.point-homology` 一点的奇异同调 → `prop.reduced-homology-properties` 约化同调的函子性

**同伦与常值映射。** 由 `thm.homotopy-invariance`，同伦的映射在普通同调上诱导相同的同态，限制到零次的核上也相同。同伦等价 $f$ 及其同伦逆 $h$ 满足 $h_*f_*=1$、$f_*h_*=1$，故 $f_*$ 是同构。可缩空间与一点同伦等价，由 `prop.point-homology`，它的约化同调全为零。常值映射经由一点空间分解，中间的约化同调为零，故诱导零同态。

> 续见 proofs/imp.reduced-homology-properties.3.md
