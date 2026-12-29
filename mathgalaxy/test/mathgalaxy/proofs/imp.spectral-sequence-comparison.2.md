# 逐页取上同调，再比较有限过滤的分次片
`imp.spectral-sequence-comparison` · 推出 · strong 边 · 根 `../`

`def.spectral-sequence-morphism` 谱序列的态射 + `def.spectral-sequence` 谱序列 + `prop.finite-filtration-comparison` 有限过滤比较 → `prop.spectral-sequence-comparison` 谱序列比较定理

**收敛靶。** 固定 $n$。收敛谱序列的态射满足 $\operatorname{Gr}^ph^n=f_\infty^{p,n-p}$，所以 $h^n$ 在每个分次片上都是同构。$H^n$ 与 $H^{\prime n}$ 的过滤有限，由 `prop.finite-filtration-comparison`，$h^n$ 是同构，且其逆保持过滤。
