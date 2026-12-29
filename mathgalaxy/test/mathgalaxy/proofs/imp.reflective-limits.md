# 反射子范畴：余极限过反射，极限自动封闭
`imp.reflective-limits` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.reflective-limits` 反射子范畴里的极限

按 `def.reflective-subcategory` 记嵌入 $i$，$F\dashv i$。

**余极限。** 记余极限结构映射为 $u_j:D^\prime_j\to X$。由 `def.adjoint` 和 `def.limit`，对 $C'\in\mathcal{C}'$，
$$\operatorname{Hom}_{\mathcal{C}'}(FX,C')\cong\operatorname{Hom}_{\mathcal{C}}(X,iC')\cong\varprojlim_j\operatorname{Hom}_{\mathcal{C}}(D'_j,iC')=\varprojlim_j\operatorname{Hom}_{\mathcal{C}'}(D'_j,C'),$$
这里的极限取在反指标范畴上。由 `prop.adjunction-triangles`，复合双射把 $a:FX\to C^\prime$ 送到余锥 $(i(a)\eta_Xu_j)_j$，由于子范畴是满的，各分量也是子范畴中的态射。该对应自然于 $C'$，故 $FX$ 是余极限。

> 续见 proofs/imp.reflective-limits.2.md
