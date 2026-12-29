# 用开覆盖控制振幅和，用分割覆盖不连续点
`imp.riemann-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `def.null-set` 零集 + `lem.lebesgue-number` Lebesgue 数引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测

$\omega(f,x)=0$。对 $\varepsilon > 0$ 令 $D_\varepsilon := \{ x \in [a,b] : \omega(f, x) \ge \varepsilon \} \subseteq D$。若 $\omega(f, x) < \varepsilon$，则某邻域上振幅 $< \varepsilon$，邻域内每点的 $\omega$ 也 $< \varepsilon$；所以 $D_\varepsilon$ 是相对闭集。

> 续见 proofs/imp.riemann-lebesgue.3.md
