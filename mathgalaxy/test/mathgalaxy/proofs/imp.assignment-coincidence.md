# 逐层比较赋值对项和公式的影响
`imp.assignment-coincidence` · 推出 · strong 边 · 根 `../`

`prop.formula-induction` 公式的结构归纳 + `def.satisfaction` 满足关系 → `lem.assignment-coincidence` 赋值在自由变元上一致

先对项作归纳。变元的值相同是假设，常元的值与赋值无关。复合项的各个子项由归纳假设取相同的值，应用同一个函数便得到相同输出。

再用公式的结构归纳，所证性质是“对任意两个在该公式自由变元上相同的赋值，真值相同”。原子公式中的变元都自由出现，所以各项的值相同，真值也相同。否定与原公式有相同的自由变元。合取的每个子公式的自由变元都是合取的自由变元。两种情形的真值由子公式的真值决定，直接使用归纳假设。

> 续见 proofs/imp.assignment-coincidence.2.md
