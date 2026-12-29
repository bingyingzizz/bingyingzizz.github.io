# 对有限投影取商并比较极限
`imp.profinite-quotient` · 推出 · strong 边 · 根 `../`

`thm.first-iso` 群的第一同构定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.profinite-closed-subgroup` 投射有限群的闭子群 + `prop.inverse-limit-closed-compact` 逆极限在乘积中闭 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.profinite-group` 投射有限群 + `def.quotient-topology` 商拓扑 → `prop.profinite-quotient` 投射有限群的商

**满射性。** 取 $(c_iK_i)\in L$，令 $X_i=p_i^{-1}(c_iK_i)$。因 $p_i$ 满且连续、$C_i$ 离散，$X_i$ 非空且闭。当 $i\le j$ 时，相容性给出 $f_{ij}(c_jK_j)\subseteq c_iK_i$，故 $X_j\subseteq X_i$。任意有限多个指标有共同上界，对应的非空闭集包含在这有限个闭集的交中，故有有限交性质。由 `prop.inverse-limit-closed-compact` 知 $G$ 紧，再用 

> 续见 proofs/imp.profinite-quotient.5.md
