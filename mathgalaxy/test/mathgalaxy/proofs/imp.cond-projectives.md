# 用有限覆盖与自由紧空间的提升性质
`imp.cond-projectives` · 推出 · strong 边 · 根 `../`

`prop.cond-epi` 凝聚态集满态射的判据 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `ax.choice` 选择公理 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `def.generator` 生成元集 → `prop.cond-projectives` Cond 有足够多投射对象

**投射性。** 设 $F$ 为界内自由紧空间，记 $h_F=\underline F$，由 `prop.condensation-sheaf` 它是凝聚态集。对任意层满射 $X\to Y$，由 `prop.cond-epi`，映射 $X(F)\to Y(F)$ 是满射。由 `prop.condensation-sheaf` 第 3 条的截面表示公式（米田双射），该满射在自然双射下对应 $\operatorname{Hom}(h_F,X)\to\operatorname{Hom}(h_F,Y)$ 的满射，故 $h_F$ 投射。

> 续见 proofs/imp.cond-projectives.2.md
