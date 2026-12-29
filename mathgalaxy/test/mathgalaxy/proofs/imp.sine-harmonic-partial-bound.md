# 先计算 Abel 平均，再估计与部分和之差
`imp.sine-harmonic-partial-bound` · 推出 · strong 边 · 根 `../`

`lem.abel-means-bounded-partial-sums` Abel 平均有界时的部分和有界性 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.inverse-trig-derivatives` 反三角函数的导数与端点 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.geometric-series` 几何级数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `def.complex` 复数 ℂ → `lem.sine-harmonic-partial-bound` 正弦调和级数部分和的全局一致界

由 `prop.complex-exp-polar`，配对正负频率得
$$q_N(t)=\sum_{1\le |n|\le N}\frac{e^{int}}{n}=2i\sum_{n=1}^N\frac{\sin(nt)}n.$$
对 $0<r<1$，几何级数 $\sum_{n\ge1}s^{n-1}e^{int}$ 在 $0\le s\le r$ 上由 $\sum_{n\ge1}r^{n-1}$ 一致控制。该实控制级数由 `thm.geometric-series` 收敛，故可用 `prop.weierstrass-m-test`。令 $q=se^{it}$，由指数加法公式及 

> 续见 proofs/imp.sine-harmonic-partial-bound.2.md
