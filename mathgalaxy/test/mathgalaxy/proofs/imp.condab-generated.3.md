# 从自由测试对象构造投射对象的满射
`imp.condab-generated` · 推出 · strong 边 · 根 `../`

`prop.cond-projectives` Cond 有足够多投射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `ax.choice` 选择公理 → `prop.condab-generated` CondAb 由有限表现投射对象生成

各项由 `lem.stonean-projective` 有限表现且投射。由 `ax.choice` 同时选择各项沿给定满态射的提升，再用余积的泛性质合并，就得到整个余积的提升。因此余积投射，给出所需的投射对象到 $M$ 的满态射。
