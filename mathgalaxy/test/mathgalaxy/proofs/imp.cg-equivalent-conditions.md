# 用终拓扑、小测试族与余锥泛性质比较
`imp.cg-equivalent-conditions` · 推出 · strong 边 · 根 `../`

`def.compactly-generated` 紧生成空间 + `def.quotient-topology` 商拓扑 + `def.locally-compact-space` 局部紧空间 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.cg-equivalent-conditions` 紧生成空间的等价刻画

**(1) 与 (2)。** 按 `def.compactly-generated` 展开 (1)。在拓扑空间中，小图的余极限是各对象不交并按图中箭头生成的等价关系取商，由 `def.quotient-topology`，相容的映射族恰给出在各等价类上常值的连续映射。反过来，给定 (2) 的商映射，取各紧 Hausdorff 分支为图中对象。对不交并中每一对同像点，添加一个单点对象及分别选出两点的箭头。此图仍小，且上述余极限正是给定商。
**(2) 推出 (3) 推出 (4)。** 各分支本身是开集且紧，所以每一点都有紧邻域；不同分支彼此分离。若 

> 续见 proofs/imp.cg-equivalent-conditions.2.md
