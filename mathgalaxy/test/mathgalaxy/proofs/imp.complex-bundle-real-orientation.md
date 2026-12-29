# 复换基的实行列式恒正
`imp.complex-bundle-real-orientation` · 推出 · strong 边 · 根 `../`

`def.oriented-vector-bundle` 定向向量丛 + `def.vector-space-orientation` 向量空间的定向 + `thm.det-multiplicative` 行列式的乘性 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.complex-bundle-real-orientation` 复向量丛的复定向良定义

设复换基矩阵为 $A=X+iY\in\mathrm{GL}(m,\mathbb C)$，其中 $X,Y$ 为实矩阵。在把实基的各实部排在一起、各虚部排在一起的次序下，同一个变换的实矩阵是
$$B=\begin{pmatrix}X&-Y\\Y&X\end{pmatrix}.$$
在两边都用交错次序 $(v_1,iv_1,\ldots,v_m,iv_m)$ 只是同一置换的共轭，所以不改变行列式。把 $B$ 视为复矩阵，并用可逆变换 $(u,v)\mapsto(u+iv,u-iv)$ 换坐标，得到分块对角矩阵 $\operatorname{diag}(A,\bar A)$。由 `thm.det-multiplicative` 及 `prop.det-block-triangular`，
$$\det_{\mathbb R} B=\det_{\mathbb C} B=\det A\,\det\bar A=|\det A|^2>0.$$
因此每个复换基在底层实空间上都保定向。各连续局部

> 续见 proofs/imp.complex-bundle-real-orientation.2.md
