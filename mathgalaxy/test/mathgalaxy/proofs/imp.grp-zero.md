# 从两个方向计算同态集
`imp.grp-zero` · 推出 · strong 边 · 根 `../`

`ex.trivial-group` 平凡群 + `prop.group-basic` 群的基本性质 → `prop.grp-zero` 平凡群是群范畴的零对象

任取群 $G$。从 $G$ 到 $1$ 的唯一映射显然保持乘法。反向给定同态 $h:1\to G$，则 $h(e)^2=h(e)$，由 `prop.group-basic` 的消去律得 $h(e)=1_G$。把 $e$ 送到 $1_G$ 确实是同态，故两个方向各有唯一同态。这正是 `def.zero-object` 的条件。
