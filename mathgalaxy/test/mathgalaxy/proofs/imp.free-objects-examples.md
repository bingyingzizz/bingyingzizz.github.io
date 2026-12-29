# 用项的代入构造唯一延拓
`imp.free-objects-examples` · 推出 · strong 边 · 根 `../`

`def.equational-algebra` 由恒等式定义的代数结构 + `def.quotient-set` 商集与等价类 + `def.adjoint` 伴随函子 + `def.algebra-congruence` 代数同余 → `prop.free-objects-examples` 自由对象的构造

用 $X$ 中的元素作变量，取所有有限项组成的集合 $T(X)$。把每条恒等式中的变量换成任意项，收集所得的等式对。所有包含这些对的同余之交仍为同余，且全关系给出一个候选。用这个最小同余取商，得到 $F(X)$。相容性保证商上的运算良定义。检验一条恒等式时，只需为其中有限多个变量选取代表项，代入便知两端同类。令 $\eta_X(x)=[x]$。

> 续见 proofs/imp.free-objects-examples.2.md
