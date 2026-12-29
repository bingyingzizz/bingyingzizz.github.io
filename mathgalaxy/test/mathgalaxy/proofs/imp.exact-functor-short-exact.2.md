# 把次箭头分解为满态射与单态射
`imp.exact-functor-short-exact` · 推出 · strong 边 · 根 `../`

`prop.left-exact-criterion` 左正合性的判据 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `prop.equalizer-mono` 等化子是单态射，余等化子是满态射 + `def.exact-functor` 正合函子 → `prop.exact-functor-short-exact` 正合函子的短正合列判据

反之，设每个短正合列都给出左正合列。由同一判据，只需取任意左正合列 $0\to A\xrightarrow{i}B\xrightarrow{g}C$，证明 $F(i)$ 是 $F(g)$ 的核。由 `prop.abelian-category-criteria`，可写 $g=me$，其中 $e:B\to I$ 是满态射，$m:I\to C$ 是单态射。因 $m$ 左可消，$et=0$ 当且仅当 $gt=0$，所以 $i$ 也是 $e$ 的核。阿贝尔范畴中满态射是其核的余核，故 $0\to A\xrightarrow{i}B\xrightarrow{e}I\to0$ 是短正合列。由假设，$F(i)$ 是 $F(e)$ 的核。

> 续见 proofs/imp.exact-functor-short-exact.3.md
