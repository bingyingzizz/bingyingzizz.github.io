# 切片凝聚态拓扑斯到开集层的几何态射
`imp.cond-slice-topos-morphism` · 推出 · strong 边 · 根 `../`

`def.topos-morphism` 拓扑斯的态射 + `def.condensed-set` 凝聚态集 + `prop.slice-topos` 切片拓扑斯 + `thm.sheafification` 层化 + `prop.filtered-exact` 滤过余极限正合 + `lem.yoneda` 米田引理 + `prop.hom-presheaf-sheaf` Hom 预层是层 + `thm.density` 稠密性定理 → `prop.cond-slice-topos-morphism` Cond/X 到开集拓扑斯的态射

**左正合。** $\mathrm{Sh}(X)$ 中有限极限逐开集计算，由 `prop.filtered-exact`，定向余极限与有限极限交换，故 $F\mapsto PF$ 保有限极限；层化也保有限极限。所以 $c^*$ 左正合，$(c^*,c_*)$ 是 `def.topos-morphism` 所定义的拓扑斯态射。$\blacksquare$
