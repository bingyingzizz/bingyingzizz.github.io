# 对核对取商，再由核对比较两个分解
`imp.pretopos-factorization` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.effective-equivalence` 有效等价关系 + `def.image` 像 / 余像 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.pretopos-factorization` 满-单分解

**$l$ 是单态射。** 商映射是满态射；由预拓扑斯第 4 条，它是万有的，$\pi$ 沿任意态射的拉回仍是正则满态射。故由 `lem.kernel-pair-quotient-mono`，$l$ 是单态射。

> 续见 proofs/imp.pretopos-factorization.3.md
