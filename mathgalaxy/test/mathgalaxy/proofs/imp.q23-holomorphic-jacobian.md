# 由 Cauchy–Riemann 方程计算实微分矩阵
`imp.q23-holomorphic-jacobian` · 推出 · strong 边 · 根 `../`

`thm.cauchy-riemann` Cauchy–Riemann 方程 + `def.jacobian` Jacobi 矩阵 → `prop.holomorphic-real-jacobian` 复可微映射的实 Jacobi 行列式

写 $f=u+iv$。由 `thm.cauchy-riemann`，$f$ 在 $a$ 实可微，且 $u_x=v_y,\ u_y=-v_x,\ f'(a)=u_x+i v_x$，各偏导在 $a$ 取值。于是由 `def.jacobian`，
$$D_{\mathbb R}f(a)=\begin{pmatrix}u_x&-v_x\\v_x&u_x\end{pmatrix},\qquad \det D_{\mathbb R}f(a)=u_x^2+v_x^2=|f'(a)|^2.$$
当 $f'(a)\ne0$ 时行列式为正，故实微分可逆且保向。
