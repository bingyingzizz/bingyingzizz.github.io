# 用预解函数的 Taylor 系数与 Cauchy 估计界定幂的增长率
`imp.banach-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.banach-spectrum-compact` Banach 代数的谱非空且紧 + `thm.banach-algebra-neumann` Banach 代数的 Neumann 级数 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `thm.cauchy-inequality` Cauchy 不等式 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 → `thm.banach-spectral-radius` Banach 代数的谱半径公式

**上界。** 取任意 $r>0$ 使 $r\rho<1$。若 $z\ne0$ 且 $|z|\rho<1$，则 $|z^{-1}|>\rho$，故 $1-za$ 可逆；$z=0$ 时也可逆。记 $F(z)=(1-za)^{-1}$。在其定义域的任一点 $z_0$，置 $B=1-z_0a$，则
$$1-(z_0+h)a=B(1-hB^{-1}a).$$
由 `thm.banach-algebra-neumann`，当 $|h|\|B^{-1}a\|<1$ 时，$F(z_0+h)$ 有按范数收敛的幂级数展开。故 $F$ 在 $|z|\le r$ 上连续，而每个 $\varphi\in\mathcal A^*$ 给出的标量函数 $\varphi(F(z))$ 在包含该闭圆盘的开圆盘上全纯（`thm.complex-power-series-derivative`）。

> 续见 proofs/imp.banach-spectral-radius.4.md
