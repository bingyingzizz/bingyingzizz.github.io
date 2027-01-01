# imp.canonical-sheaf-representability · implication · draft translation

Let $F$ be a sheaf for the canonical topology. By `prop.site-covering-families-pretopology` and `thm.sheaf-descent` use matching and gluing for covering families. The empty family covers the initial object $0$, so $F(0)$ is a singleton. The coproduct injections cover; disjointness makes each summand intersect itself in itself and the others in $0$, so $F$ sends small coproducts to products. Set
$$U=\coprod_{g\in G,\ s\in F(g)} g.$$
The sections $s$ on the summands glue to $u\in F(U)$, and by `lem.yoneda` give $p:h_U\to F$. Every $x\in F(X)$ restricted to $g\to X$ is represented by the corresponding coproduct injection, so $p$ is locally surjective.

> continued in proofs/imp.canonical-sheaf-representability.en.4.md
