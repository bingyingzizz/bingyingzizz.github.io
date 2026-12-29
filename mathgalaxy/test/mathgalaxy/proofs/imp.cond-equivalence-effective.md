# 识别等价关系与商映射的核对
`imp.cond-equivalence-effective` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `thm.sheafification` 层化 → `prop.cond-equivalence-effective` Cond 的等价关系有效

在 `def.condensed-set` 的景上逐截面取商预层 $P(T)=X(T)/R(T)$。由 `prop.cond-limits-colimits`，有限极限逐点计算，$R(T)$ 是集合上的等价关系，故在预层中 $R=X\times_P X$，且 $P$ 是两投影的余等化子。由 `thm.sheafification`，层化为左伴随，故 $Y=aP$ 是层中的余等化子。层化又左正合，且固定层 $X,R$，故将上述拉回送到 $R\cong X\times_Y X$。
