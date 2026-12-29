# 用不动域判据识别中间域和限制同态的像
`imp.galois-correspondence` · 推出 · strong 边 · 根 `../`

`prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `cor.normal-upstairs` 正规扩张扩大基域仍正规 + `prop.separable-intermediate` 可分扩张传到中间域 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `prop.fixed-field-order` 不动域与子群包含反向 + `thm.lagrange` Lagrange 定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `thm.first-iso` 群的第一同构定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.normal-extension` 正规扩张 + `def.normal-subgroup` 正规子群 → `thm.galois-correspondence` Galois 基本定理

反之，若 $G$ 保持 $E$，令 $J$ 为限制同态 $G\to\operatorname{Gal}(E/F)$ 的像。群同态的像是子群，故 $J$ 是 $\operatorname{Gal}(E/F)$ 的子群。此时 $E^J=E\cap K^G=F$，所以全自同构群的不动域也为 $F$。不动域判据给出 $E/F$ 为 Galois 扩张，特别地正规。Artin 不动域定理又给出 

> 续见 proofs/imp.galois-correspondence.6.md
