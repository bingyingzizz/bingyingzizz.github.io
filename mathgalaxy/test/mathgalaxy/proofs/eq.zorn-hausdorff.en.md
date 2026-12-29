# eq.zorn-hausdorff · equivalence · draft translation

lem.zorn ⇔ thm.hausdorff

Zorn's lemma $\iff$ Hausdorff maximal principle

Zorn's lemma ⇒ Hausdorff maximal principle

Let $(P, \preceq )$ be a partially ordered set and $C_{0} \subseteq P$ a chain. Let

$$\mathcal C=\{C\subseteq P:\forall x,y\in C,\ x\preceq y\lor y\preceq x\}$$

be the set of all chains in $P$, and put $\mathcal{C}_{0} = \{ C \in \mathcal{C} : C \supseteq C_{0} \}$. By `prop.subset-laws`, $\mathcal C_0$ is partially ordered by inclusion $\subseteq$.

1. **Every chain in $\mathcal{C}_{0}$ has an upper bound:** Let $\mathcal{D} \subseteq \mathcal{C}_{0}$ be a chain with respect to $\subseteq$; that is, $\mathcal{D}$ is a family of pairwise comparable chains.

> continued in proofs/eq.zorn-hausdorff.en.2.md
