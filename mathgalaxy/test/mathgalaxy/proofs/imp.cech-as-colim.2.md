# 滤过余极限正合，固定筛比较与加细相容
`imp.cech-as-colim` · 推出 · strong 边 · 根 `../`

`def.grothendieck-topology` Grothendieck 拓扑 + `def.cech-cohomology` Čech 上同调 + `def.cech-functor` Čech 函子 + `def.ab-axioms` Grothendieck 的 AB 公理 + `prop.ab-axioms-examples` AB 公理的例子表 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形 → `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限

消解 $M \to I^{\bullet}$。预层按对象取上同调。由`prop.ab-axioms-examples`及`def.ab-axioms`，阿贝尔群的滤过余极限正合，因而保持核、像和商，故
$$\check{H}^{n}(X, M) = H^{n}\bigl(\varinjlim_{R} \operatorname{Hom}(R, I^{\bullet})\bigr) = \varinjlim_{R} H^{n}\bigl(\operatorname{Hom}(R, I^{\bullet})\bigr) = \varinjlim_{R} H^{n}(R, M).$$

> 续见 proofs/imp.cech-as-colim.3.md
