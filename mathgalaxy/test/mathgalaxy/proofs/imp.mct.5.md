# 非负积分的定义 $\implies$ 单调收敛定理
`imp.mct` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.simple-integral-props` 简单函数积分的性质 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 + `def.integral-nonneg` 非负函数的积分 → `thm.mct` 单调收敛定理

> ⭐ 证明中还用到测度的下连续性，另外两个要点是：**简单函数积分的 (d)**（把 $A \mapsto \int _A \varphi$ 当作测度）和**积分的单调性**。单调性假设保证 ③ 里的 $E_{n}$ 递增，$\alpha < 1$ 保证它们的并是 $X$。

> 先用简单函数从下方逼近 $f$，再让 $E_{n}$ 递增。Fatou 引理则直接对尾下确界构成的递增列应用单调收敛定理。
