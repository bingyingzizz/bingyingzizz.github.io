# 用开覆盖控制振幅和，用分割覆盖不连续点
`imp.riemann-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `def.null-set` 零集 + `lem.lebesgue-number` Lebesgue 数引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测

记 $D$ 为 $f$ 的不连续点集，设 $|f| \le M$。$f$ 在 $x$ 处的**振幅** $\omega(f, x) := \lim_{\delta \to 0^{+}} \operatorname{osc}_{(x-\delta, x+\delta) \cap [a,b]} f$；这里集合上的振幅指上确界与下确界之差。邻域缩小时它非增且非负，故极限存在并等于所有这些振幅的下确界。若 $f$ 在 $x$ 连续，则可使邻域内各函数值与 $f(x)$ 相差小于 $\eta/3$，其振幅至多为 $2\eta/3$。反过来，若点振幅为零，就能选取振幅小于 $\eta$ 的邻域，其中每个函数值与 $f(x)$ 之差的绝对值都小于 $\eta$。因而 $f$ 在 $x$ 连续当且仅当 

> 续见 proofs/imp.riemann-lebesgue.2.md
