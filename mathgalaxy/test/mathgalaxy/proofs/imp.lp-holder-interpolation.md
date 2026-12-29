# 按插值参数拆分幂次，再用 Hölder 不等式
`imp.lp-holder-interpolation` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `prop.lp-inter-lr-in-lq` L^p 与 L^r 的交包含于 L^q

当 $r=\infty$ 时，$\lambda=p/q$，由 `prop.essential-bound`，几乎处处有 $|f|^q\le\|f\|_\infty^{q-p}|f|^p$，积分并取 $q$ 次根即得。

当 $r<\infty$ 时，$\lambda q/p$ 与 $(1-\lambda)q/r$ 均为正且和为一。以它们的倒数作为共轭指数，对 $|f|^{\lambda q}|f|^{(1-\lambda)q}$ 用 Hölder 不等式，得

$$\int |f|^q\le\left(\int|f|^p\right)^{\lambda q/p}\left(\int|f|^r\right)^{(1-\lambda)q/r}.$$

取 $q$ 次根即得结论。
