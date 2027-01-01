# Cauchy–Riemann 方程 $\implies$ 保角性即全纯且导数非零
`imp.conformal` · 推出 · strong 边 · 根 `../`

`thm.cauchy-riemann` Cauchy–Riemann 方程 + `def.holomorphic` 全纯函数 → `prop.conformal-iff` 保角性

**(i) 全纯 + 导数非零推出保角。** 设 $\gamma_1, \gamma_2$ 是两条光滑曲线，$\gamma_1(0)=\gamma_2(0)=z_0$，切向量 $\gamma_1'(0), \gamma_2'(0)$ 都非零。由复可微，

$$(f \circ \gamma_j)'(0) = f'(z_0)\,\gamma_j'(0).$$

两式相除（$f'(z_0) \ne 0$）：

$$\frac{(f \circ \gamma_1)'(0)}{(f \circ \gamma_2)'(0)} = \frac{\gamma_1'(0)}{\gamma_2'(0)}.$$

上式两端是同一个复数，而商 $w_1/w_2$ 的辐角就是从 $w_2$ 到 $w_1$ 的有向夹角。所以像曲线的夹角与原来**大小和方向都相同** —— 保角。

**(ii) 保角推出 CR。** 设 $f$ 在 $z_0$ 实可微，一阶线性部分可唯一写为 $T(\Delta z) = A\Delta z + B\overline{\Delta z}$，因为代入实基 $1,i$ 即可唯一解出两个系数。

> 续见 proofs/imp.conformal.2.md
