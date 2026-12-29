# imp.embedding-count-separable · implication · draft translation

**An upper bound for an arbitrary target field.** By `thm.finite-extension-characterization`, choose finitely many generators $\alpha_1,\ldots,\alpha_n$, and put $E_0=F$ and $E_i=F(\alpha_1,\ldots,\alpha_i)$. By `lem.simple-embedding-count`, each $F$-embedding $\varphi:E_{i-1}\to M$ has at most $[E_i:E_{i-1}]$ extensions to $E_i$, and possibly none. Group the maps by their restriction to $E_{i-1}$. Starting from the unique inclusion map of the base field, the tower formula for degrees gives
$$\lvert\operatorname{Hom}_F(K,M)\rvert \le \prod_{i=1}^n [E_i:E_{i-1}] = [K:F].$$

> continued in proofs/imp.embedding-count-separable.en.3.md
