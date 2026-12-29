# 先消解紧空间，再用 Breen–Deligne 谱序列
`imp.solid-ext-filtered` · 推出 · strong 边 · 根 `../`

`prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `cor.stonean-retract` Stonean 是收缩核 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condab-generated` CondAb 由有限表现投射对象生成 + `lem.ext-stonean-section` Stonean 上 Ext 的截面公式 + `prop.breen-deligne-ss-stonean` Stonean 空间上的 Breen–Deligne 谱序列 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.condab-section` 截面函子保极限余极限 → `lem.solid-ext-filtered` 凝聚态 Ext 与滤过余极限

。先在每个极端不连通测试空间上取截面，再逐级取普通自由阿贝尔群和交错面微分。对每个单形（包括增广项）可由投射性递归选锥 $h$，满足 $d_0h=1$、$d_{i+1}h=hd_i$。相容性由面恒等式和已选的低次锥保证。交错求和时首项是恒等，余项与先取边界再取锥的项抵消，故

> 续见 proofs/imp.solid-ext-filtered.3.md
