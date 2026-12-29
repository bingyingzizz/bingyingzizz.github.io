# 沿道路积分闭 1-形式，再验证 Cauchy–Riemann 方程
`imp.harmonic-conjugate` · 推出 · strong 边 · 根 `../`

`def.harmonic` 调和函数 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `def.harmonic-conjugate` 共轭调和函数 → `thm.harmonic-conjugate` 调和函数的共轭

**第三步：沿道路求和。** 设 $\gamma:[0,1]\to\Omega$ 是道路。上述矩形在 $\gamma$ 下的原像构成 $[0,1]$ 的开覆盖，由 Lebesgue 数引理有分点 $0=t_0<\cdots<t_n=1$，使每段 $\gamma([t_{k-1},t_k])$ 含于某个矩形 $D_k$。取 $D_k$ 上的局部原函数 $V_k$，令

> 续见 proofs/imp.harmonic-conjugate.7.md
