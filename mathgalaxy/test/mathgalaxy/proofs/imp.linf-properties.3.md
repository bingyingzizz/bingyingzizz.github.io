# 由本质上确界估计
`imp.linf-properties` · 推出 · strong 边 · 根 `../`

`prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.measurable-closure` 可测函数的封闭性 + `def.uniform-convergence` 一致收敛 + `def.simple-function` 简单函数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.linf-properties` L^∞ 的性质

**(b) 范数。** 改变零集上的值不改变本性上界。范数非负，且为零等价于函数几乎处处为零，也就是它的等价类为零。乘以非零标量时，绝对值的所有非负本性上界按该标量的模同比例缩放，乘以零时齐次性直接成立。去掉两个例外零集后，
$$|f+g|\le |f|+|g|\le\|f\|_\infty+\|g\|_\infty,$$
右端因而也是和的一个本性上界，这就给出三角不等式。

> 续见 proofs/imp.linf-properties.4.md
