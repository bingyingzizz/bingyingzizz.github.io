# 沿道路积分闭 1-形式，再验证 Cauchy–Riemann 方程
`imp.harmonic-conjugate` · 推出 · strong 边 · 根 `../`

`def.harmonic` 调和函数 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `def.harmonic-conjugate` 共轭调和函数 → `thm.harmonic-conjugate` 调和函数的共轭

由微积分基本定理，$V_y=Q$。$Q_x$ 在 $D$ 的闭包上连续，因而有界，可在积分号下对 $x$ 求导。再用 $Q_x=P_y$ 与 Newton–Leibniz 公式，得

$$V_x(x,y)=P(x,y_0)+\int_{y_0}^{y}P_y(x,t)\,\mathrm{d}t=P(x,y_0)+P(x,y)-P(x,y_0)=P(x,y).$$

> 续见 proofs/imp.harmonic-conjugate.5.md
