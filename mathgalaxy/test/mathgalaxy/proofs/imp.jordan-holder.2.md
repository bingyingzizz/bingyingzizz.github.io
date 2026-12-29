# 比较倒数第二项，再对较短的合成列归纳
`imp.jordan-holder` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `thm.second-group-iso` 群的第二同构定理 + `thm.first-iso` 群的第一同构定理 + `def.composition-series` 合成列 + `def.simple-group` 单群 + `thm.induction` 归纳原理与递推定义 → `thm.jordan-holder` Jordan–Hölder 定理

**比较两个顶端商。** 若 $A\ne B$，极大性保证它们互不包含，故 $A$ 非平凡且 $r\ge2$。由第二同构定理，$AB$ 是子群，且共轭分别保持 $A,B$，所以也保持 $AB$。它真包含 $A$，故 $AB=G$。令 $C=A\cap B$，得到
$$A/C\cong G/B,\qquad B/C\cong G/A.$$
两个商都是单群。

> 续见 proofs/imp.jordan-holder.3.md
