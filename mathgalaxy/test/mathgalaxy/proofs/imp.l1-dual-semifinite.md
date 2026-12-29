# 可数支撑上的求和泛函与单点测试
`imp.l1-dual-semifinite` · 推出 · strong 边 · 根 `../`

`def.sigma-algebra` σ-代数 + `def.measure` 测度 + `def.semifinite-measure` 半有限测度 + `def.sigma-finite-measure` σ-有限测度 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.finite-integral-consequences` 积分有限的后果 + `thm.mct` 单调收敛定理 + `def.measurable-function` 可测函数 → `ex.l1-dual-semifinite` 半有限测度下 L∞ 不一定穷尽 L¹ 的对偶

所给集合族是 σ-代数：可数并若全是可数集仍可数；若有余可数成员，其并也余可数。计数测度的限制是测度；任何无穷集含单点，故半有限；但可数个有限集不能覆盖不可数的 $X$，因此并非 σ-有限。由 `prop.duality-isometry` 已知积分嵌入等距。对 $f\in L^1(\mu)$，由 `prop.finite-integral-consequences` 应用于 $|f|$，非零集可数，因为各 $\{|f|>1/n\}$ 有限，且 $\sum_{x\in X}|f(x)|=\|f\|_1$（枚举非零集，逐项用单调收敛定理）。因而
$$\Phi(f)=\sum_{x\in A}f(x)$$


> 续见 proofs/imp.l1-dual-semifinite.2.md
