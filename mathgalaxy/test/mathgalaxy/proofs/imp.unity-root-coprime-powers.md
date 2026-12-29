# 模素数约化，由重根导出矛盾
`imp.unity-root-coprime-powers` · 推出 · strong 边 · 根 `../`

`prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.monic-factor-integer` 整系数首一多项式的有理首一因子是整系数的 + `prop.frobenius-endomorphism` Frobenius 同态 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.unity-root-coprime-powers` 互素次幂保持单位根的有理极小多项式

设 $f$ 是 $\eta$ 的首一极小多项式。由 `prop.algebraic-minimal-polynomial` 写 $X^n-1=fh$，两因子均首一，故由 `lem.monic-factor-integer` 知它们在 $\mathbb Z[X]$ 中。

> 续见 proofs/imp.unity-root-coprime-powers.2.md
