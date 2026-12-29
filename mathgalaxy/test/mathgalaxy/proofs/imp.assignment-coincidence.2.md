# 逐层比较赋值对项和公式的影响
`imp.assignment-coincidence` · 推出 · strong 边 · 根 `../`

`prop.formula-induction` 公式的结构归纳 + `def.satisfaction` 满足关系 → `lem.assignment-coincidence` 赋值在自由变元上一致

对 $\forall x\,\psi$，任取 $a\in A$。$\psi$ 的自由变元除 $x$ 外都是 $\forall x\,\psi$ 的自由变元。因此赋值 $s[x\mapsto a]$ 和 $r[x\mapsto a]$ 在 $\psi$ 的所有自由变元上相同。归纳假设适用于这两个新赋值，故 $\psi$ 在两者下真值相同。对所有 $a$ 作全称量化就得到结论。

语句的自由变元集为空，所以任意两个赋值都满足假设。∎
