# Hausdorff 极大原理 $\iff$ Tukey 引理
`eq.hausdorff-tukey` · 等价 · strong 边 · 根 `../`

`thm.hausdorff` Hausdorff 极大原理 → `lem.tukey` Tukey 引理

1. **$U \in \mathcal{A}$**：$\mathcal A$ 非空且有有限特征，$\mathcal C$ 是其中按包含关系成链的子族，故由 `prop.finite-character-union` 即得。
2. **$U$ 是极大元**：若存在 $B \in \mathcal{A}$ 使 $U \subset B$，则 $\mathcal{C} \cup \{B\}$ 仍是 $\subseteq$链（每个 $A \in \mathcal{C}$ 满足 $A \subseteq U \subseteq B$），且 $B$ 不在原链中，因为原链成员都包含于 $U$，故与 $\mathcal{C}$ 的极大性矛盾。

故 $U$ 是 $(\mathcal{A}, \subseteq )$ 的极大元。∎

**Tukey 引理 ⇒ Hausdorff 极大原理**

设 $(P, \preceq )$ 是偏序集，$C_{0} \subseteq P$ 是链。令 $\mathcal{C}_{0}$ 为使 $C \cup C_{0}$ 是链的全体 $C \subseteq P$。

> 续见 proofs/eq.hausdorff-tukey.3.md
