# 先计算 Abel 平均，再估计与部分和之差
`imp.sine-harmonic-partial-bound` · 推出 · strong 边 · 根 `../`

`lem.abel-means-bounded-partial-sums` Abel 平均有界时的部分和有界性 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.inverse-trig-derivatives` 反三角函数的导数与端点 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.geometric-series` 几何级数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `def.complex` 复数 ℂ → `lem.sine-harmonic-partial-bound` 正弦调和级数部分和的全局一致界

本定理验证。由 `prop.inverse-trig-derivatives`，右端对 $r$ 的导数为 $\sin t/((1-r\cos t)^2+r^2\sin^2t)$，即被积函数。这里 $1-r\cos t>0$，且 $r=0$ 时反正切的值为零。因此 $c_n=2i\sin(nt)/n$ 的 Abel 平均模长至多为 $\pi$，又 $|c_n|\le2/n$。对 $N\ge2$，取 $r=1-1/N$，由 `lem.abel-means-bounded-partial-sums` 中的 $|s_N-A_r|\le 2M$（此处 $M=2$

> 续见 proofs/imp.sine-harmonic-partial-bound.4.md
