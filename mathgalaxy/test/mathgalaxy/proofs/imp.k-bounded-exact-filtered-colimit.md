# 共同阶段上逼近微分的余极限半范数
`imp.k-bounded-exact-filtered-colimit` · 推出 · strong 边 · 根 `../`

`def.k-bounded-exact` K-有界正合 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.filtered-category` 滤过范畴 + `def.bounded-seminormed-ab-hom` 半范数阿贝尔群的有界同态 → `prop.k-bounded-exact-filtered-colimit` K-有界正合沿滤过余极限保持

在滤过余极限中，两个代表元相等当且仅当它们在某个共同阶段像相同。事实上，等价关系由沿转移箭头的识别生成，连接两代表元的有限折线按 `def.filtered-category` 可映到同一阶段，使每一步识别都成为等式。此等价类集合上，把有限多个代表移到共同阶段后相加，同一判据保证运算良定义，且与各阶段相容的同态族唯一地按代表元下降，故得到群的余极限。

> 续见 proofs/imp.k-bounded-exact-filtered-colimit.2.md
