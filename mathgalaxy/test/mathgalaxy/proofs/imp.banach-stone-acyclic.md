# 在 Stone 测试对象上用覆盖与维数转移证明无环性
`imp.banach-stone-acyclic` · 推出 · strong 边 · 根 `../`

`prop.condensation-sheaf` 凝聚态化的层条件与极限 + `prop.abelian-sheaf-section-test` 阿贝尔层的底集合判据 + `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调 + `prop.continuous-functions-normed` 连续函数空间的范数 + `cor.k-acyclic-acyclic` K-有界零调 推出 零调 + `prop.cond-stone-cech-acyclic-criterion` Stone 覆盖的凝聚态零调判据 → `prop.banach-stone-acyclic` Banach 在 Stone 上零调

由 `prop.condensation-sheaf`，$T\mapsto C(T,M)$ 构成凝聚态集；逐点群运算与限制相容，由 `prop.abelian-sheaf-section-test` 得凝聚态阿贝尔群 $\underline M$。

取任意界内 Stone 满射 $W\to T$。其增广 Čech 复形按 `lem.stone-cech-1-bounded` 是 $1$-有界零调的；各项由 `prop.continuous-functions-normed` 是 Banach 阿贝尔群，故由 `cor.k-acyclic-acyclic` 通常正合。由 `prop.cond-stone-cech-acyclic-criterion`，正次导出截面群皆为零。
