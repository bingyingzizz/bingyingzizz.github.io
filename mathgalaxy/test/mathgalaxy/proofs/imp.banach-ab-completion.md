# 半范数阿贝尔群的分离完备化
`imp.banach-ab-completion` · 推出 · strong 边 · 根 `../`

`def.semi-normed-ab-group` 半范数阿贝尔群 + `def.banach-ab-group` Banach 阿贝尔群 + `def.complete` 完备 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.countable-choice` 可数选择公理 + `def.bounded-seminormed-ab-hom` 半范数阿贝尔群的有界同态 + `def.quotient-group` 商群 + `prop.limit-order-preservation` 极限的保序性 → `prop.banach-ab-completion` 半范数阿贝尔群的分离完备化

三角不等式与对称性给出 $\|x-y\|\le\|x\|+\|y\|$ 和 $|\|x\|-\|y\||\le\|x-y\|$，故 $M_0$ 为子群，且 $\|x+M_0\|=\|x\|$ 良定义并分离。
令 $\widehat M$ 为 $M$ 中 Cauchy 列按 $\|x_n-y_n\|\to0$ 所得的等价类。逐项加法与取负保持等价关系，实数列 $(\|x_n\|)$ 由反三角不等式为 Cauchy 列。故 $\|[x_n]\|=\lim_n\|x_n\|$ 良定义，满足三角不等式与对称性。范数为零恰表示与零列等价。常值列映射 $j$ 保半范数，核为 

> 续见 proofs/imp.banach-ab-completion.2.md
