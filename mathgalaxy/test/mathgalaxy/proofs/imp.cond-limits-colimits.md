# 逐点取极限，逐点取余极限后层化
`imp.cond-limits-colimits` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.condensed-set-category` 凝聚态集范畴 Cond + `def.limit` 极限/余极限 + `thm.sheafification` 层化 → `prop.cond-limits-colimits` Cond 的极限与余极限

按 `def.condensed-set` 在紧 Hausdorff 景上工作。逐点取小极限得到的预层仍为层，因为层的匹配族条件是等化子与积，而小极限彼此交换。具体地，按 `def.limit`，相容族的逐项粘合在每个图箭头下相容，因为两条路径所得截面限制到覆盖上相同，故由粘合唯一性相等。由 `def.condensed-set-category`，层之间的态射就是自然变换，故到预层范畴的含入全忠实，故该极限也有层范畴中的泛性质。

> 续见 proofs/imp.cond-limits-colimits.2.md
