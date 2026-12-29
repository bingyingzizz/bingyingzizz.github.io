# 缩小上三角部分，再比较两个固定范数
`imp.matrix-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `thm.norm-equiv-finite-dim` 有限维范数等价 → `thm.matrix-spectral-radius` 谱半径公式

**下界。** 对可逆矩阵 $P$，映射 $v\mapsto P^{-1}v$ 把 $A$ 的每个特征空间双射到 $P^{-1}AP$ 的同一特征值对应的特征空间，故谱半径不变。取 $Av=\lambda v$，$v\ne0$，$|\lambda|=\rho(A)$。任一从属范数都满足
$$\|A^k\|\ge\frac{\|A^kv\|}{\|v\|}=\rho(A)^k.$$
取 $k=1$ 得范数上界。由有限维范数等价，有常数 $c>0$ 使 $N(B)\ge c\|B\|$ 对所有矩阵成立。因此 $N(A^k)^{1/k}\ge c^{1/k}\rho(A)$。

> 续见 proofs/imp.matrix-spectral-radius.2.md
