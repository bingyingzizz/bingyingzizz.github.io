# 在左陪集集合中寻找给定子群的不动点
`imp.sylow-containment` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.lagrange` Lagrange 定理 + `lem.left-coset-action` 左陪集上的作用与稳定子 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 → `prop.sylow-containment` Sylow 子群的包含性与共轭性

由 Sylow 子群的存在性，任取一个这样的 $P$。写 $|G|=p^a m$，其中 $p\nmid m$。由 Lagrange 定理，左陪集集合 $G/P$ 有 $m$ 个元素。这里不要求 $P$ 正规。

由 `lem.left-coset-action`，$G$ 左乘作用于 $G/P$，且 $gP$ 的稳定子是 $gPg^{-1}$。

> 续见 proofs/imp.sylow-containment.2.md
