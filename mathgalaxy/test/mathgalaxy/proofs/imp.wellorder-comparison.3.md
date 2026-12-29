# 取第一个分歧点，再比较序型
`imp.wellorder-comparison` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `def.order-iso` 序同构 + `lem.wellorder-initial-segment` 良序的初始段引理 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `lem.ordinal-elements` 序数的元素与传递子集 → `thm.wellorder-comparison` 良序集的比较

两个良序集序同构当且仅当序型相同。于是 $V$ 与 $W$ 序同构等价于 $\alpha=\beta$，$V$ 与 $W$ 的某个真初始段序同构等价于 $\alpha\in\beta$，此时这个真初始段唯一。交换 $V$ 与 $W$，第三种情形等价于 $\beta\in\alpha$，其中的真初始段也唯一。由 `thm.ordinal-trichotomy`，三者恰有一个成立。∎
