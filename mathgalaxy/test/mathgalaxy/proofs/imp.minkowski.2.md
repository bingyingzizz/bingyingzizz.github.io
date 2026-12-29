# 先检验可积性，再用 Hölder 不等式
`imp.minkowski` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measurable-closure` 可测函数的封闭性 → `thm.minkowski` Minkowski 不等式

若 $\|f+g\|_p=0$，结论显然。否则除以有限的正数 $\|f+g\|_p^{p-1}$ 即得三角不等式。

> 在 $1<p<\infty$ 的情形，因子 $|f+g|^{p-1}$ 的 $L^q$ 范数正好是 $\|f+g\|_p^{p-1}$。
