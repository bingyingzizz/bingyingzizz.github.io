# 二元并、有序对、幂集与分离 $\implies A \times B$ 存在
`imp.product` · 推出 · strong 边 · 根 `../`

`thm.binunion` 二元并存在 + `def.cartesian-product` 笛卡尔积 + `prop.ordered-pair-equality` 有序对相等判据 + `prop.power-set-existence` 幂集的存在与唯一性 + `ax.sep` 分离公理模式 + `ax.ext` 外延公理 → `thm.product` 笛卡尔积存在

$$C = \{ z \in \mathcal{P}(\mathcal{P}(A \cup B)) : \exists a \in A, \exists b \in B, z = (a, b) \}$$

若 $a\in A$、$b\in B$，由第 2 步 $(a,b)\in\mathcal{P}(\mathcal{P}(A \cup B))$，故 $(a,b)\in C$。反之 $C$ 的每个元素按定义都是这样的有序对。按 `def.cartesian-product` 的定义，$C$ 就是 $A\times B$。满足同一成员条件的两个集合有相同的元素，由外延公理相等，故 $C$ 唯一。

> 续见 proofs/imp.product.3.md
