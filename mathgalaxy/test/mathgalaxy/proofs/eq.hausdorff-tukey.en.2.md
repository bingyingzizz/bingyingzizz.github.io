# eq.hausdorff-tukey · equivalence · draft translation

1. **$U \in \mathcal{A}$:** Since $\mathcal A$ is nonempty and has finite character, and $\mathcal C$ is a subfamily forming a chain under inclusion, the result follows from `prop.finite-character-union`.
2. **$U$ is maximal:** If there exists $B \in \mathcal{A}$ with $U \subset B$, then $\mathcal{C} \cup \{B\}$ remains a chain with respect to $\subseteq$ (every $A \in \mathcal{C}$ satisfies $A \subseteq U \subseteq B$), and $B$ is not in the original chain, since all its members are contained in $U$. This contradicts the maximality of $\mathcal{C}$.

Hence $U$ is a maximal element of $(\mathcal{A}, \subseteq )$. ∎

Tukey's lemma ⇒ Hausdorff maximal principle

> continued in proofs/eq.hausdorff-tukey.en.3.md
