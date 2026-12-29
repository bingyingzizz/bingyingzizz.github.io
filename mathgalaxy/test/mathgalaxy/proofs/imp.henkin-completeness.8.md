# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

**极大一致扩张。** 将包含 $T_\omega$ 的一致语句集按包含排序。非空链的并仍一致，否则矛盾推导用到的有限多个前提同属链中某一项。空链以 $T_\omega$ 为上界。由 Zorn 引理取极大元 $T$。

> 续见 proofs/imp.henkin-completeness.9.md
