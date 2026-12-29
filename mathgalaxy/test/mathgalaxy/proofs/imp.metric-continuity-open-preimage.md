# 用开球相互转化两个连续性条件
`imp.metric-continuity-open-preimage` · 推出 · strong 边 · 根 `../`

`def.metric-continuity` 度量空间的连续 + `def.continuous-map` 连续映射 + `prop.metric-ball-basis` 度量开球基与分离性 → `prop.metric-continuity-equiv` 度量连续与拓扑连续

**逐点条件推出开集原像开。** 设 $f : (X,d) \to (Y,\rho)$ 在每点满足 $\varepsilon$-$\delta$ 条件，$V \subseteq Y$ 开，$x_0 \in f^{-1}(V)$。由 `prop.metric-ball-basis`，有 $\varepsilon > 0$ 使 $B_Y(f(x_0), \varepsilon) \subseteq V$。逐点条件给出 $\delta > 0$，使 $f(B_X(x_0, \delta)) \subseteq B_Y(f(x_0), \varepsilon)$，于是 $B_X(x_0, \delta) \subseteq f^{-1}(V)$。让 $x_0$ 取遍原像中的点，便知 $f^{-1}(V)$ 是开球之并，在 $X$ 中开。这正是 `def.continuous-map` 的条件。

> 续见 proofs/imp.metric-continuity-open-preimage.2.md
