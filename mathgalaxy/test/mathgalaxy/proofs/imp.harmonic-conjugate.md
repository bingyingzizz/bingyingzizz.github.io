# 沿道路积分闭 1-形式，再验证 Cauchy–Riemann 方程
`imp.harmonic-conjugate` · 推出 · strong 边 · 根 `../`

`def.harmonic` 调和函数 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `def.harmonic-conjugate` 共轭调和函数 → `thm.harmonic-conjugate` 调和函数的共轭

**第一步：造 1-形式。** 所求的 $v$ 应满足 $v_x=-u_y$、$v_y=u_x$。令 $P=-u_y$、$Q=u_x$，以及

$$\omega := P\,\mathrm{d}x + Q\,\mathrm{d}y = -u_y\,\mathrm{d}x + u_x\,\mathrm{d}y.$$

> 续见 proofs/imp.harmonic-conjugate.2.md
