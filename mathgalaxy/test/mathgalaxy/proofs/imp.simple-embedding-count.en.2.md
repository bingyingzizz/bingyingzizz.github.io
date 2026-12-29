# imp.simple-embedding-count · implication · draft translation

Regard $\sigma$ as an isomorphism $F\to\sigma(F)$. By `prop.algebraic-minimal-polynomial`, $m$ is irreducible, so $m^\sigma$ is also irreducible over $\sigma(F)$. Otherwise applying the inverse isomorphism coefficientwise to a factorization would give a nontrivial factorization of $m$. Every extension sends $\alpha$ to a root of $m^\sigma$. Conversely, for each root $\beta\in M$, by `lem.isomorphism-extension` there is a unique extension $F(\alpha)\to\sigma(F)(\beta)\subseteq M$. By the bound on the number of roots, the number of distinct roots is at most $\deg m^\sigma=\deg m=[F(\alpha):F]$, where the last equality uses `thm.simple-algebraic-degree`.

> continued in proofs/imp.simple-embedding-count.en.3.md
