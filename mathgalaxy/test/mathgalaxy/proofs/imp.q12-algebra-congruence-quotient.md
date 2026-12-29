# 代表元相容，项逐层下降
`imp.q12-algebra-congruence-quotient` · 推出 · strong 边 · 根 `../`

`def.equational-algebra` 由恒等式定义的代数结构 + `def.algebra-congruence` 代数同余 + `def.quotient-set` 商集与等价类 → `prop.algebra-congruence-quotient` 代数同余商

同余的相容性给出右侧等价类不依赖代表元。零元运算取常数的类。对任一项按构造归纳，其在商上的值等于任取所有变量代表元后在 $A$ 中求值所得的类：变量与常数显然，复合运算由定义得到。每条恒等式只涉及有限变量；取代表元后两端在 $A$ 中相等，故在商中相等。若底集为空且没有零元运算，则空商仍为空，所有正元运算按空定义域唯一给出，恒等式仍成立。商投影按定义保持每个基本运算。
