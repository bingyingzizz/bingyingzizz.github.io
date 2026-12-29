# 在左陪集集合中寻找给定子群的不动点
`imp.sylow-containment` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.lagrange` Lagrange 定理 + `lem.left-coset-action` 左陪集上的作用与稳定子 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 → `prop.sylow-containment` Sylow 子群的包含性与共轭性

若 $Q$ 也是 Sylow 子群，两边等阶，只能相等。若 $Q$ 按包含关系极大，右侧也是 $p$-子群，也只能相等。反之，由 Lagrange 定理，任何 $p$-子群都不超过 $p^a$ 阶，所以每个 Sylow 子群都极大。

> 设 $P$ 是有限群 $G$ 的一个 Sylow $p$-子群。任意 $p$-子群 $Q\le G$ 都包含在 $P$ 的某个共轭子群中。因此 Sylow $p$-子群彼此共轭，且恰好是按包含关系极大的 $p$-子群。
