# 半范数阿贝尔群的分离完备化
`imp.banach-ab-completion` · 推出 · strong 边 · 根 `../`

`def.semi-normed-ab-group` 半范数阿贝尔群 + `def.banach-ab-group` Banach 阿贝尔群 + `def.complete` 完备 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.countable-choice` 可数选择公理 + `def.bounded-seminormed-ab-hom` 半范数阿贝尔群的有界同态 + `def.quotient-group` 商群 + `prop.limit-order-preservation` 极限的保序性 → `prop.banach-ab-completion` 半范数阿贝尔群的分离完备化

$M_0$。由 Cauchy 性，$\|j(x_m)-[x_n]\|=\lim_n\|x_m-x_n\|\to0$，故像稠密。
若 $(z_m)$ 是 $\widehat M$ 中 Cauchy 列，由 `def.countable-choice` 逐项取 $\|j(y_m)-z_m\|<1/m$。由三角不等式 $(y_m)$ 是 $M$ 中的 Cauchy 列，且 $z_m$ 与 $j(y_m)$ 都趋于 $[y_m]$，故完备。给定 `def.bounded-seminormed-ab-hom`，若 $\|u(x)\|\le C\|x\|$，则 $(u(x_n))$ 是靶群中的 Cauchy 列，极限只依赖等价类。以此极限定义延拓，逐项取极限可知它是同态

> 续见 proofs/imp.banach-ab-completion.3.md
