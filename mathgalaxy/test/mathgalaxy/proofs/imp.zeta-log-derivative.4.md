# 先以收敛幂级数选定对数，再逐项求导
`imp.zeta-log-derivative` · 推出 · strong 边 · 根 `../`

`thm.euler-product` Euler 乘积 + `prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `def.von-mangoldt` von Mangoldt 函数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.geometric-series` 几何级数 + `thm.holomorphic-derivative-convergence` 全纯函数列的导数收敛 → `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数

**取指数。** 对 $p\le P$ 相加得
$$\exp\Bigl(\sum_{p\le P}B(p^{-s})\Bigr)=\prod_{p\le P}\frac1{1-p^{-s}}.$$
左端指数与 $H(s)$ 之差只含 $n>P$ 的项，其模至多为 $\sum_{n>P}n^{-1-\delta}$，随 $P\to\infty$ 趋于零。由 Euler 乘积得 $e^{H(s)}=\zeta(s)$，故 $\zeta$ 在此半平面上无零点。

> 续见 proofs/imp.zeta-log-derivative.5.md
