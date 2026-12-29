# Runge 逼近 + 紧集上一致收敛 $\implies$ Mittag-Leffler
`imp.mittag-leffler` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.entire-meromorphic` 整函数与亚纯函数 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭 + `prop.runge-domain-rational-approximation` 区域外极点的有理逼近 → `thm.mittag-leffler` Mittag-Leffler 定理

$a_k\in\operatorname{int}K_m$ 处，$f-P_k=-T_k+\sum_{j\ne k,\,n_j<m}(P_j-T_j)+G_m$ 全纯（$a_j\ne a_k$，$T_j$ 全纯），所以主部正是 $P_k$。$\blacksquare$

> 由 `prop.planar-runge-exhaustion` 提供具有 Runge 性质的紧穷竭，再由 `prop.runge-domain-rational-approximation` 构造逐项修正。无界补集分支中的极点用 Taylor 多项式替换的细节见后一命题。
