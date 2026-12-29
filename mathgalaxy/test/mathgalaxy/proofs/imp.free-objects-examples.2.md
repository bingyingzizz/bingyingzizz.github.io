# 用项的代入构造唯一延拓
`imp.free-objects-examples` · 推出 · strong 边 · 根 `../`

`def.equational-algebra` 由恒等式定义的代数结构 + `def.quotient-set` 商集与等价类 + `def.adjoint` 伴随函子 + `def.algebra-congruence` 代数同余 → `prop.free-objects-examples` 自由对象的构造

给定 $f$，按项的构造递归求值。相同值定义一个同余，且因 $A$ 满足恒等式，它包含所有代入所得的等式对。求值因此降到商上。任一延拓都必须在每一项上给出这个值，故唯一。若 $X$ 为空且没有常数，项集为空，空模型到每个模型仍有唯一同态。

对映射 $u:X\to Y$，令 $F(u)$ 为 $\eta_Yu$ 的延拓。恒等与复合律由延拓唯一性得到，且延拓前后分别与预合成和后合成相容，故双射在两个变量中自然。

> 续见 proofs/imp.free-objects-examples.3.md
