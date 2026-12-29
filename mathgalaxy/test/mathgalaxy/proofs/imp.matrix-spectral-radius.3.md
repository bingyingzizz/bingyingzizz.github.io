# 缩小上三角部分，再比较两个固定范数
`imp.matrix-spectral-radius` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `thm.norm-equiv-finite-dim` 有限维范数等价 → `thm.matrix-spectral-radius` 谱半径公式

令 $S=UD$，在向量上取范数 $p(x)=\|S^{-1}x\|_\infty$。写 $y=S^{-1}x$，逐行用三角不等式得到
$$p(Ax)=\|D^{-1}TDy\|_\infty\le(\rho(A)+\varepsilon)p(x).$$
反复应用可知相应的从属范数满足 $\|A^k\|_p\le(\rho(A)+\varepsilon)^k$。再用范数等价，存在与 $k$ 无关的 $C_\varepsilon>0$ 使
$$N(A^k)^{1/k}\le C_\varepsilon^{1/k}(\rho(A)+\varepsilon).$$
先令 $k\to\infty$，上下极限分别不超过 $\rho(A)+\varepsilon$ 和不低于 $\rho(A)$。再令 $\varepsilon\downarrow0$ 即得公式。

**收敛判据。** 若 $\rho(A)<1$，取 $\rho(A)<q<1$，公式给出充分大的 $k$ 有 $N(A^k)<q^k\to0$。反之，若 $\rho(A)\ge1$，下界给出 $N(A^k)\ge c$，不可能趋于零。
