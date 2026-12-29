# 把无界分支的极点移为多项式
`imp.q23-runge-domain-rational` · 推出 · strong 边 · 根 `../`

`thm.runge` Runge 逼近定理 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `thm.taylor-complex` 全纯函数的 Taylor 展开 → `prop.runge-domain-rational-approximation` 区域外极点的有理逼近

取 $Q$ 在 $s_0$ 处的 Laurent 主部 $P_0$；若无极点取零。由 `prop.laurent-singularity`，$Q-P_0$ 可在 $s_0$ 处全纯延拓。由于 $P_0$ 在圆盘 $|z|<|s_0|$ 上全纯，`thm.taylor-complex` 给出收敛于它的 Taylor 级数，其部分和在紧集 $\overline B(0,R)$ 上一致趋于 $P_0$。取部分和多项式 $q$ 使 $\sup_K|P_0-q|<\varepsilon/2$。令 $T=Q-P_0+q$，则它仍为有理函数且有限极点仅可能位于 $s_i\in\mathbb C\setminus\Omega$，并且
$$\sup_K|f-T|\le\sup_K|f-Q|+\sup_K|P_0-q|<\varepsilon.$$
