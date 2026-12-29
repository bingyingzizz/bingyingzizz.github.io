# 用开覆盖选取统一的尺度
`imp.uniform-lebesgue-number` · 推出 · strong 边 · 根 `../`

`lem.lebesgue-number` Lebesgue 数引理 + `def.metric-continuity` 度量空间的连续 + `def.uniform-continuity` 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续

给定 $\varepsilon>0$。由连续性，每个 $x\in X$ 都有开邻域 $U_x$，在其中 $\rho(f(y),f(x))<\varepsilon/2$。对覆盖 $\{U_x:x\in X\}$ 用`lem.lebesgue-number`，得 $\delta>0$。

若 $d(y,z)<\delta$，两点集 $\{y,z\}$ 的直径小于 $\delta$，故 $y,z$ 同属某个 $U_x$。于是
$$\rho(f(y),f(z))\le \rho(f(y),f(x))+\rho(f(x),f(z))<\varepsilon.$$
这个 $\delta$ 在选择 $y,z$ 之前已经确定。

由 Heine–Borel 定理，闭区间 $[a,b]$ 是紧度量空间；实值或复值函数取 $\rho(u,v)=|u-v|$，即得特别情形。

> 与主证明的差别在于统一尺度的来源：这里由 Lebesgue 数直接给出，主证明则由列紧性反证。
