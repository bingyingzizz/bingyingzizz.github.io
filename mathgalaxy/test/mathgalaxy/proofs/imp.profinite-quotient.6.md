# 对有限投影取商并比较极限
`imp.profinite-quotient` · 推出 · strong 边 · 根 `../`

`thm.first-iso` 群的第一同构定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.profinite-closed-subgroup` 投射有限群的闭子群 + `prop.inverse-limit-closed-compact` 逆极限在乘积中闭 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.profinite-group` 投射有限群 + `def.quotient-topology` 商拓扑 → `prop.profinite-quotient` 投射有限群的商

于是 $\theta$ 由 `thm.first-iso` 诱导双射 $G/K\to L$。由 `prop.quotient-continuity`，商拓扑使它连续。$G/K$ 是紧空间 $G$ 的连续像，由 `prop.compact-basic-operations` 知它紧。目标是 Hausdorff 乘积的子空间，故由 `prop.homeomorphism-criteria` 它是同胚。因此 $G/K$ 与投射有限群 $L$ 同时群同构且同胚。∎
