# 由本质上确界估计
`imp.linf-properties` · 推出 · strong 边 · 根 `../`

`prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.measurable-closure` 可测函数的封闭性 + `def.uniform-convergence` 一致收敛 + `def.simple-function` 简单函数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.linf-properties` L^∞ 的性质

**(a) 乘积与取等。** 由 `prop.essential-bound`，对每个本性有界的函数 $h$，在某个零集外有 $|h|\le\|h\|_\infty$。把两个函数的例外零集合并，在其余各点将两个估计相乘，便得 $\|fg\|_\infty\le\|f\|_\infty\|g\|_\infty$。

> 续见 proofs/imp.linf-properties.2.md
