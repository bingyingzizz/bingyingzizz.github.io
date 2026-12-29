# 投影唯一最近点与线性方程组的解集
`imp.least-squares-general` · 推出 · strong 边 · 根 `../`

`prop.orthogonal-splitting` 有限维子空间的正交分解 + `thm.projection-formula` 最佳逼近与投影公式 + `def.orthogonal-projection` 正交投影 + `def.column-space` 列空间 + `def.inner-product` 内积 + `def.conjugate-transpose` 共轭转置 + `thm.linear-system-solutions` 线性方程组的解结构 + `def.rank` 秩 → `prop.least-squares-general` 最小二乘

由 `def.column-space`，所有拟合向量恰为列空间 $U$ 中的向量。它是有限维子空间（也允许 $U=0$）。由 `prop.orthogonal-splitting`，全空间分解为 $U$ 与其正交补的直和，故存在到 $U$ 的正交投影。由 `thm.projection-formula`，$b$ 在 $U$ 的唯一最近点为 $p=P_Ub$。至少有一个 $x_0$ 使 $Ax_0=p$，且 $x$ 是极小解当且仅当 $Ax=p$。

> 续见 proofs/imp.least-squares-general.2.md
