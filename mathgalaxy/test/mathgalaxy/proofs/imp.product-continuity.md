# 以单坐标开集的原像为子基
`imp.product-continuity` · 推出 · strong 边 · 根 `../`

`def.product-topology` 积拓扑 + `def.net` 网 + `prop.continuity-subbasis` 连续性的基与子基判据 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `def.topological-convergence` 极限（滤子/网） → `prop.product-continuity` 积拓扑的坐标判据

**子基。** 令 $\mathcal S$ 由全体 $\pi_i^{-1}(U_i)$ 组成，其中 $U_i\subseteq X_i$ 开。它们的有限交恰是只限制有限多个坐标的乘积 $\prod_iU_i$，空交为全空间，同一坐标上的条件可以合并。由 `prop.topology-basis-criterion`，$\mathcal S$ 是唯一一个拓扑的子基，这就是积拓扑，也是包含 $\mathcal S$ 的最粗拓扑。各投影连续恰好要求 $\mathcal S$ 的成员都开，故积拓扑是使各投影连续的最粗拓扑。

**连续性。** 对映入积的映射 $f$，有 $f^{-1}(\pi_i^{-1}(U_i))=(\pi_i\circ f)^{-1}(U_i)$。由 `prop.continuity-subbasis`，$f$ 连续当且仅当这些原像都开，即每个 $\pi_i\circ f$ 都连续。

> 续见 proofs/imp.product-continuity.2.md
