# 把两个拟紧测试对象归约到有限多个分支或同一阶段
`imp.quasi-separated-closure` · 推出 · strong 边 · 根 `../`

`def.quasi-separated` 拟分离对象 + `prop.quasi-compact-properties` 拟紧的性质 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-coproducts-disjoint` 层范畴的余积不交 + `prop.sheaf-filtered-colimits-exact` 层范畴的滤过余极限正合 + `thm.giraud` Giraud 定理 + `thm.cofinal-colimit` 共尾函子不改变余极限 → `prop.quasi-separated-closure` 拟分离对象的封闭性

限仍得 $X$。滤过余极限保拉回，故保单态射。各 $X_i\to X$ 由余极限泛性质联合满，拉回到 $Y,Z$ 后各取有限子覆盖，选所有这些指标的共同后继 $k$。于是 $Y\times_X X_k\to Y$ 既单又满，由 `prop.topos-is-pretopos`，它是同构，对 $Z$ 同理。两个测试箭头都经过 $X_k$，归结到子对象情形。
