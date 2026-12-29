# 取快速 Cauchy 子列，坏集的尾并测度趋于零
`imp.cauchy-in-measure` · 推出 · strong 边 · 根 `../`

`def.cauchy-in-measure` 依测度 Cauchy + `def.convergence-in-measure` 依测度收敛 + `def.ae-convergence` 几乎处处收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.measure-basic` 测度的基本性质 + `thm.cauchy-criterion` Cauchy 收敛准则 → `thm.cauchy-in-measure` 依测度 Cauchy ⟹ 收敛

**⑥ 整列。** 对 $\varepsilon>0$，
$$\{|f_n-f|\ge\varepsilon\}\subseteq\{|f_n-g_j|\ge\varepsilon/2\}\cup\{|g_j-f|\ge\varepsilon/2\}.$$
任给 $\eta>0$，取 $j$ 使第二项测度 $<\eta$ 且 $n_j$ 大到使 Cauchy 性给出 $n\ge n_j$ 时第一项测度 $<\eta$（$g_j=f_{n_j}$）。于是 $f_n\to f$ 依测度，子列 $g_j$ 几乎处处收敛。$\blacksquare$

> ② 的关键是 $\sum 2^{-k} < \infty$，它保证坏集尾并的测度趋于零，所以除去一个零集后，每个点至多落入有限多个坏集。
