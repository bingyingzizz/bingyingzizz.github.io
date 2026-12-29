# 从自由测试对象构造投射对象的满射
`imp.condab-generated` · 推出 · strong 边 · 根 `../`

`prop.cond-projectives` Cond 有足够多投射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `ax.choice` 选择公理 → `prop.condab-generated` CondAb 由有限表现投射对象生成

若 $a,b:M\to N$ 对每个 $\widetilde u$ 都满足 $a\widetilde u=b\widetilde u$，则由伴随的自然性，$(Ua)u=(Ub)u$。联合满性给出 $Ua=Ub$，遗忘函子忠实，故 $a=b$。这说明各 $\mathbb Z[F]$ 组成生成族。由 `thm.condab-ab`，所需的小余积存在。于是各 $\widetilde u$ 合成满态射（若两个出发于 $M$ 的箭头在此余积上相等，则它们在每个 $\widetilde u$ 上相等，故已相等） $\bigoplus_{(F,u)}\mathbb Z[F]\to M$。

> 续见 proofs/imp.condab-generated.3.md
