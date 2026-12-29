# 滤过余极限正合，固定筛比较与加细相容
`imp.cech-as-colim` · 推出 · strong 边 · 根 `../`

`def.grothendieck-topology` Grothendieck 拓扑 + `def.cech-cohomology` Čech 上同调 + `def.cech-functor` Čech 函子 + `def.ab-axioms` Grothendieck 的 AB 公理 + `prop.ab-axioms-examples` AB 公理的例子表 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形 → `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限

**第一个同构。** 按定义，$\widehat{H}(M)(X) = \varinjlim_{R \in J(X)} \operatorname{Hom}(R, M)$，覆盖筛按反包含定向（由 `prop.covering-sieves-filter`，两个覆盖筛的交仍覆盖）。小范畴上的预层拓扑斯可看作取平凡拓扑的层拓扑斯。由`thm.topos-abelian-grothendieck`和`prop.grothendieck-enough-injectives`，取 $M$ 在阿贝尔预层范畴中的内射

> 续见 proofs/imp.cech-as-colim.2.md
