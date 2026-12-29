# 由本质上确界估计
`imp.linf-properties` · 推出 · strong 边 · 根 `../`

`prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.measurable-closure` 可测函数的封闭性 + `def.uniform-convergence` 一致收敛 + `def.simple-function` 简单函数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.linf-properties` L^∞ 的性质

**(c) 收敛。** 若 $\|f_n-f\|_\infty\to0$，令
$$N=\bigcup_{n\ge1}\{x:|f_n(x)-f(x)|>\|f_n-f\|_\infty\}.$$
这是可数个零集的并，仍为零集。在 $N^c$ 上，对所有指标同时有 $|f_n-f|\le\|f_n-f\|_\infty$，所以收敛一致。反过来，若在某个满测集上一致收敛，则给定 $\varepsilon>0$，充分靠后的各项在该集合上都满足 $|f_n-f|\le\varepsilon$。由本性上界的定义，范数差也至多为 $\varepsilon$。

> 续见 proofs/imp.linf-properties.5.md
