# 缩小上三角部分，再比较两个固定范数
`imp.matrix-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `thm.norm-equiv-finite-dim` 有限维范数等价 → `thm.matrix-spectral-radius` 谱半径公式

**上界。** 固定 $\varepsilon>0$。由 Schur 三角化，$U^{\dagger}AU=T$ 为上三角矩阵，对角元是特征值。令 $D=\operatorname{diag}(1,t,\ldots,t^{n-1})$，$t>0$。矩阵 $D^{-1}TD$ 的第 $(i,j)$ 项是 $t^{j-i}T_{ij}$。对角元不变，严格上三角部分的每一项都随 $t\downarrow0$ 趋于零。行数有限，故可固定一个 $t$ 使每行非对角元的绝对值之和都小于 $\varepsilon$。

> 续见 proofs/imp.matrix-spectral-radius.3.md
