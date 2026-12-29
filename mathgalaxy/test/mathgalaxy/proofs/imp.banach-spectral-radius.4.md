# 用预解函数的 Taylor 系数与 Cauchy 估计界定幂的增长率
`imp.banach-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.banach-spectrum-compact` Banach 代数的谱非空且紧 + `thm.banach-algebra-neumann` Banach 代数的 Neumann 级数 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `thm.cauchy-inequality` Cauchy 不等式 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 → `thm.banach-spectral-radius` Banach 代数的谱半径公式

在零点附近，Neumann 展开为 $F(z)=\sum_{n\ge0}a^n z^n$，因而 $\varphi(F)$ 的第 $n$ 个 Taylor 系数就是 $\varphi(a^n)$。令 $M_r=\sup_{|z|\le r}\|F(z)\|$，由连续性和紧性知 $M_r<\infty$。`thm.cauchy-inequality` 给出
$$|\varphi(a^n)|\le\|\varphi\|M_r r^{-n}.$$
由 `prop.bidouble-isometry` 所给等距的求值映射，$\|a^n\|=\sup_{\|\varphi\|\le1}|\varphi(a^n)|\le M_r r^{-n}$。故 $\limsup_{n\to\infty}\|a^n\|^{1/n}\le1/r$。若 $\rho>0$，令 $r\uparrow1/\rho$；若 $\rho=0$，则可令 

> 续见 proofs/imp.banach-spectral-radius.5.md
