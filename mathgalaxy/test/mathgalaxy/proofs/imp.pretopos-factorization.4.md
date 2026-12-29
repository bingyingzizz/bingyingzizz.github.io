# 对核对取商，再由核对比较两个分解
`imp.pretopos-factorization` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.effective-equivalence` 有效等价关系 + `def.image` 像 / 余像 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.pretopos-factorization` 满-单分解

**平衡性。** 若 $f$ 既满又单。$f$ 单 $\iff$ 对角 $X\to X\times_{Y}X=R$ 是同构，此时 $R$ 的两条投影相等（都是对角的逆）。$f$ 满，由第 4 条它是正则的，故 $f=\operatorname{coeq}(R\rightrightarrows X)$，而一对相等的箭头的余等化子是恒等，故 $f$ 是同构。

> 续见 proofs/imp.pretopos-factorization.5.md
