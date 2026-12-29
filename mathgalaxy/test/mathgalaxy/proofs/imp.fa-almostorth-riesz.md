# 有限维用闭有界判据，无穷维构造彼此分离的单位向量
`imp.fa-almostorth-riesz` · 推出 · strong 边 · 根 `../`

`prop.finite-dimensional-heine-borel` 有限维赋范空间的紧集判据 + `lem.almost-orthogonal` 几乎正交引理 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `def.dependent-choice` 依赖选择原理 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `def.norm` 范数 + `prop.finite-dimensional-subspace-closed` 有限维子空间的闭性 → `thm.riesz-ball-compact` 单位球紧 ⟺ 有限维

**有限维。** 由反三角不等式，范数连续，故闭单位球确实闭。它有界，由 `prop.finite-dimensional-heine-borel` 得紧性。

**无穷维。** 由 `prop.finite-dimensional-subspace-closed`，每个有限维子空间都闭。

> 续见 proofs/imp.fa-almostorth-riesz.2.md
