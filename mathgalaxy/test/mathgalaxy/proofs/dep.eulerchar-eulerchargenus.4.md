# 在紧集上粘合局部定向，计算曲面的顶维同调
`dep.eulerchar-eulerchargenus` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `thm.euler-characteristic` Euler 示性数 + `thm.rado` Radó 定理 + `prop.h0-components` H₀ 与分支 + `lem.small-chains` 小链定理 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.long-exact` 长正合列 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 + `thm.five-lemma` 五引理 + `def.genus` 亏格 + `def.topological-orientability` 拓扑可定向性 + `def.path-connected` 道路连通 → `prop.eulerchar-genus` Euler 示性数与亏格

**粘合法。** 对紧集 $A,B$ 有正合列
$$\cdots\to G_{i+1}(A\cap B)\to G_i(A\cup B)\to G_i(A)\oplus G_i(B)\to G_i(A\cap B)\to\cdots.$$
确实，记 $C=S_*(S)$，$P,Q$ 分别为两个开补集的奇异链。取对角及差映射得短正合列

> 续见 proofs/dep.eulerchar-eulerchargenus.5.md
