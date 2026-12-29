# 逐层比较代入与改变赋值，再推出改名不变
`imp.semantic-substitution` · 推出 · strong 边 · 根 `../`

`prop.formula-induction` 公式的结构归纳 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `def.substitution` 代入 + `def.satisfaction` 满足关系 → `lem.semantic-substitution` 代入引理

若把公式中的一个子公式换成在每个赋值下真值都相同的公式，则逐层应用否定、合取和全称量词的满足条件，可知整个公式的真值不变。所以在公式内部改名也不改变真值。一般代入先把 $\varphi$ 改名为 $\varphi'$，使 $t$ 可自由代入，再取 $\varphi'[t/x]$。对 $\varphi'$ 使用已证等价式，并用 $\varphi$ 与 $\varphi'$ 真值相同，便得到最后的断言。∎
