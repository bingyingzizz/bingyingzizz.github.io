# 常函数的可积性与本性上界
`imp.lp-inclusion-finite` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `prop.lp-inclusion-finite` 有限测度下的 Lᵖ 包含关系

取 $f\in L^q$。当 $q=\infty$ 时，由 `prop.essential-bound`，几乎处处有 $|f|\le\|f\|_\infty$。因此
$$\int|f|^p\,d\mu\le \|f\|_\infty^p\mu(X).$$

当 $q<\infty$ 时，$q/p>1$，与之共轭的指数是 $q/(q-p)$。由于 $\mu(X)<\infty$，常函数 $1$ 属于 $L^{q/(q-p)}$。对 $|f|^p$ 和 $1$ 用 `thm.holder`，得
$$\int|f|^p\,d\mu\le\left(\int|f|^q\,d\mu\right)^{p/q}\mu(X)^{(q-p)/q}.$$
两种情形的右端均有限，取 $p$ 次方根即得所需估计。这一步只要求 $p>0$，即使 $p<1$，用到的 Hölder 指数仍严格大于一。
