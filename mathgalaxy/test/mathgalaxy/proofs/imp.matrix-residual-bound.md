# 用逆矩阵作用于残差
`imp.matrix-residual-bound` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `def.invertible-matrix` 可逆矩阵 + `def.norm` 范数 + `def.matrix-condition-number` 矩阵条件数 → `prop.matrix-residual-bound` 线性方程组的相对误差界

由 $x-y=A^{-1}(b-Ay)$ 及 `prop.matrix-norm-basic` 得 $\|x-y\|\le\|A^{-1}\|\|b-Ay\|$。由于 $b=Ax\ne0$，有 $0<\|b\|\le\|A\|\|x\|$。再乘以 $1/\|x\|\le\|A\|/\|b\|$ 即得第一式，其中使用矩阵条件数的定义。由三角不等式，$\|r\|\le\|\widehat r\|+\|r-\widehat r\|\le\|\widehat r\|+\eta$，代回即得第二个上界。
