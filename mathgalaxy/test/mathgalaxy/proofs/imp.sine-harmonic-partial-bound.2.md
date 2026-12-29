# 先计算 Abel 平均，再估计与部分和之差
`imp.sine-harmonic-partial-bound` · 推出 · strong 边 · 根 `../`

`lem.abel-means-bounded-partial-sums` Abel 平均有界时的部分和有界性 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.inverse-trig-derivatives` 反三角函数的导数与端点 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.geometric-series` 几何级数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `def.complex` 复数 ℂ → `lem.sine-harmonic-partial-bound` 正弦调和级数部分和的全局一致界

$(1-q)\sum_{j=0}^{m-1}q^j=1-q^m$，因 $|q^m|\le r^m\to0$，原级数的和为 $e^{it}/(1-se^{it})$。先取虚部，其误差不超过复误差的模，故实值级数也一致收敛。对连续的实值部分和应用 `thm.uniform-limit-integral`，得到
$$\sum_{n\ge1}\frac{r^n\sin(nt)}n=\int_0^r\frac{\sin t}{1-2s\cos t+s^2}\,ds=\arctan\frac{r\sin t}{1-r\cos t}.$$
末式可用微积分基

> 续见 proofs/imp.sine-harmonic-partial-bound.3.md
