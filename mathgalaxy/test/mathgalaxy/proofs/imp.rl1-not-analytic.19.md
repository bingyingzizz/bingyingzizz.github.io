# 加权熵构造与不分裂性
`imp.rl1-not-analytic` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.dual-complete` 连续对偶空间完备 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 + `thm.riesz-markov` Riesz–Markov 表示 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.total-variation-basics` 全变差的基本性质 → `prop.rl1-not-analytic` 有界测度给出的预解析环反例

**解析性矛盾。** 若解析性成立，对单项复形 $C=M[0]$ 作内导出 Hom 比较并在单点取值，则
$$\operatorname{Ext}^1_{\mathbb R}(M,M)\cong\operatorname{Ext}^1_{\mathbb R}(\mathbb R[S],M)=0.$$
最后一步因 $S$ 极不连通，按 `lem.stonean-projective`，在 $S$ 上取截面是正合函子；限制

> 续见 proofs/imp.rl1-not-analytic.20.md
