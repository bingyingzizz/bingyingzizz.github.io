# 排除共轭根相撞的参数
`imp.primitive-element-one-separable` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `def.separable-element` 可分代数元 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.primitive-element-one-separable` 本原元的线性选取

$\beta$ 在 $L$ 上代数，记其首一极小多项式为 $d\in L[X]$。由 `prop.algebraic-minimal-polynomial` 的求值核判据，$d$ 在 $L[X]$ 中同时整除 $q$ 与 $r$，所以 $d$ 的每个根都是二者的公共根。由 `def.separable-element`，$q$ 是可分多项式。$q$ 在 $M$ 中分裂，其根在 $F$ 上生成 $q$ 的一个分裂域，故 $q=\prod_j(X-\beta_j)$ 在 $M[X]$ 中各因子互异。由 `thm.poly-ufd`，$q$ 在 $M[X]$ 中的首一因子 $d$ 是某些 $X-\beta_j$ 的乘积，每个

> 续见 proofs/imp.primitive-element-one-separable.6.md
