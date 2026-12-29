# 从素数幂坐标恢复相容族，再用二进分量检验拓扑
`imp.profinite-integers-product` · 推出 · strong 边 · 根 `../`

`def.profinite-integers` 投射有限整数 ℤ̂ + `thm.crt` 中国剩余定理（整数） + `thm.fundamental-arithmetic` 算术基本定理 + `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限 + `def.product-topology` 积拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `def.extremally-disconnected` 极不连通空间 + `thm.cantor` Cantor 定理 → `prop.profinite-integers-product` 投射有限整数的稠密子环与素数分解

**不是极端不连通空间。** 取二进分量从第零位算起首次出现 $1$ 的位置为偶数的开集 $U$。二进分量为零的每一点都在其闭包内，因为任一基本邻域只限制有限位，可在更高偶数位首次取 $1$。同一邻域也能在更高奇数位首次取 $1$，得到一个与 $U$ 不交的开集中的点，这一点不在 $\overline U$ 中。所以 $\overline U$ 不是二进分量为零的点的邻域，$\overline U$ 不开。
