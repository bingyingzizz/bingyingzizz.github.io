# 用二项权重的二阶矩控制一致误差
`imp.bernstein-approximation` · 推出 · strong 边 · 根 `../`

`thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.binomial` 二项式定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bernstein-approximation` Bernstein 多项式逼近

由 `cor.heine-borel`，闭区间紧。由 `prop.continuous-bounded-on-compact` 和 `thm.uniform-continuity-compact`，$f$ 有界且一致连续。给定 $\varepsilon>0$，取 $\delta>0$ 使 $|s-t|<\delta$ 时 $|f(s)-f(t)|<\varepsilon/2$。
固定 $x\in[0,1]$，令 $w_k=\binom nk x^k(1-x)^{n-k}$。端点处按多项式求值，零次幂取一。这些权重非负，由 `thm.binomial` $\sum_{k=0}^nw_k=1$。对 $k\ge1$ 用 $k\binom nk=n\binom{n-1}{k-1}$，对 $k\ge2$ 用 $k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$，移位后再用二项式定理，得


> 续见 proofs/imp.bernstein-approximation.2.md
