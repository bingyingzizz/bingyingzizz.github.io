# 从自由测试对象构造投射对象的满射
`imp.condab-generated` · 推出 · strong 边 · 根 `../`

`prop.cond-projectives` Cond 有足够多投射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `ax.choice` 选择公理 → `prop.condab-generated` CondAb 由有限表现投射对象生成

设 $M$ 是凝聚态阿贝尔群，$UM$ 为忘掉加法所得的凝聚态集。在自由紧空间的小骨架中，取所有对象 $F$ 及所有态射 $u:\underline F\to UM$。由 `prop.cond-projectives` 证明中的余积构造，这些 $u$ 联合满。由 `prop.free-abelian-sheaf-adjunction`，每个 $u$ 对应一个 $\widetilde u:\mathbb Z[F]\to M$。

> 续见 proofs/imp.condab-generated.2.md
