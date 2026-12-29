# 用 Sylow 子群比较素因子指数（依赖已知的 Lagrange 定理）
`imp.derived-lagrange-from-sylow` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `prop.sylow-existence` Sylow 子群的存在性 + `prop.sylow-containment` Sylow 子群的包含性与共轭性 → `thm.lagrange` Lagrange 定理

为解释这个整数商，注意每个 $g$ 都在 $gH$ 中。若 $gh=g^\prime h^\prime$，其中 $h,h^\prime\in H$，则 $g^\prime=gh(h^\prime)^{-1}$，从而 $g^\prime H=gH$。故左陪集构成划分。左乘 $g$ 是 $H$ 到 $gH$ 的双射，逆为左乘 $g^{-1}$，故陪集数就是 $|G|/|H|=[G:H]$，即 $|G|=[G:H]|H|$。

> 设 $H$ 是有限群 $G$ 的子群。则不同的左陪集构成 $G$ 的划分，且子群指数满足
$$|G|=[G:H]\,|H|.$$
特别地，$|H|$ 整除 $|G|$。

Sylow 的存在性和包含性给出整除。陪集划分还给出商的计数意义，也能直接证明整除。若已用 Lagrange 定理证明 Sylow 定理，这里只作反向推论。
