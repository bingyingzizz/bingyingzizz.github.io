# 二元并、有序对、幂集与分离 $\implies A \times B$ 存在
`imp.product` · 推出 · strong 边 · 根 `../`

`thm.binunion` 二元并存在 + `def.cartesian-product` 笛卡尔积 + `prop.ordered-pair-equality` 有序对相等判据 + `prop.power-set-existence` 幂集的存在与唯一性 + `ax.sep` 分离公理模式 + `ax.ext` 外延公理 → `thm.product` 笛卡尔积存在

任给 $A$、$B$。

1. 由 `thm.binunion`，$A \cup B$ 是集合。
2. 对任意 $a \in A$、$b \in B$，由 `prop.ordered-pair-equality`，可构造 Kuratowski 有序对 $(a, b) = \{\{a\}, \{a, b\}\}$。

其中 $\{a\} \subseteq A \cup B$，$\{a, b\} \subseteq A \cup B$，所以 $\{a\}, \{a, b\} \in \mathcal{P}(A \cup B)$，进而 $(a, b) \in \mathcal{P}(\mathcal{P}(A \cup B))$。
3. 由 `prop.power-set-existence` 连用两次，$\mathcal{P}(\mathcal{P}(A \cup B))$ 是集合。用 `ax.sep` 取

> 续见 proofs/imp.product.2.md
