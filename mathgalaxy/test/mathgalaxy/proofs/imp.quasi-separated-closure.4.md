# 把两个拟紧测试对象归约到有限多个分支或同一阶段
`imp.quasi-separated-closure` · 推出 · strong 边 · 根 `../`

`def.quasi-separated` 拟分离对象 + `prop.quasi-compact-properties` 拟紧的性质 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-coproducts-disjoint` 层范畴的余积不交 + `prop.sheaf-filtered-colimits-exact` 层范畴的滤过余极限正合 + `thm.giraud` Giraud 定理 + `thm.cofinal-colimit` 共尾函子不改变余极限 → `prop.quasi-separated-closure` 拟分离对象的封闭性

若 $X=\varinjlim X_i$ 为题设的滤过余极限，由 Giraud 定理和层范畴中滤过余极限的正合性，$X_i\to X$ 单。具体地，在从 $i$ 出发的箭头范畴上取 $X_i\to X_j$ 的余极限，该范畴滤过且到原指标范畴的投影共尾，因为每个对象与 $i$ 有共同后继，任意两个这样的共锥又可共同细化。由 `thm.cofinal-colimit`，沿这个投影取余极

> 续见 proofs/imp.quasi-separated-closure.5.md
