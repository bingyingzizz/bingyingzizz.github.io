# 将无穷测度集与覆盖逐项相交
`imp.measure-finiteness` · 推出 · strong 边 · 根 `../`

`def.finite-measure` 有限测度 + `def.sigma-finite-measure` σ-有限测度 + `def.semifinite-measure` 半有限测度 + `prop.measure-basic` 测度的基本性质 + `prop.countable-union` 至多可数集的可数并 + `thm.real-uncountable` ℝ 不可数 → `prop.measure-finiteness` 有限、σ-有限与半有限的关系

在 $\mathbb N$ 上，全集由可数个单点集覆盖，但测度无穷，故计数测度 $\sigma$-有限而不有限。在 $\mathbb R$ 上，每个无限集都含单点，故计数测度半有限。有限测度集恰为有限集，由 `prop.countable-union`，可数个有限集的并至多可数，而 $\mathbb R$ 不可数，故它不是 $\sigma$-有限的。
