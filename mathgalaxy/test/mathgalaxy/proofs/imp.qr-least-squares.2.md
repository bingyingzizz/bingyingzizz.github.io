# 薄 QR 分解把最小二乘化为一次回代
`imp.qr-least-squares` · 推出 · strong 边 · 根 `../`

`thm.qr-decomposition` QR 分解 + `prop.inner-pythagoras` 内积空间的勾股定理 + `def.orthogonal-projection` 正交投影 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `thm.least-squares` 列满秩最小二乘

由勾股定理，$\|b-Ax\|_2^2=\|b-Ax_0\|_2^2+\|A(x-x_0)\|_2^2$。列满秩保证第二项恰在 $x=x_0$ 时为零。又 $A^{\dagger}A=R^{\dagger}R$，其二次型在非零 $x$ 处为 $\|Rx\|_2^2>0$。故 Gram 矩阵正定。又 $R$ 的共轭转置是对角元非零的下三角矩阵，逐行前代可知它也可逆，因此两者的乘积可逆。将回代方程左乘 $R^{\dagger}$ 得法方程，左乘 $(A^{\dagger}A)^{-1}$ 即得显式解。
