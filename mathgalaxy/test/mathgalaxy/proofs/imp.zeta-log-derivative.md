# 先以收敛幂级数选定对数，再逐项求导
`imp.zeta-log-derivative` · 推出 · strong 边 · 根 `../`

`thm.euler-product` Euler 乘积 + `prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `def.von-mangoldt` von Mangoldt 函数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.geometric-series` 几何级数 + `thm.holomorphic-derivative-convergence` 全纯函数列的导数收敛 → `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数

**单个因子的对数。** 对 $|w|<1$ 令 $B(w)=\sum_{k\ge1}w^k/k$。在每个圆盘 $|w|\le r<1$ 上，各项的模不超过 $r^k$，几何级数收敛，故由 Weierstrass 判别法一致收敛，由 `thm.holomorphic-derivative-convergence` 可以逐项求导，得 $B'(w)=\sum_{k\ge0}w^k=1/(1-w)$。所以 $(1-w)e^{B(w)}$ 的导数为零。代入 $w=0$，知它恒为 $1$，即 $e^{B(w)}=(1-w)^{-1}$。

> 续见 proofs/imp.zeta-log-derivative.2.md
