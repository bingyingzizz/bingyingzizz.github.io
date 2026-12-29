# 直接构造各坐标对应的幂等元
`imp.crt-rings` · 推出 · strong 边 · 根 `../`

`prop.comaximal-unit` 互素理想的单位分解 + `prop.quotient-ring-construction` 商环的运算与自然投影 → `thm.crt-rings` 中国剩余定理（环论形式）

设 $J=\bigcap_{i=1}^k I_i$。若某些 $I_i= A$，删去这些分量不改变交，且乘积中只去掉了零环因子；若全部为全环，两端都是零环，结论成立。以下只对余下的真理想编号，$J$ 为真理想。由 `prop.quotient-ring-construction`，逐分量取剩余类的映射 $A/J\to\prod_i A/I_i$ 良定义并保持加法、乘法和单位。两个元素各分量相同当且仅当它们的代表元之差属于每个 $I_i$，也就是属于 $J$，故映射为单射。

> 续见 proofs/imp.crt-rings.2.md
