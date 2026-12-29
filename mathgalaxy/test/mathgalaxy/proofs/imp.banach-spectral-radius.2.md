# 用预解函数的 Taylor 系数与 Cauchy 估计界定幂的增长率
`imp.banach-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.banach-spectrum-compact` Banach 代数的谱非空且紧 + `thm.banach-algebra-neumann` Banach 代数的 Neumann 级数 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `thm.cauchy-inequality` Cauchy 不等式 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 → `thm.banach-spectral-radius` Banach 代数的谱半径公式

**下界。** 若 $\lambda\in\sigma_{\mathcal A}(a)$，则对任意 $n\ge1$，
$$\lambda^n1-a^n=(\lambda1-a)\sum_{k=0}^{n-1}\lambda^{n-1-k}a^k.$$
右侧两因子交换。若乘积可逆，其逆也与两因子交换（与可逆元交换等价于与其逆交换）；于是第一因子以第二因子乘乘积之逆为双侧逆，矛盾。因此 $\lambda^n\in\sigma_{\mathcal A}(a^n)$。由谱的范数界，$|\lambda|^n\le\|a^n\|$，故 $\rho\le\|a^n\|^{1/n}$ 对每个 $n\ge1$ 成立。

> 续见 proofs/imp.banach-spectral-radius.3.md
