# 比较外向向量在前的两组基的过渡行列式
`imp.boundary-orientation` · 推出 · strong 边 · 根 `../`

`def.boundary-orientation` 边界的诱导定向 + `prop.manifold-boundary` 边界的流形结构 + `def.orientable-manifold` 可定向流形 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.boundary-orientation` 诱导定向的良定义性

设 $p\in\partial M$，取含 $p$ 的半空间图卡，使坐标域连通且其上有连续的正向标架。坐标标架与这一标架的过渡行列式连续、处处非零，所以符号恒定。必要时把 $x^1$ 换成 $-x^1$，可设坐标标架处处为正，半空间在这一变换下不变。若 $(-1)^{n-1}=-1$，再把 $\partial M$ 的坐标 $x^1$ 反号，就得到 $\partial M$ 在 $p$ 附近的保向图卡。这些图卡两两之间的转移行列式为正，因而组成 `def.orientable-manifold` 所要求的定向图册。$n=1$ 时，$\partial M$ 是零维流形，定向就是给各点指定符号。

> 续见 proofs/imp.boundary-orientation.4.md
