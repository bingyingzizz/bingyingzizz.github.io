# 先在内部逐项积分，再取左极限
`imp.abel-alternating-harmonic` · 推出 · strong 边 · 根 `../`

`thm.leibniz-alternating-series` 交错级数的 Leibniz 判别法 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `thm.geometric-series` 几何级数 + `thm.power-series-analytic` 幂级数的逐项运算 + `prop.log-properties` 实对数的乘积公式与导数 + `def.log-function` 对数函数与 e + `prop.exp-properties` 指数函数的加法公式与复导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.abel-endpoint` Abel 第二定理 → `cor.abel-alternating-harmonic` 交错调和级数的和

由 Archimedes 性质，$1/n$ 单调趋于零，故交错调和级数由 `thm.leibniz-alternating-series` 收敛。在 $0\le x<1$ 时，把几何级数 $\sum_{k\ge0}(-t)^k=1/(1+t)$ 从零到 $x$ 逐项积分。几何级数恰在 $|t|<1$ 收敛，所以由 `thm.power-series-analytic` 积分级数的收敛半径仍为一，且
$$\sum_{n\ge1}(-1)^{n-1}x^n/n=\int_0^x\frac{dt}{1+t}=\log(1+x).$$
末式中，$\log(1+t)$ 的差商就是对数在 $1+t$ 

> 续见 proofs/imp.abel-alternating-harmonic.2.md
