# 逐对象转置保留自然性方块
`imp-link.kanex-adjdiag` · 推出 · strong 边 · 根 `../`

`prop.adjunction-naturality` 伴随双射的自然性 + `def.natural-transformation` 自然变换 → `prop.adjunction-extends-to-diagrams` 伴随延拓到图范畴

逐对象把 $a_i:FD_i\to E_i$ 沿伴随双射转置为 $b_i:D_i\to GE_i$。对 $u:i\to j$，`prop.adjunction-naturality` 的转置公式把 $E(u)a_i=a_jF(D(u))$ 恰好变为 $G(E(u))b_i=b_jD(u)$。故逐对象双射限制为自然变换集之间的双射。它对两图的态射也逐对象自然，所以 $F_I\dashv G_I$。
