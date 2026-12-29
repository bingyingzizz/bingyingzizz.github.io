# 逐个验证交集中的封闭性
`imp.generated-classes-minimal` · 推出 · strong 边 · 根 `../`

`def.generated-sigma` 生成的 σ-代数 + `def.sigma-algebra` σ-代数 + `def.monotone-class` 单调类 → `prop.generated-classes-minimal` 生成的集合族的最小性

全集的幂集本身是包含给定集族的 $\sigma$-代数和单调类，故两次取交都有候选。每个候选都包含给定集族，交也包含它。对 $\sigma$-代数，全集属于每个候选，交中成员的补集以及交中任意序列的并集也属于每个候选，因此仍在交中。对单调类，交中任意递增列的并和任意递减列的交同样属于每个候选。故这两个交自身分别是候选，又各自包含于所有同类候选，因而最小。
