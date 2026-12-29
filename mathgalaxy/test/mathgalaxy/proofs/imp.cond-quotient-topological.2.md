# 由开满射得到凝聚态满态射并逐项识别核
`imp.cond-quotient-topological` · 推出 · strong 边 · 根 `../`

`def.quotient-topology` 商拓扑 + `def.topo-ab-group` 拓扑阿贝尔群 + `prop.cond-epi-open-surjective` 紧提升与凝聚态满态射 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.condensed-abelian-group-category` 凝聚态阿贝尔群范畴 CondAb + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* → `prop.cond-quotient-topological` 商群在凝聚态意义下一致

域的像由连续性紧，由开性又是像点的邻域，故商仍局部紧。
由 `prop.cond-epi-open-surjective`，$\underline q$ 是凝聚态集的满态射。它也是凝聚态阿贝尔群的满态射，因为按 `def.condensed-abelian-group-category`，遗忘群结构的函子忠实，对两个群态射可在遗忘后检验右消去律。对任一测试空间 $S$，$C(S,M)\to C(S,M/N)$ 的核恰为 $C(S,N)$，由子空间拓扑此识别自然。按 

> 续见 proofs/imp.cond-quotient-topological.3.md
