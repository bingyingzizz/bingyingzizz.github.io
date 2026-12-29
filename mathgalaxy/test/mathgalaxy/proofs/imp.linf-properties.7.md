# 由本质上确界估计
`imp.linf-properties` · 推出 · strong 边 · 根 `../`

`prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.measurable-closure` 可测函数的封闭性 + `def.uniform-convergence` 一致收敛 + `def.simple-function` 简单函数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.linf-properties` L^∞ 的性质

**(e) 简单函数逼近。** 取处处有界的代表元。对每个正整数 $k$，用边长 $1/k$ 的半开方格把复平面分割，实值情形可直接用半开区间。值域有界，所以只遇到有限多个格子。每个格子的原像都可测，且这些原像两两不交。在每个非空原像上，用格子内的一个固定值代替原函数，得到简单函数 $s_k$。格子的直径至多为 $\sqrt2/k$，故 $\|f-s_k\|_\infty\le\sqrt2/k\to0$。
