# 幂集公理　`ax.power`　·　说明
根 `../`

$\emptyset$ 和 $A$ 总属于 $\mathcal P(A)$，见 `prop.power-set-existence`。不存在从 $A$ 到 $\mathcal P(A)$ 的满射，见 `thm.cantor`。

`thm.product` 的证明两次使用幂集。当 $a\in A$、$b\in B$ 时，有序对 $\{\{a\},\{a,b\}\}$ 属于 $\mathcal{P}(\mathcal{P}(A \cup B))$。
