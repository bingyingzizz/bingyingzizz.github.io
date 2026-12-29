# Runge 逼近 + 紧集上一致收敛 $\implies$ Mittag-Leffler
`imp.mittag-leffler` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.entire-meromorphic` 整函数与亚纯函数 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭 + `prop.runge-domain-rational-approximation` 区域外极点的有理逼近 → `thm.mittag-leffler` Mittag-Leffler 定理

**第一步：穷竭与分层。** 若只有有限多个指定点，取所有主部之和即可。以下考虑无限序列。由 `prop.planar-runge-exhaustion` 取其中的 $K_n$。每个 $K_n$ 只含有限多个 $a_k$（无聚点）。令 $L_k=\min\{n: a_k\in K_n\}$、$n_k=L_k-1$（约定 

> 续见 proofs/imp.mittag-leffler.3.md
