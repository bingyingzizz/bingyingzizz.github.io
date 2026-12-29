# 用平均值公式把最大模传播到整个连通区域
`imp.max-modulus` · 推出 · strong 边 · 根 `../`

`prop.holomorphic-mean-value` 全纯函数的平均值公式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.evt` 最值定理 → `thm.max-modulus` 最大模原理

$E$ 在 $\Omega$ 中**闭**（$|f|$ 连续）。

$\Omega$ 连通，故 $E = \Omega$。

**常数。** $|f| \equiv M$ 且 $f$ 全纯：若常数模为零则结论显然。否则由 CR 方程与 $|f|^2 = u^2 + v^2$ 为常数，得 $u u_x + v v_x = 0$、$u u_y + v v_y = 0$，与 $u_x = v_y$、$u_y = -v_x$ 联立，所得二元线性方程组的行列式绝对值为 $u^2+v^2>0$，解得 $u_x = u_y = v_x = v_y = 0$，故 $f$ 局部为常数、再由连通性为常数。

> 续见 proofs/imp.max-modulus.3.md
