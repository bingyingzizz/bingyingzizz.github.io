# 先按两坐标中的较大者排序
`imp.infinite-cardinal-square` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `prop.initial-ordinal` 基数的初始序数代表 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `lem.infinite-cardinal-square` 无限基数的平方

**合并各前段。** 序同构 $h$ 把 $P$ 双射到 $h(p)=\{h(q):q\in P\}$。若 $\kappa\subseteq h(p)$，则 $\kappa$ 能单射进 $P$，矛盾。由序数三歧性得 $h(p)\in\kappa$。因为 $p$ 是任意的，$h$ 就是 $\kappa\times\kappa$ 到 $\kappa$ 的单射。反方向有单射 $\alpha\mapsto(\alpha,\alpha)$。由 Schröder–Bernstein 定理，$\kappa\times\kappa$ 与 $\kappa$ 等势，与 $\kappa$ 是反例矛盾。∎
