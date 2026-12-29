# 实模消失与环面乘积的内对偶
`imp.banach-discrete-nonlc` · 推出 · strong 边 · 根 `../`

`thm.tykhonov` Tychonoff 定理 + `prop.rhom-banach-discrete-zero` 有限维实向量群到离散群的导出 Hom 消失 + `thm.gleason` Gleason 定理 + `prop.condab-section` 截面函子保极限余极限 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `def.condensed-module` 凝聚态环上的模 + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 → `ex.nonlc-rhom` 非局部紧情形的导出 Hom

令 $T=\mathbb R/\mathbb Z$。不可数强极限界保证环面乘积和闭单位区间的相应乘积均在界内。逐坐标的商映射给出短正合列
$$0\longrightarrow\mathbb Z^I\longrightarrow\mathbb R^I\longrightarrow T^I\longrightarrow0.$$
事实上，对任一界内 Stonean 测试空间 $S$，由 `thm.gleason`，每张连续映射 $S\to T^I$ 都能沿紧 Hausdorff 空间的连续满射 $[0,1]^I\to T^I$ 提升，因而也能提升到实数积。核

> 续见 proofs/imp.banach-discrete-nonlc.3.md
