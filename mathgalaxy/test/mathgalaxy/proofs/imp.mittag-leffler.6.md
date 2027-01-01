# Runge 逼近 + 紧集上一致收敛 $\implies$ Mittag-Leffler
`imp.mittag-leffler` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.entire-meromorphic` 亚纯函数 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭 + `prop.runge-domain-rational-approximation` 区域外极点的有理逼近 → `thm.mittag-leffler` Mittag-Leffler 定理

**第三步：级数与主部。** 用可数选择为各 $k$ 取一个满足上述条件的 $T_k$。在所有指定点以外令 $f=\sum_k(P_k-T_k)$。固定 $m$。使 $n_k<m$ 的 $k$ 只有有限个，对应的项 $P_k-T_k$ 的和 $F_m$ 是 $\Omega$ 上的亚纯函数（极点只在 $a_k$，$n_k<m$，主

> 续见 proofs/imp.mittag-leffler.7.md
