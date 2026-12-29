# 把两个拟紧测试对象归约到有限多个分支或同一阶段
`imp.quasi-separated-closure` · 推出 · strong 边 · 根 `../`

`def.quasi-separated` 拟分离对象 + `prop.quasi-compact-properties` 拟紧的性质 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-coproducts-disjoint` 层范畴的余积不交 + `prop.sheaf-filtered-colimits-exact` 层范畴的滤过余极限正合 + `thm.giraud` Giraud 定理 + `thm.cofinal-colimit` 共尾函子不改变余极限 → `prop.quasi-separated-closure` 拟分离对象的封闭性

设 $X=\coprod X_i$，各 $X_i$ 拟分离。由余积万有且不交，$Y=\coprod Y_i$，其中 $Y_i=Y\times_X X_i$，同理分解 $Z$。由拟紧性，有限个 $Y_i$ 已覆盖，向其余分支拉回此覆盖可知这些分支由空族覆盖，故为始对象。每个 $Y_i$ 本身拟紧，因为可给其任一覆盖添上其余分支，取有限子覆盖后拉回 $Y_i$，删去始对象即可。对 $Z$ 

> 续见 proofs/imp.quasi-separated-closure.3.md
