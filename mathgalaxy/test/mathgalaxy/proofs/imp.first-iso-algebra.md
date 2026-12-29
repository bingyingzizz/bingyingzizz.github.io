# 按纤维分解映射并检验运算相容性
`imp.first-iso-algebra` · 推出 · strong 边 · 根 `../`

`def.equational-algebra` 由恒等式定义的代数结构 + `def.equivalence-relation` 等价关系 + `prop.quotient-factorization` 商集的泛性质 + `def.algebra-congruence` 代数同余 → `thm.first-iso-algebra` 第一同构定理

若 $A=\emptyset$，则没有零元运算。商与像均为空，唯一的空映射及其逆都保持所有运算。以下设 $A\ne\emptyset$。

由相等关系的自反性、对称性与传递性，$\sim_f$ 是等价关系。设 $\omega$ 是任一 $n$ 元运算。由同态条件，
$$f(\omega_A(a_1,\ldots,a_n))=\omega_B(f(a_1),\ldots,f(a_n)).$$
右边属于像，且把每个 $a_i$ 换成同一纤维内的元素不会改变右边。因此 $\sim_f$ 是同余，商上的运算可按代表元计算。这一等式也涵盖零元运算，即常数。恒等式在商上可取代表元验证，在像上由限制得到。

> 续见 proofs/imp.first-iso-algebra.2.md
