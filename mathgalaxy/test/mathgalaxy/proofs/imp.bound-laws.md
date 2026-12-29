# 比较任意两个最小上界
`imp.bound-laws` · 推出 · strong 边 · 根 `../`

`def.bound` 界与确界 + `def.poset` 偏序集 + `def.total-order` 全序集 → `prop.bound-laws` 确界的唯一性与极大元判据

若 $u,v$ 都是 $S$ 的上确界，则二者都是上界，又都小于等于一切上界，所以 $u\preceq v$ 且 $v\preceq u$，由反对称性得 $u=v$。

属于 $S$ 的上确界是 $S$ 中的上界，正是最大元。反之，$S$ 的最大元是上界，又是 $S$ 的成员，故小于等于 $S$ 的一切上界，正是上确界。

设 $m$ 是 $S$ 的最大元。若 $x\in S$ 且 $m\preceq x$，则又有 $x\preceq m$，由反对称性得 $x=m$，故 $m$ 极大。若 $S$ 是全序集且 $m$ 是极大元，任取 $x\in S$，则 $x\preceq m$ 或 $m\preceq x$。后一情形由极大性得 $x=m$，所以总有 $x\preceq m$，即 $m$ 是最大元。

把序关系反向仍得偏序，对它应用以上结论即得对偶结论。
