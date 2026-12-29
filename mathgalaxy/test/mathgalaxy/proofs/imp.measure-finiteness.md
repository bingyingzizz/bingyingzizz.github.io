# 将无穷测度集与覆盖逐项相交
`imp.measure-finiteness` · 推出 · strong 边 · 根 `../`

`def.finite-measure` 有限测度 + `def.sigma-finite-measure` σ-有限测度 + `def.semifinite-measure` 半有限测度 + `prop.measure-basic` 测度的基本性质 + `prop.countable-union` 至多可数集的可数并 + `thm.real-uncountable` ℝ 不可数 → `prop.measure-finiteness` 有限、σ-有限与半有限的关系

**两个蕴含。** 若 $\mu(X)<\infty$，在覆盖中每一项都取 $X$，便知 $\mu$ 是 $\sigma$-有限的。若 $X=\bigcup_n X_n$ 且 $\mu(X_n)<\infty$，则当 $\mu(E)=\infty$ 时，$E\cap X_n$ 各有有限测度，且不能全是零集，否则可数次可加不等式给出 $\mu(E)=0$。任取一个测度为正的 $E\cap X_n$，即得半有限性所需的子集。

> 续见 proofs/imp.measure-finiteness.2.md
