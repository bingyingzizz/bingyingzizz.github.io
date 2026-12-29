# 以单坐标开集的原像为子基
`imp.product-continuity` · 推出 · strong 边 · 根 `../`

`def.product-topology` 积拓扑 + `def.net` 网 + `prop.continuity-subbasis` 连续性的基与子基判据 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `def.topological-convergence` 极限（滤子/网） → `prop.product-continuity` 积拓扑的坐标判据

**收敛。** 设网 $(x_\lambda)$ 收敛到 $x$。对 $\pi_i(x)$ 的开邻域 $U_i$，网最终落入 $x$ 的邻域 $\pi_i^{-1}(U_i)$，故 $\pi_i(x_\lambda)$ 最终落入 $U_i$。反过来，设各坐标网都收敛。$x$ 的每个邻域都包含某个含 $x$ 的基元 $\prod_iU_i$，只有有限多个坐标满足 $U_i\ne X_i$。对每个这样的坐标取一个起始指标，再取它们的共同上界，此后的 $x_\lambda$ 都落入这个基元。若没有受限的坐标，基元就是全空间。
