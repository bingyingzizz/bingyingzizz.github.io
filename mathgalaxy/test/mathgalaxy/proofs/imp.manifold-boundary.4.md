# 考察转移映射的末坐标在边界处的极值
`imp.manifold-boundary` · 推出 · strong 边 · 根 `../`

`def.boundary-manifold` 带边流形 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.manifold-boundary` 边界的流形结构

**第 3 条。** 由 `prop.tangent-space-boundary-coordinates`，环境流形在边界点的导子切空间仍有全体 $n$ 个坐标基；由 `prop.tangent-space-coordinates`，边界流形的切向量在其无边图卡中对应前 $n-1$ 个坐标分量。边界含入在坐标中为末坐标置零，其微分把边界切空间单射到环境切空间。在图卡中，$\partial M$ 由 $x^n=0$ 给出，所以 $T_p\partial M$ 由 $\partial_1,\ldots,\partial_{n-1}$ 张成，即末坐标分量为零的切向量全体。

> 续见 proofs/imp.manifold-boundary.5.md
