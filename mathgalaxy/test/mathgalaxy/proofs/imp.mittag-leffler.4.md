# Runge 逼近 + 紧集上一致收敛 $\implies$ Mittag-Leffler
`imp.mittag-leffler` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.entire-meromorphic` 整函数与亚纯函数 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭 + `prop.runge-domain-rational-approximation` 区域外极点的有理逼近 → `thm.mittag-leffler` Mittag-Leffler 定理

**第二步：用区域外极点的有理逼近构造修正项。** 固定 $k$。若 $K_{n_k}=\emptyset$，取 $T_k=0$。否则 $a_k\notin K_{n_k}$，故 $P_k(z)$ 在 $K_{n_k}$ 的某开邻域全纯。`prop.planar-runge-exhaustion` 保证各有界补集分支有限且与区域外相交，由 

> 续见 proofs/imp.mittag-leffler.5.md
