# 从确界到二分法，再由 Cauchy 完备性构造确界
`imp.completeness-cycle` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `def.bound` 界与确界 + `def.abs` 绝对值 |x| → `thm.completeness-equivalent` 完备性的六条等价

(1) 推出 (2)。取各项的上确界 $s$。任给 $\varepsilon>0$，某项大于 $s-\varepsilon$，之后各项均落在 $(s-\varepsilon,s]$。
(2) 推出 (3)。左端点递增且有上界，故有极限。两端点之差趋零，故右端点有相同极限。固定任一区间，之后的端点都在其中，因而公共极限属于该区间。两个公共点的距离不超过每个区间的长度，故只能相同。
(3) 推出 (4)。用一个闭区间包含所有项，反复二分，每次保留含无穷多个下标对应项的半区间，两半都合格时取左半。阿基米德性保证长度趋零。由 (3) 有唯一公共点，在各级区间内依次取大于前一下标的最小合格下标，即得趋于该点的子列。

> 续见 proofs/imp.completeness-cycle.2.md
