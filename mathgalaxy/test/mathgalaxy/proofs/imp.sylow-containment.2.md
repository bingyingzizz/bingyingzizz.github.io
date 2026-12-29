# 在左陪集集合中寻找给定子群的不动点
`imp.sylow-containment` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.lagrange` Lagrange 定理 + `lem.left-coset-action` 左陪集上的作用与稳定子 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 → `prop.sylow-containment` Sylow 子群的包含性与共轭性

将作用限制到 $Q$。由不动点同余，不动陪集数与 $m$ 模 $p$ 同余，故至少有一个陪集 $gP$ 被 $Q$ 中每个元素保持，即对所有 $q\in Q$ 有 $qgP=gP$。因此 $Q$ 包含于该陪集在 $G$ 中的稳定子，即 $Q\le gPg^{-1}$。

> 续见 proofs/imp.sylow-containment.3.md
