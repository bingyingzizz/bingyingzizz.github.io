# 预解元的不可数线性无关性
`imp.dixmier-countable-schur` · 推出 · strong 边 · 根 `../`

`thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `def.simple-module` 单模 + `def.module-hom` 模同态 + `thm.fundamental-algebra` 代数基本定理 + `thm.real-uncountable` ℝ 不可数 + `thm.steinitz` Steinitz 交换引理 + `prop.countable-union` 至多可数集的可数并 → `thm.dixmier-countable-schur` 可数维单模的 Schur 引理

于是得到一族以 $\mathbb C$ 为指标的线性无关向量。实数集不可数，而 $\mathbb R\subset\mathbb C$，所以指标集不可数。另一方面，把 $V$ 的一组至多可数的基排成一列，记 $V_n$ 为前 $n$ 个基向量张成的子空间（基有限时取到最后一个为止），则 $V=\bigcup_nV_n$。由 Steinitz 交换引理，每个 $V_n$ 至多含这族向量中的 $n$ 个。由至多可数集的可数并，这族向量至多可数，矛盾。故对每

> 续见 proofs/imp.dixmier-countable-schur.4.md
