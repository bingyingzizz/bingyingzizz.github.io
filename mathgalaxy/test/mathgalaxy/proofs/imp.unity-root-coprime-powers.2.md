# 模素数约化，由重根导出矛盾
`imp.unity-root-coprime-powers` · 推出 · strong 边 · 根 `../`

`prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.monic-factor-integer` 整系数首一多项式的有理首一因子是整系数的 + `prop.frobenius-endomorphism` Frobenius 同态 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.unity-root-coprime-powers` 互素次幂保持单位根的有理极小多项式

先取素数 $p\nmid n$。若 $f(\eta^p)\ne0$，则 $h(\eta^p)=0$，故 $f\mid h(X^p)$ 于 $\mathbb Q[X]$。被除式与除式都首一，商由同一整系数引理也有整系数。模 $p$ 约化后，用 `prop.frobenius-endomorphism`，注意 Frobenius 固定 $1$ 的每个整数倍，得到
$$\bar f\mid\bar h(X^p)=\bar h(X)^p.$$
$\bar f$ 首一且次数未降，故在其分裂域内有根 

> 续见 proofs/imp.unity-root-coprime-powers.3.md
