# 把无界分支的极点移为多项式
`imp.q23-runge-domain-rational` · 推出 · strong 边 · 根 `../`

`thm.runge` Runge 逼近定理 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `thm.taylor-complex` 全纯函数的 Taylor 展开 → `prop.runge-domain-rational-approximation` 区域外极点的有理逼近

取 $R>0$ 使 $K\subset B(0,R)$。在 $\mathbb C\setminus K$ 的每个有界连通分支里选一点 $s_i\in\mathbb C\setminus\Omega$；在唯一无界分支中选 $s_0$ 满足 $|s_0|>R+1$（该分支包含 $|z|>R$）。由 `thm.runge`，存在有理函数 $Q$，其有限极点仅可能位于这些点，且 $\sup_K|f-Q|<\varepsilon/2$。

> 续见 proofs/imp.q23-runge-domain-rational.2.md
