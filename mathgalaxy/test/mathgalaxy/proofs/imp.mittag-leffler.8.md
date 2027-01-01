# Runge 逼近 + 紧集上一致收敛 $\implies$ Mittag-Leffler
`imp.mittag-leffler` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.entire-meromorphic` 亚纯函数 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭 + `prop.runge-domain-rational-approximation` 区域外极点的有理逼近 → `thm.mittag-leffler` Mittag-Leffler 定理

纯（在其中每个开圆盘上应用 `thm.weierstrass-convergence`）。所以在 $\operatorname{int}K_m$ 上 $f=F_m+G_m$ 是亚纯函数；$m$ 任意，$\Omega=\bigcup\operatorname{int}K_m$，故 $f$ 是 $\Omega$ 上的亚纯函数，极点恰在 $a_k$。在 $a_k\in\operatorname{int}K_m$ 处，

> 续见 proofs/imp.mittag-leffler.9.md
