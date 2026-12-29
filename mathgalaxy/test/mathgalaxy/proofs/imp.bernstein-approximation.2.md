# 用二项权重的二阶矩控制一致误差
`imp.bernstein-approximation` · 推出 · strong 边 · 根 `../`

`thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.binomial` 二项式定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bernstein-approximation` Bernstein 多项式逼近

$$\sum k w_k=nx,\qquad\sum k(k-1)w_k=n(n-1)x^2.$$
第二式在 $n=1$ 时两边均为零。由 $k^2=k(k-1)+k$ 得
$$\sum (k/n-x)^2 w_k=\frac{x(1-x)}n\le\frac1{4n}.$$
当 $|k/n-x|\ge\delta$ 时，每个 $w_k\le (k/n-x)^2w_k/\delta^2$，故这些权重之和至多为 $1/(4n\delta^2)$。其余项使用一致连续性，便有
$$|B_nf(x)-f(x)|\le\sum w_k|f(k/n)-f(x)|\le\varepsilon/2+\frac{\|f\|_\infty}{2n\delta^2}.$$
取 $n>\|f\|_\infty/(\varepsilon\delta^2)$，右端与 $x$ 无关且小于 $\varepsilon$，故一致收敛。
