# 模素数约化，由重根导出矛盾
`imp.unity-root-coprime-powers` · 推出 · strong 边 · 根 `../`

`prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.monic-factor-integer` 整系数首一多项式的有理首一因子是整系数的 + `prop.frobenius-endomorphism` Frobenius 同态 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.unity-root-coprime-powers` 互素次幂保持单位根的有理极小多项式

若 $a=1$，结论自明。否则由 `thm.fundamental-arithmetic` 把 $a$ 写成素数之积。各素因子均不整除 $n$，且每次取幂后仍是 $n$ 次单位根。反复应用素数情形即得结论。

> 对单位根取与 $n$ 互素的次幂，不改变它在 $\mathbb Q$ 上的首一极小多项式。
