# 用不动域判据识别中间域和限制同态的像
`imp.galois-correspondence` · 推出 · strong 边 · 根 `../`

`prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `cor.normal-upstairs` 正规扩张扩大基域仍正规 + `prop.separable-intermediate` 可分扩张传到中间域 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `prop.fixed-field-order` 不动域与子群包含反向 + `thm.lagrange` Lagrange 定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `thm.first-iso` 群的第一同构定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.normal-extension` 正规扩张 + `def.normal-subgroup` 正规子群 → `thm.galois-correspondence` Galois 基本定理

以下令 $E=K^H$。若 $x$ 被每个 $h\in H$ 固定，则 $\sigma x$ 被每个 $\sigma h\sigma^{-1}$ 固定。反过来，对被共轭子群固定的元素施行 $\sigma^{-1}$ 就得到被 $H$ 固定的元素。所以对 $\sigma\in G$ 有 $K^{\sigma H\sigma^{-1}}=\sigma(E)$。由刚证的反序双射，$H$ 是正规子群当且仅当每个 $\sigma$ 

> 续见 proofs/imp.galois-correspondence.4.md
