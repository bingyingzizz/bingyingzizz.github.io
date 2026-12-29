# 逐层比较代入与改变赋值，再推出改名不变
`imp.semantic-substitution` · 推出 · strong 边 · 根 `../`

`prop.formula-induction` 公式的结构归纳 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `def.substitution` 代入 + `def.satisfaction` 满足关系 → `lem.semantic-substitution` 代入引理

对 $\forall y\,\psi$，先设 $x$ 不在其中自由出现。左边不作替换，右边由赋值在自由变元上一致得到同一真值。再设 $x$ 在其中自由出现。此时 $y\ne x$，可自由代入保证 $y$ 不出现在 $t$ 中，也保证 $t$ 在 $\psi$ 中对 $x$ 可自由代入。对任意 $a\in A$，项 $t$ 在 $s[y\mapsto a]$ 下的值仍为 $b$，而
$$s[y\mapsto a][x\mapsto b]=s[x\mapsto b][y\mapsto a].$$
对赋值 $s[y\mapsto a]$ 使用归纳假设，便知 $\psi[t/x]$ 在 $s[y\mapsto a]$ 下为真，当且仅当 $\psi$ 在 $s[x\mapsto b][y\mapsto a]$ 下为真。对所有 $a$ 量化即得结论。

> 续见 proofs/imp.semantic-substitution.3.md
