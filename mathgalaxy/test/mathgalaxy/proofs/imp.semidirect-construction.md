# 先合并两个因子，再从唯一分解恢复乘法
`imp.semidirect-construction` · 推出 · strong 边 · 根 `../`

`def.semidirect-product` 半直积 + `def.normal-subgroup` 正规子群 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.group-extension-general` 群扩张 → `prop.semidirect-construction` 半直积的群结构与内分解

简记 $g\cdot h=\varphi(g)(h)$。三个元素 $(a,g),(b,k),(c,l)$ 按两种括号相乘，第一坐标均为 $a(g\cdot b)((gk)\cdot c)$，因为作用保持乘法且 $g\cdot(k\cdot c)=(gk)\cdot c$。第二坐标均为 $gkl$。单位为 $(1,1)$，直接代入可见 $(g^{-1}\cdot a^{-1},g^{-1})$ 是 $(a,g)$ 的双侧逆。第二投影是群同态，核为第一因子，且 $(a,g)=(a,1)(1,g)$ 唯一。

> 续见 proofs/imp.semidirect-construction.2.md
