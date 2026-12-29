# 逐点计算极限与余极限
`imp.condab-section` · 推出 · strong 边 · 根 `../`

`def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.condensed-abelian-group-category` 凝聚态阿贝尔群范畴 CondAb + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.fchaus-sheaf` 自由紧 Hausdorff 空间上层的判据 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `thm.gleason` Gleason 定理 → `prop.condab-section` 截面函子保极限余极限

先设 $F$ 是自由紧 Hausdorff 测试对象。由 `thm.cond-equiv-fchaus` 与 `prop.fchaus-sheaf`，限制给出集合值层与自由紧空间上把有限余积变为有限积的预层之间的等价。等价保持有限积，故可将加法、零元、取负及其等式双向传递。按 `def.condensed-abelian-group` 及 `def.condensed-abelian-group-category`，凝聚态阿贝尔群范畴等价于将有限不交并送到有限积的反变阿贝尔群值函子范畴。对任何小图逐点取极限，有限积条件由极限与极限交换保留。逐点取余极限时，

> 续见 proofs/imp.condab-section.2.md
