# 用开球相互转化两个连续性条件
`imp.metric-continuity-open-preimage` · 推出 · strong 边 · 根 `../`

`def.metric-continuity` 度量空间的连续 + `def.continuous-map` 连续映射 + `prop.metric-ball-basis` 度量开球基与分离性 → `prop.metric-continuity-equiv` 度量连续与拓扑连续

**开集原像开推出逐点条件。** 给定 $x_0$ 与 $\varepsilon > 0$。开球 $B_Y(f(x_0), \varepsilon)$ 是开集，故 $f^{-1}(B_Y(f(x_0), \varepsilon))$ 开且含 $x_0$。再由 `prop.metric-ball-basis`，有 $\delta > 0$ 使 $B_X(x_0, \delta)$ 包含于这个原像。因此 $d(x,x_0)<\delta$ 时 $\rho(f(x),f(x_0))<\varepsilon$。
