# 把两个拟紧测试对象归约到有限多个分支或同一阶段
`imp.quasi-separated-closure` · 推出 · strong 边 · 根 `../`

`def.quasi-separated` 拟分离对象 + `prop.quasi-compact-properties` 拟紧的性质 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-coproducts-disjoint` 层范畴的余积不交 + `prop.sheaf-filtered-colimits-exact` 层范畴的滤过余极限正合 + `thm.giraud` Giraud 定理 + `thm.cofinal-colimit` 共尾函子不改变余极限 → `prop.quasi-separated-closure` 拟分离对象的封闭性

设测试箭头为 $Y,Z\to X$，其中 $Y,Z$ 拟紧。若 $X\hookrightarrow X'$ 且 $X'$ 拟分离，则 $Y\times_X Z=Y\times_{X'} Z$ 拟紧。

> 续见 proofs/imp.quasi-separated-closure.2.md
