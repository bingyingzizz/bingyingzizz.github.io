# Zorn引理 $\iff$ Hausdorff 极大原理
`eq.zorn-hausdorff` · 等价 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 → `thm.hausdorff` Hausdorff 极大原理

**Zorn引理 ⇒ Hausdorff 极大原理**

设 $(P, \preceq )$ 是偏序集，$C_{0} \subseteq P$ 是链。令

$$\mathcal C=\{C\subseteq P:\forall x,y\in C,\ x\preceq y\lor y\preceq x\}$$

为 $P$ 的全体链，并令 $\mathcal{C}_{0} = \{ C \in \mathcal{C} : C \supseteq C_{0} \}$。由 `prop.subset-laws`，$\mathcal C_0$ 按包含关系 $\subseteq$ 成为偏序集。

1. **$\mathcal{C}_{0}$ 中每个链有上界**：设 $\mathcal{D} \subseteq \mathcal{C}_{0}$ 是（$\subseteq$）链，即 $\mathcal{D}$ 是一族两两可比较的链。

若 $\mathcal{D}$ 为空，给定的链 $C_0$ 就是它的上界。若 $\mathcal{D}$ 非空，令 $U = \bigcup \mathcal{D}$。

任取 $x, y \in U$，则有 $D_{1}, D_{2} \in \mathcal{D}$ 使 $x \in D_{1}$、$y \in D_{2}$；

> 续见 proofs/eq.zorn-hausdorff.2.md
