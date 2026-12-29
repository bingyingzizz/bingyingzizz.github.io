# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

沿用隐函数定理的记号：$F : U \subseteq \mathbb{R}^{n} \times \mathbb{R}^{m} \to \mathbb{R}^{m}$ 是 $C^{1}$，$F(a,b) = 0$，$D_{y}F(a,b)$ 可逆。

**① 秩恒为 $m$。** $D_{y}F(a,b)$ 是 $DF(a,b)$ 的一个 $m \times m$ 子矩阵且可逆，故 $\operatorname{rank}DF(a,b) = m$（值域是 $\mathbb{R}^{m}$，秩不超过 $m$）。$\det D_{y}F$ 连续，在 $(a,b)$ 的某个邻域 $U'$ 内处处不为零，所以在 $U'$ 内 $\operatorname{rank}DF \equiv m$。

> 续见 proofs/imp.derived-implicit-from-rank.2.md
