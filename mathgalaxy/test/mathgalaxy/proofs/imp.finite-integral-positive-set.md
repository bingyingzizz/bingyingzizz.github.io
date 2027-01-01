# 按正水平集的可数并分解
`imp.finite-integral-positive-set` · 推出 · strong 边 · 根 `../`

`def.sigma-finite-measure` σ-有限测度 + `prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-simple` 简单函数的积分 → `prop.finite-integral-positive-set` 有限积分的正值集 σ-有限

设 $f\in L^+$ 且 $\int f<\infty$。对每个 $n\ge1$，取可测集 $A_n=\{f>1/n\}$，则 $\frac1n\chi_{A_n}\le f$，所以 $\mu(A_n)\le n\int f<\infty$。由于 $\{f>0\}=\bigcup_{n\ge1}A_n$，故该集合为可数个有限测度集之并，即 σ-有限集。
