# 用 Fatou 引理估计差商，再让右端点增大
`imp.monotone-integral-derivative` · 推出 · strong 边 · 根 `../`

`def.integral-nonneg` 非负函数的积分 + `lem.fatou` Fatou 引理 + `thm.mct` 单调收敛定理 + `thm.monotone-differentiable` 单调函数几乎处处可导 → `prop.monotone-integral-derivative` 递增函数的导数积分不等式

$F$ 递增，故 Borel 可测，由 `thm.monotone-differentiable`，几乎处处可导，$F' \ge 0$。

在 $x+1/n\le b$ 时令 $f_n(x) := n\bigl(F(x+\tfrac1n) - F(x)\bigr) \ge 0$。其余点令差商为零。在区间内部可导点处 $f_n(x) \to F'(x)$，所以 $F'$ 是 a.e. 极限，可测。

> 续见 proofs/imp.monotone-integral-derivative.2.md
