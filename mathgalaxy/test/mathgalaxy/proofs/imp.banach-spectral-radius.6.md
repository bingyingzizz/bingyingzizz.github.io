# 用预解函数的 Taylor 系数与 Cauchy 估计界定幂的增长率
`imp.banach-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.banach-spectrum-compact` Banach 代数的谱非空且紧 + `thm.banach-algebra-neumann` Banach 代数的 Neumann 级数 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `thm.cauchy-inequality` Cauchy 不等式 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 → `thm.banach-spectral-radius` Banach 代数的谱半径公式

由下界及上界，
$$\rho\le\inf_{n\ge1}\|a^n\|^{1/n}\le
\liminf_{n\to\infty}\|a^n\|^{1/n}\le\limsup_{n\to\infty}\|a^n\|^{1/n}\le\rho.$$
取 $n=1$ 即得范数上界。若 $\rho<1$，选 $\rho<q<1$，充分大的 $n$ 有 $\|a^n\|<q^n$；若 $\rho\ge1$，则 $\|a^n\|\ge\rho^n\ge1$。这给出收敛判据。最后若 $b$ 可逆，恒等式 $\lambda1-b^{-1}ab=b^{-1}(\lambda1-a)b$ 说明两个元素的谱相同，谱半径也相同。
