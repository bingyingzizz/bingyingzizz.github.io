# 由本质上确界估计
`imp.linf-properties` · 推出 · strong 边 · 根 `../`

`prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.measurable-closure` 可测函数的封闭性 + `def.uniform-convergence` 一致收敛 + `def.simple-function` 简单函数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.linf-properties` L^∞ 的性质

**(d) 完备性。** 设 $(f_n)$ 是范数 Cauchy 列。对所有 $f_n$ 和所有差 $f_m-f_n$ 同时去掉超过各自本性上界的点，只去掉了一个零集。将每个代表元在该零集上置零。此时对每个 $x$ 都有
$$|f_m(x)-f_n(x)|\le\|f_m-f_n\|_\infty.$$
由标量域的完备性，每一点都有极限 $f(x)$。固定 $\varepsilon>0$，取 $j$ 使 $m,n\ge j$ 时右端至多为 $\varepsilon$。固定 $n\ge j$ 并令 $m\to\infty$，得到对所有点成立的 $|f-f_n|\le\varepsilon$。这既给出一致收敛，也由某个有界的 $f_n$ 给出极限的有界性。可测函数的逐点极限可测

> 续见 proofs/imp.linf-properties.6.md
