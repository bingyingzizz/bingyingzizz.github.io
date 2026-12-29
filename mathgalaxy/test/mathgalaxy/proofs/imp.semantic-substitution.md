# 逐层比较代入与改变赋值，再推出改名不变
`imp.semantic-substitution` · 推出 · strong 边 · 根 `../`

`prop.formula-induction` 公式的结构归纳 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `def.substitution` 代入 + `def.satisfaction` 满足关系 → `lem.semantic-substitution` 代入引理

**项。** 对 $u$ 作归纳。记 $b=t^{\mathfrak A}[s]$。当 $u=x$ 时两边都是 $b$。其他变元和常元不受代入影响，两边的值相同。复合项在两边将同一函数作用于逐个相等的输入，故等式成立。

**公式。** 用公式的结构归纳，所证性质是“对每个赋值 $s$ 以及每个可自由代入的项 $t$，等价式成立”。由项的等式，等号原子公式两侧的项值分别相同，关系原子公式的各输入值也分别相同，所以原子公式的真值相同。项 $t$ 在否定或合取中可自由代入时，在其子公式中也可自由代入，归纳假设直接给出这两种情形。

> 续见 proofs/imp.semantic-substitution.2.md
