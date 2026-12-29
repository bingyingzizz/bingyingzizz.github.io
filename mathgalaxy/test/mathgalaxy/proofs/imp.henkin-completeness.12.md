# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

取全体等价类为论域 $M$，它非空。把常元解释为自身的类，把函数符号解释为对代表项作形式复合，关系在一组类上成立当且仅当对应的原子语句属于 $T$。上一段说明这些解释良定义，得到结构 $\mathfrak M$。

> 续见 proofs/imp.henkin-completeness.13.md
