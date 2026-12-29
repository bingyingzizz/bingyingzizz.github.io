# 用不动域判据识别中间域和限制同态的像
`imp.galois-correspondence` · 推出 · strong 边 · 根 `../`

`prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `cor.normal-upstairs` 正规扩张扩大基域仍正规 + `prop.separable-intermediate` 可分扩张传到中间域 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `prop.fixed-field-order` 不动域与子群包含反向 + `thm.lagrange` Lagrange 定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `thm.first-iso` 群的第一同构定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.normal-extension` 正规扩张 + `def.normal-subgroup` 正规子群 → `thm.galois-correspondence` Galois 基本定理

和 $|H|=[K:E]$。反过来，任意 $H\le G$ 都有限，Artin 不动域定理给 $\operatorname{Gal}(K/K^H)=H$。不动域的反序性质给出一个方向。反过来，固定较大中间域的自同构必固定较小中间域，故两个映射都反序。由 Lagrange 定理与塔式公式，
$$[G:H]=|G|/|H|=[K:F]/[K:E]=[E:F].$$

> 续见 proofs/imp.galois-correspondence.3.md
