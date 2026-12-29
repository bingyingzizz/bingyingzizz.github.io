# 加权熵构造与不分裂性
`imp.rl1-not-analytic` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.dual-complete` 连续对偶空间完备 + `thm.derived-long-exact` 导出函子的长正合列 + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 + `thm.riesz-markov` Riesz–Markov 表示 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.total-variation-basics` 全变差的基本性质 → `prop.rl1-not-analytic` 有界测度给出的预解析环反例


$$F_n(x+x')-F_n(x)-F_n(x'),\qquad F_n(tx)-tF_n(x).$$
这两项有极限，尽管 $F_n$ 本身未必收敛。事实上
$$|\varphi(u+v)-\varphi(u)-\varphi(v)|\le C(|u|+|v|)$$
可由正齐次性和 $|u|+|v|=1$ 上的紧性得到，而 $\varphi(tu)-t\varphi(u)=\varphi(t)u$。因此第一项在第 $n$ 块以后的尾部范数至

> 续见 proofs/imp.rl1-not-analytic.12.md
