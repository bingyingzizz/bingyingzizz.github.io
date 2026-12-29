# 换卡局部表达及欧氏光滑映射的复合
`imp.smooth-map-local-composition` · 推出 · strong 边 · 根 `../`

`def.smooth-map` 光滑映射 + `def.manifold-chart` 图卡 + `prop.continuous-composition` 连续映射的复合 + `thm.chain-rule-multi` 多元链式法则 → `prop.smooth-map-local-composition` 光滑映射的局部判据与复合

设 $F,G$ 光滑。对任一点 $p$，取包含 $p,F(p),G(F(p))$ 的图卡 $\varphi,\psi,\theta$。由连续性缩小图卡定义域，使 $F$ 的像落在 $\psi$ 的定义域中、$G$ 的相应像落在 $\theta$ 的定义域中。于是
$$\theta\circ G\circ F\circ\varphi^{-1}=(\theta\circ G\circ\psi^{-1})\circ(\psi\circ F\circ\varphi^{-1}).$$
两因子光滑，逐阶应用 `thm.chain-rule-multi`，欧氏光滑映射的复合仍光滑，故按第一条逐点检验即可。复合连续性由 `prop.continuous-composition` 得出。恒等映射在同一张图卡中的坐标表示为恒等映射，故光滑。
