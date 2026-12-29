# 真子群对左陪集的作用至少有两个不动点
`imp.p-group-subgroups` · 推出 · strong 边 · 根 `../`

`lem.left-coset-action` 左陪集上的作用与稳定子 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 + `prop.normalizer-maximal` 正规化子的最大性 + `thm.lagrange` Lagrange 定理 → `lem.p-group-subgroups` p-群的真子群严格小于其正规化子

由 `lem.left-coset-action`，$G$ 左乘作用于左陪集集合 $G/H$，且 $gH$ 的稳定子是 $gHg^{-1}$。现在把作用限制到 $H$。由 Lagrange 定理，$H$ 是 $p$-群且 $[G:H]$ 是大于一的 $p$ 的幂。由不动点同余，不动陪集数被 $p$ 整除。陪集 $H$ 本身不动，故至少还有一个不动陪集 $gH\ne H$。

> 续见 proofs/imp.p-group-subgroups.2.md
