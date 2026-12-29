# 由实根个数得到五次对称群
`imp.quintic-unsolvable` · 推出 · strong 边 · 根 `../`

`prop.eisenstein-criterion` Eisenstein 不可约判据 + `thm.ivt` 介值定理 + `thm.rolle` Rolle 中值定理 + `prop.prime-degree-galois-symmetric` 素数次多项式的两个非实根判据 + `prop.sn-solvable` 对称群的可解性 + `thm.radical-solvable` 根式可解与 Galois 群可解 + `def.radical-step` 根式步 + `def.radical-tower` 根式塔 + `def.radical-expression` 可用根式表示的代数元 + `def.solvable-by-radicals` 多项式的根式可解性 → `thm.quintic-unsolvable` 五次方程无通用根式公式

则运算和开方就能求出所有有理系数五次方程全部根的公式，把它用于本例。四则运算不离开当前域，每次开方至多增添一个根式步，故每个根都落在某座以 $\mathbb Q$ 为底的根式塔中。这正是根式可解，与上面的结论矛盾。

> $X^5-4X+2$ 在 $\mathbb Q$ 上的 Galois 群为 $S_5$，所以它的根不能都用根式表示，五次方程也就没有通用的根式公式。
