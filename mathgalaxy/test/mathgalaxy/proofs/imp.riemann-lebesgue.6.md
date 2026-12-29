# 用开覆盖控制振幅和，用分割覆盖不连续点
`imp.riemann-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `def.null-set` 零集 + `lem.lebesgue-number` Lebesgue 数引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测

$$\sum_i \omega_i \Delta x_i \le \varepsilon (b - a) + 2M\varepsilon .$$

$\varepsilon$ 任意，由振幅判据（`thm.riemann-criterion`）$f$ 可积。

**($\implies$)** 设 $f$ 可积。固定 $k \ge 1$、$\eta > 0$。由振幅判据取分割 $P = \{ x_0 < \cdots < x_n \}$ 使 $\sum_i \omega_i \Delta x_i < \eta / k$，其中 $\omega_i$ 是 $f$ 在 $[x_{i-1}, x_i]$ 上的振幅。令 $S := \{ i : \omega_i \ge 1/k \}$，则

$$\sum_{i \in S} \Delta x_i \le k \sum_i \omega_i \Delta x_i < \eta .$$

> 续见 proofs/imp.riemann-lebesgue.7.md
