# imp.product-measure · implication · draft translation

**④ $\mu_{0}$ is a premeasure.** Suppose $E = \bigsqcup_{k} E_k \in \mathcal{A}$ and $E_k \in \mathcal{A}$. Write $E = \bigsqcup_i R_i$ and $E_k = \bigsqcup_l R_{kl}$. For each $i$, $R_i = \bigsqcup_{k,l} (R_i \cap R_{kl})$ is a countable disjoint rectangle decomposition, and ① gives $\mu_{0}(R_i) = \sum_{k,l} \mu_{0}(R_i \cap R_{kl})$. Sum over $i$ and interchange the nonnegative sums:

$$\mu_{0}(E) = \sum_{k,l} \sum_i \mu_{0}(R_i \cap R_{kl}) = \sum_{k,l} \mu_{0}(R_{kl}) = \sum_k \mu_{0}(E_k),$$

> continued in proofs/imp.product-measure.en.7.md
