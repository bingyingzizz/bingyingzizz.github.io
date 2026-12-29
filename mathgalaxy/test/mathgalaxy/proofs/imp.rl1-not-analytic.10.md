# 加权熵构造与不分裂性
`imp.rl1-not-analytic` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.dual-complete` 连续对偶空间完备 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 + `thm.riesz-markov` Riesz–Markov 表示 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.total-variation-basics` 全变差的基本性质 → `prop.rl1-not-analytic` 有界测度给出的预解析环反例

**构造扩张。** 令 $\varphi(u)=u\log|u|$，$\varphi(0)=0$。对有限个块令
$$F_n(x)=\sum_{j\le n}\sum_{i\in I_j}w_i\varphi(x_i)\delta_{s_i}.$$
取 $E$ 的底层凝聚态集为 $M\times M$，先沿双射 $(y,x)\mapsto(y-F_n(x),x)$ 拉回通常的向量空间结构。加法与数乘在第一坐标上的修正分别是

> 续见 proofs/imp.rl1-not-analytic.11.md
