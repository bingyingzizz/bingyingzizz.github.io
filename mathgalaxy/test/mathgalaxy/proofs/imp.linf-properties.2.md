# 由本质上确界估计
`imp.linf-properties` · 推出 · strong 边 · 根 `../`

`prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.measurable-closure` 可测函数的封闭性 + `def.uniform-convergence` 一致收敛 + `def.simple-function` 简单函数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.linf-properties` L^∞ 的性质

若 $f\in L^1$、$g\in L^\infty$，对 $|fg|\le |f|\|g\|_\infty$ 积分，得 $\|fg\|_1\le\|f\|_1\|g\|_\infty<\infty$。故可将两边相减，得到
$$\|f\|_1\|g\|_\infty-\|fg\|_1=\int |f|(\|g\|_\infty-|g|)\,\mathrm d\mu.$$
把 $g$ 在例外零集上改为零后，被积函数处处非负。由非负函数积分为零的判据，等号成立当且仅当这个乘积几乎处处为零。在 $\{f=0\}$ 上它自动为零，在 $\{f\ne0\}$ 上则恰好要求 $|g|=\|g\|_\infty$ 几乎处处成立。

> 续见 proofs/imp.linf-properties.3.md
