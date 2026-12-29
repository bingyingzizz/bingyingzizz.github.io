# 固定一项，用三角不等式分配误差
`imp.uniform-limit-continuous` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.continuous-map` 连续映射 + `thm.triangle` 三角不等式 → `thm.uniform-limit-continuous` 一致收敛保连续

**极限连续。** 设 $x_0 \in X$，给定 $\varepsilon > 0$。由一致收敛取 $n$ 使对**一切** $x$ 有 $|f_n(x) - f(x)| < \varepsilon / 3$。由 $f_n$ 在 $x_0$ 连续，取以 $f_n(x_0)$ 为中心、半径为 $\varepsilon/3$ 的开区间的原像作为 $x_0$ 的邻域 $U$， 使 $x\in U$ 时 $|f_n(x) - f_n(x_0)| < \varepsilon / 3$。于是对 $x\in U$，

$$|f(x) - f(x_0)| \le |f(x) - f_n(x)| + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)| < \varepsilon .$$

故 $f$ 在每点连续。

> 第 1 步要先选定 $n$，再让 $x$ 在 $x_0$ 附近变化。一致收敛给出与位置无关的指标，逐点收敛只能对每个固定点分别选取指标。
