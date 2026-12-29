# 用不动域判据识别中间域和限制同态的像
`imp.galois-correspondence` · 推出 · strong 边 · 根 `../`

`prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `cor.normal-upstairs` 正规扩张扩大基域仍正规 + `prop.separable-intermediate` 可分扩张传到中间域 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `prop.fixed-field-order` 不动域与子群包含反向 + `thm.lagrange` Lagrange 定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `thm.first-iso` 群的第一同构定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.normal-extension` 正规扩张 + `def.normal-subgroup` 正规子群 → `thm.galois-correspondence` Galois 基本定理

令 $G=\operatorname{Gal}(K/F)$。对中间域 $E$，它是 $K$ 的 $F$-线性子空间，而 $K$ 的一组 $F$-基在 $E$ 上仍张成 $K$，故两段扩张都有限。由正规扩张扩大基域仍正规和可分扩张的中间域判据，$K/E$ 正规且可分。因此由有限 Galois 扩张的等价判据，$H=\operatorname{Gal}(K/E)$ 满足 $K^H=E$ 

> 续见 proofs/imp.galois-correspondence.2.md
