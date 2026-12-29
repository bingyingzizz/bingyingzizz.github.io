# 逐层比较代入与改变赋值，再推出改名不变
`imp.semantic-substitution` · 推出 · strong 边 · 根 `../`

`prop.formula-induction` 公式的结构归纳 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `def.substitution` 代入 + `def.satisfaction` 满足关系 → `lem.semantic-substitution` 代入引理

**约束变元改名。** 若 $z=y$，公式没有改变。设 $z\ne y$。因为 $z$ 不出现在 $\psi$ 中，它在 $\psi$ 中对 $y$ 可自由代入。对每个 $a\in A$，将已证等价式用于赋值 $s[z\mapsto a]$。公式 $\psi[z/y]$ 在此赋值下为真，当且仅当 $\psi$ 在 $s[z\mapsto a][y\mapsto a]$ 下为真。又因 $z$ 不在 $\psi$ 中自由出现，后者等同于 $\psi$ 在 $s[y\mapsto a]$ 下为真。对所有 $a$ 量化，得到 $\forall z\,\psi[z/y]$ 与 $\forall y\,\psi$ 真值相同。

> 续见 proofs/imp.semantic-substitution.4.md
