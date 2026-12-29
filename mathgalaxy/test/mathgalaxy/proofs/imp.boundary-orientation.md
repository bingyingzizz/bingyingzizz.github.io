# 比较外向向量在前的两组基的过渡行列式
`imp.boundary-orientation` · 推出 · strong 边 · 根 `../`

`def.boundary-orientation` 边界的诱导定向 + `prop.manifold-boundary` 边界的流形结构 + `def.orientable-manifold` 可定向流形 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.boundary-orientation` 诱导定向的良定义性

**与外向向量无关。** 设 $\nu,\nu'\in T_pM$ 都是外向向量。由 `prop.manifold-boundary`，$T_p\partial M$ 是末坐标分量为零的超平面，所以 $\nu'=c\nu+w$，其中 $w\in T_p\partial M$，$c=\nu'^n/\nu^n>0$。$n=1$ 时 $w=0$，$\nu$ 与 $\nu'$ 只差正倍数，符号相同。

设 $n\ge2$，$(v_j)$ 与 $(v'_j)$ 是 $T_p\partial M$ 的两组基，过渡矩阵为 $A$。从 $(\nu,v_1,\ldots,v_{n-1})$ 到 $(\nu',v'_1,\ldots,v'_{n-1})$ 的过渡矩阵是分块三角矩阵，对角块为 $c$ 与 $A$。由 `prop.det-block-triangular`，它的行列式为 $c\det A$，与 $\det A$ 同号。所以规则在 $T_p\partial M$ 上确定一个定向，与外向向量的选取无关。

> 续见 proofs/imp.boundary-orientation.2.md
