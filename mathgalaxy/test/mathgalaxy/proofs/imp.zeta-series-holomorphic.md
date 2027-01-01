# 同时控制函数项与导数项
`imp.zeta-series-holomorphic` · 推出 · strong 边 · 根 `../`

`def.riemann-zeta` Riemann ζ 函数 + `thm.p-series` p-级数 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.holomorphic-derivative-convergence` 全纯函数列的导数收敛 → `prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导

在该闭半平面上，$|n^{-s}|\le n^{-1-\delta}$。又由
$$\log n=\int_1^n\frac{dt}{t}\le\int_1^n t^{\delta/2-1}\,dt\le(2/\delta)n^{\delta/2}$$
得 $|(\log n)n^{-s}|\le (2/\delta)n^{-1-\delta/2}$。由 `thm.p-series`，两个上界各自构成的级数都收敛。由 Weierstrass 判别法，两级数均绝对且一致收敛。开半平面的每个紧子集都落在某个这样的闭半平面内。部分和是整函数，由 `thm.weierstrass-convergence` 得到全纯性，再由 `thm.holomorphic-derivative-convergence` 得导数公式。
