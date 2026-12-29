# 逐槽拉回楔积，再用链式法则和外微分平方为零
`imp.tu-pullback-wedge` · 推出 · strong 边 · 根 `../`

`def.differential-form` 微分形式（欧氏开集） + `thm.chain-rule-multi` 多元链式法则 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 → `prop.pullback-forms` 拉回（开集间）

记源、目标的坐标分别为 $x^j,y^i$。由链式法则，
$$F^*\mathrm dy^i=\mathrm d(y^i\circ F)=\mathrm dF^i=\sum_j\frac{\partial F^i}{\partial x^j}\,\mathrm dx^j.$$
记 $\mathrm dF^I=\mathrm dF^{i_1}\wedge\cdots\wedge\mathrm dF^{i_k}$，空外积为 $1$。于是 $F^*(a\,\mathrm dy^I)=(a\circ F)\,\mathrm dF^I$，各系数光滑。对每个因子用分次乘积律，所得各项都含 $\mathrm d^2F^i=0$，而空外积的微分也为零。因此


> 续见 proofs/imp.tu-pullback-wedge.3.md
