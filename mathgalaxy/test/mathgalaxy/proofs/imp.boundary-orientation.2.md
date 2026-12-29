# 比较外向向量在前的两组基的过渡行列式
`imp.boundary-orientation` · 推出 · strong 边 · 根 `../`

`def.boundary-orientation` 边界的诱导定向 + `prop.manifold-boundary` 边界的流形结构 + `def.orientable-manifold` 可定向流形 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.boundary-orientation` 诱导定向的良定义性

**第 3 条与连续性。** 在 $n\ge2$ 的半空间图卡中，$\partial_n$ 是外向向量。把 $\partial_n$ 从 $(\partial_1,\ldots,\partial_n)$ 的末位移到首位，需要 $n-1$ 次相邻对换。所以当 $(\partial_1,\ldots,\partial_n)$ 为正时，$(\partial_n,\partial_1,\ldots,\partial_{n-1})$ 的符号为 $(-1)^{n-1}$，这就是 $(\partial_1,\ldots,\partial_{n-1})$ 相对于诱导定向的符号。

> 续见 proofs/imp.boundary-orientation.3.md
