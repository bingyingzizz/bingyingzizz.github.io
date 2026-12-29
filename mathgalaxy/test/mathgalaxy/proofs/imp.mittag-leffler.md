# Runge 逼近 + 紧集上一致收敛 $\implies$ Mittag-Leffler
`imp.mittag-leffler` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.entire-meromorphic` 整函数与亚纯函数 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭 + `prop.runge-domain-rational-approximation` 区域外极点的有理逼近 → `thm.mittag-leffler` Mittag-Leffler 定理

**证明思路**：先取 `prop.planar-runge-exhaustion`，再用 `prop.runge-domain-rational-approximation` 给每个主部构造全纯修正项，让 $P_k-T_k$ 在越来越大的紧集上很小，再求和。

> 续见 proofs/imp.mittag-leffler.2.md
