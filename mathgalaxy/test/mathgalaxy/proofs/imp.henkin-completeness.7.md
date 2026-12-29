# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

任一推导只用有限多个前提和符号，所以 $T_\omega$ 中的矛盾必出现在某一轮，故 $T_\omega$ 一致。最终语言的每个语句只用有限多个符号，因此在某一轮已经出现，每个存在语句都有对应的见证语句。最终语言中也有闭项，例如为 $\exists x\,(x=x)$ 引入的常元。

> 续见 proofs/imp.henkin-completeness.8.md
