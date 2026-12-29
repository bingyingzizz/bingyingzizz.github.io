# 切片凝聚态拓扑斯到开集层的几何态射
`imp.cond-slice-topos-morphism` · 推出 · strong 边 · 根 `../`

`def.topos-morphism` 拓扑斯的态射 + `def.condensed-set` 凝聚态集 + `prop.slice-topos` 切片拓扑斯 + `thm.sheafification` 层化 + `prop.filtered-exact` 滤过余极限正合 + `lem.yoneda` 米田引理 + `prop.hom-presheaf-sheaf` Hom 预层是层 + `thm.density` 稠密性定理 → `prop.cond-slice-topos-morphism` Cond/X 到开集拓扑斯的态射

$c^*h_U=\underline{U}$；由 `thm.density`，$F$ 作为预层是各 $h_U$ 沿截面范畴中 $(U,s)$ 的余极限。$F$ 与各 $h_U$ 都是层，故它也是层范畴中的余极限。左伴随 $c^*$ 保余极限，从而 $c^*F=\varinjlim_{(U,s)}\underline{U}$。

> 续见 proofs/imp.cond-slice-topos-morphism.4.md
