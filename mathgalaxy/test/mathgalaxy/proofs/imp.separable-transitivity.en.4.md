# imp.separable-transitivity · implication · draft translation

For $T/F$, choose a normal closure $M$. By normality, for every element of $T$ its minimal polynomial over $F$ splits in $M$, and this applies in particular to the elements of the subfield $L$. By `thm.embedding-count-separable`, there are $[L:F]$ $F$-embeddings $\sigma:L\to M$. For any one of them, `lem.minimal-polynomial-base-change` gives $h\mid m_{a,F}$. After $\sigma$ is applied to the coefficients, $h^\sigma$ still divides $m_{a,F}$, because $\sigma$ fixes $F$. The latter polynomial splits in $M$, so by `thm.poly-ufd` its factor $h^\sigma$ also splits there, and $(h^\sigma)'=(h')^\sigma\ne0$. By `lem.simple-embedding-count`, $\sigma$ has exactly $[T:L]$ extensions to $T$. Grouping by restrict

> continued in proofs/imp.separable-transitivity.en.5.md
