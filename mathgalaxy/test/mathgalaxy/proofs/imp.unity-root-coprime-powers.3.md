# 模素数约化，由重根导出矛盾
`imp.unity-root-coprime-powers` · 推出 · strong 边 · 根 `../`

`prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.monic-factor-integer` 整系数首一多项式的有理首一因子是整系数的 + `prop.frobenius-endomorphism` Frobenius 同态 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.unity-root-coprime-powers` 互素次幂保持单位根的有理极小多项式

$b$。上式迫使 $\bar h(b)=0$，于是 $b$ 是 $\bar f\bar h=X^n-1$ 的重根，与 `prop.cyclotomic-reduction-roots` 矛盾。因此 $f(\eta^p)=0$，由 $f$ 的首一不可约性知它也正是 $\eta^p$ 的极小多项式。

> 续见 proofs/imp.unity-root-coprime-powers.4.md
