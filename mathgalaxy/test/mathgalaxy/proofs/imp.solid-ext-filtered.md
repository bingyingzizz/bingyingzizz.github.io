# 先消解紧空间，再用 Breen–Deligne 谱序列
`imp.solid-ext-filtered` · 推出 · strong 边 · 根 `../`

`prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `cor.stonean-retract` Stonean 是收缩核 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condab-generated` CondAb 由有限表现投射对象生成 + `lem.ext-stonean-section` Stonean 上 Ext 的截面公式 + `prop.breen-deligne-ss-stonean` Stonean 空间上的 Breen–Deligne 谱序列 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.condab-section` 截面函子保极限余极限 → `lem.solid-ext-filtered` 凝聚态 Ext 与滤过余极限

紧 Hausdorff 空间 $X$ 的 $P_X$ 有逐项紧投射的消解。由 `prop.chaus-quotient-of-free` 和 `cor.stonean-retract`，先取极端不连通紧空间满射到 $X$，再逐级取这样的空间满射到所有相容边界组成的紧空间，得到增广半单纯空间。满射可用底集的 Stone–Čech 紧化构造，强极限条件保证大小

> 续见 proofs/imp.solid-ext-filtered.2.md
