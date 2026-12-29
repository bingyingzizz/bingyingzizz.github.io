# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

同一轮的各个 $\chi$ 都是加入本轮常元之前的语言中的语句，所以 $\chi$ 的见证语句在本轮新常元中只含 $c_\chi$。将有限多条依次加入时，下一条的新常元不在已得的语句集及其语言中，上述单条情形适用，每次都保持一致。若整轮加入后不一致，矛盾推导只用到有限多条见证语句。推导中可能还有其他新常元，但只加入新常元不破坏一致性，所以这种情形也已排除。重复可数轮并取并 $T_\omega$。

> 续见 proofs/imp.henkin-completeness.7.md
