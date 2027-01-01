# 先以收敛幂级数选定对数，再逐项求导
`imp.zeta-log-derivative` · 推出 · strong 边 · 根 `../`

`thm.euler-product` Euler 乘积 + `prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `def.von-mangoldt` von Mangoldt 函数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.geometric-series` 几何级数 + `thm.holomorphic-derivative-convergence` 全纯函数列的导数收敛 → `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数

**级数 $H$ 的收敛。** 把 $H$ 的项按整数 $n=p^k$ 排列。由素因数分解的唯一性，每个 $n$ 至多出现一次。固定 $\delta>0$。在 $\operatorname{Re}s\ge1+\delta$ 上，这一项的模不超过 $n^{-1-\delta}$，其导数的模不超过 $(\log n)n^{-1-\delta}$。由 `prop.zeta-series-holomorphic`，在 $s=1+\delta$ 处 $\zeta$ 的级数与导数级数都绝对收敛，故两个控制级数收敛。再用 Weierstrass 判别法，$H$ 绝对且一致收

> 续见 proofs/imp.zeta-log-derivative.3.md
