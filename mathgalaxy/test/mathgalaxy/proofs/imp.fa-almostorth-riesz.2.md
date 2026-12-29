# 有限维用闭有界判据，无穷维构造彼此分离的单位向量
`imp.fa-almostorth-riesz` · 推出 · strong 边 · 根 `../`

`prop.finite-dimensional-heine-borel` 有限维赋范空间的紧集判据 + `lem.almost-orthogonal` 几乎正交引理 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `def.dependent-choice` 依赖选择原理 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `def.norm` 范数 + `prop.finite-dimensional-subspace-closed` 有限维子空间的闭性 → `thm.riesz-ball-compact` 单位球紧 ⟺ 有限维

任选单位向量 $e_1$。已取 $e_1,\ldots,e_{n-1}$ 时，它们张成的 $F$ 是闭真子空间。用 `lem.almost-orthogonal`，取 $\varepsilon=1/2$ 得单位向量 $e_n$ 满足 $d(e_n,F)\ge1/2$。因每个先前的 $e_j$ 都在 $F$ 内，故 $\|e_n-e_j\|\ge1/2$。对这样的有限初段使用依赖选择原理，便得到一列彼此至少相距 $1/2$ 的单位向量。任何子列都不可能是 Cauchy 列，而收敛列是 Cauchy 列，故

> 续见 proofs/imp.fa-almostorth-riesz.3.md
