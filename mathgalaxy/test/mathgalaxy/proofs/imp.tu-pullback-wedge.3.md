# 逐槽拉回楔积，再用链式法则和外微分平方为零
`imp.tu-pullback-wedge` · 推出 · strong 边 · 根 `../`

`def.differential-form` 微分形式（欧氏开集） + `thm.chain-rule-multi` 多元链式法则 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 → `prop.pullback-forms` 拉回（开集间）

$$\begin{aligned}
\mathrm d F^*(a\,\mathrm dy^I)&=\mathrm d(a\circ F)\wedge\mathrm dF^I\\
&=\sum_i((\partial_i a)\circ F)\,\mathrm dF^i\wedge\mathrm dF^I\\
&=F^*\mathrm d(a\,\mathrm dy^I).
\end{aligned}$$
第二步用了链式法则，末步用了外微分的坐标定义。对单项求和即得一般情形。若系数 $a$ 为 $C^1$ 且 $F$ 为 $C^2$，则 $a\circ F$ 和 $\mathrm dF^i$ 都为 $C^1$，上述乘积求导仍合法，$\mathrm d^2F^i=0$ 也仍成立。

> 续见 proofs/imp.tu-pullback-wedge.4.md
