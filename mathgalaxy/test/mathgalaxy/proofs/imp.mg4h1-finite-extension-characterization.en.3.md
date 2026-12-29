# imp.mg4h1-finite-extension-characterization · implication · draft translation

**3 implies 1.** If the generating set is empty, then $K=F$. Otherwise, by `thm.simple-algebraic-degree`, each simple extension $F(\alpha_i)/F$ has finite degree $d_i$. Let $K_0=F$ and $K_i=F(\alpha_1,\ldots,\alpha_i)$. By the formula for adjoining generators in stages, $K_i=K_{i-1}(\alpha_i)$. Any subfield containing $K_{i-1}$ and $\alpha_i$ contains $F(\alpha_i)$. Conversely, any subfield containing $F(\alpha_i)$ certainly contains $\alpha_i$. Thus $K_i$ is the smallest subfield containing both $K_{i-1}$ and $F(\alpha_i)$, namely their compositum. By `cor.compositum-degree`, starting with $[K_0:F]=1$ we obtain successively


> continued in proofs/imp.mg4h1-finite-extension-characterization.en.4.md
