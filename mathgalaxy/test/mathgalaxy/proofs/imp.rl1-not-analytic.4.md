# 加权熵构造与不分裂性
`imp.rl1-not-analytic` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.dual-complete` 连续对偶空间完备 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 + `thm.riesz-markov` Riesz–Markov 表示 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.total-variation-basics` 全变差的基本性质 → `prop.rl1-not-analytic` 有界测度给出的预解析环反例

且 $\nu^-(S\setminus K_-)<\varepsilon$。由 `prop.stone-clopen-refinement`，把开覆盖 $S\setminus K_+,S\setminus K_-$ 作有限闭开加细，取含有与 $K_+$ 相交的所有块之并，得闭开集 $U$，满足 $K_+\subseteq U$、$U\cap K_-=\emptyset$。连续函数 $h=1_U-1_{S\setminus U}$ 的范数至多为一，

> 续见 proofs/imp.rl1-not-analytic.5.md
