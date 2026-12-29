# 把一般谱半径公式限制到有限维矩阵代数
`imp.matrix-spectral-radius-from-banach` · 推出 · strong 边 · 根 `../`

`thm.banach-spectral-radius` Banach 代数的谱半径公式 + `prop.matrix-spectrum-comparison` 矩阵谱的特化 + `thm.norm-equiv-finite-dim` 有限维范数等价 → `thm.matrix-spectral-radius` 谱半径公式

用同一个向量范数在定义域和值域诱导从属矩阵范数 $p$。由 `prop.matrix-spectrum-comparison`，矩阵空间在 $p$ 下是含幺复 Banach 代数，其一般谱半径就是矩阵谱半径。因此应用 `thm.banach-spectral-radius`，得相似不变性、$\rho(A)\le p(A)$、$\lim_{k\to\infty}p(A^k)^{1/k}=\rho(A)$，以及 $A^k\to0$ 当且仅当 $\rho(A)<1$。
若 $N$ 是矩阵空间上的任意向量范数，不要求次乘性，由 `thm.norm-equiv-finite-dim`，存在与 $k$ 无关的正常数 $c,C$ 使
$$c\,p(A^k)\le N(A^k)\le C\,p(A^k).$$
取 $k$ 次根并令 $k\to\infty$，两端同趋于 $\rho(A)$，故中项同样趋于 $\rho(A)$。范数等价还保持 $A^k\to0$ 的判据。
