# 用开覆盖控制振幅和，用分割覆盖不连续点
`imp.riemann-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `def.null-set` 零集 + `lem.lebesgue-number` Lebesgue 数引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测

若 $x \in D_{1/k}$ 不是分点，则 $x \in (x_{i-1}, x_i)$ 某个 $i$，而 $\omega(f, x) \le \omega_i$，所以 $\omega_i \ge 1/k$，$i \in S$。于是 $D_{1/k} \subseteq \bigcup_{i \in S} [x_{i-1}, x_i] \cup \{ x_0, \ldots, x_n \}$，可被总长 $< \eta + \eta$ 的区间覆盖（有限个分点各用长 $\eta/(n+1)$ 的区间覆盖）。$\eta$ 任意，$D_{1/k}$ 是零测集。最后 $D = \bigcup_{k \ge 1} D_{1/k}$ 是可数个零测集之并，零测。$\blacksquare$

> 不连续点集本身未必是闭集。按振幅的正下界分层，便得到一列闭集 $D_{1/k}$。
