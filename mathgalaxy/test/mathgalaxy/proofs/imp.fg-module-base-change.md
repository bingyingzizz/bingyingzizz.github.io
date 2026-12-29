# $1\otimes m_i$ 生成
`imp.fg-module-base-change` · 推出 · strong 边 · 根 `../`

`def.finitely-generated-module` 有限生成模 + `def.scalar-extension` 标量扩张 + `def.tensor-module` 张量积 → `prop.fg-module-base-change` 有限生成模的标量扩张仍有限生成

设 $m_1,\cdots,m_k$ 生成 $M$。由张量积的构造，$S\otimes_RM$ 的每个元素是有限和 $\sum_as_a\otimes x_a$（$s_a\in S$，$x_a\in M$）。写 $x_a=\sum_ir_{ai}m_i$（$r_{ai}\in R$）。由双加性与平衡关系 $s\otimes rm=sf(r)\otimes m$，

$$s_a\otimes x_a=\sum_is_a\otimes r_{ai}m_i=\sum_i\bigl(s_af(r_{ai})\bigr)\otimes m_i=\sum_i\bigl(s_af(r_{ai})\bigr)\cdot(1\otimes m_i).$$

所以 $1\otimes m_1,\cdots,1\otimes m_k$ 生成 $S\otimes_RM$ 作为左 $S$-模。∎
