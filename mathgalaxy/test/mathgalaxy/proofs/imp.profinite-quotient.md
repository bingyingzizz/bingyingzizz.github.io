# 对有限投影取商并比较极限
`imp.profinite-quotient` · 推出 · strong 边 · 根 `../`

`thm.first-iso` 群的第一同构定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.profinite-closed-subgroup` 投射有限群的闭子群 + `prop.inverse-limit-closed-compact` 逆极限在乘积中闭 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.profinite-group` 投射有限群 + `def.quotient-topology` 商拓扑 → `prop.profinite-quotient` 投射有限群的商

写 $G=\varprojlim C_i$。把 `prop.profinite-closed-subgroup` 应用于 $G$ 自身，可把 $C_i$ 换成 $p_i(G)$ 而不改变极限，故可设 $p_i$ 满。令 $K_i=p_i(K)$。因 $K$ 正规且 $p_i$ 满，每个 $C_i$ 中的共轭都能提升到 $G$ 中，故 $K_i$ 正规。转移映射 $f_{ij}$ 把 $K_j$ 送入 $K_i$，从而诱导商群间的同态。这些同态仍满足相容条件，故得到投射有限群 

> 续见 proofs/imp.profinite-quotient.2.md
