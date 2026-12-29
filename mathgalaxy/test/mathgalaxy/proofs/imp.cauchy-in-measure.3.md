# 取快速 Cauchy 子列，坏集的尾并测度趋于零
`imp.cauchy-in-measure` · 推出 · strong 边 · 根 `../`

`def.cauchy-in-measure` 依测度 Cauchy + `def.convergence-in-measure` 依测度收敛 + `def.ae-convergence` 几乎处处收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.measure-basic` 测度的基本性质 + `thm.cauchy-criterion` Cauchy 收敛准则 → `thm.cauchy-in-measure` 依测度 Cauchy ⟹ 收敛

**⑤ $g_j\to f$ 依测度。** 若 $x\notin F_k$、$j\ge k$，令 $i\to\infty$ 得 $|g_j(x)-f(x)|\le2^{1-j}\le2^{1-k}$。给定 $\varepsilon>0$，取 $k$ 使 $2^{1-k}<\varepsilon$，则 $j\ge k$ 时 $\{|g_j-f|\ge\varepsilon\}\subseteq F_k$，测度 $\le2^{1-k}$。再令 $k\to\infty$ 得 $\mu(\{|g_j-f|\ge\varepsilon\})\to0$。

> 续见 proofs/imp.cauchy-in-measure.4.md
