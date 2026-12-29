# imp.perfect-positive-char-criterion · implication · draft translation

Suppose that $F$ is perfect. Take any $a\in F$. By `thm.splitting-field-exists`, take a splitting field of $X^p-a$ and choose a root $\beta$ there. Applying `prop.frobenius-endomorphism` in the polynomial ring over that field gives $X^p-a=(X-\beta)^p$. By `thm.poly-ufd`, in $F[X]$ the polynomial $X^p-a$ has a monic irreducible factor $u$, and in the splitting field $u=(X-\beta)^d$, where $d\ge1$. By `prop.perfect-field-polynomial-criterion`, $u$ has no repeated roots, so $d=1$. Comparing constant terms gives $\beta\in F$, which proves surjectivity.

> continued in proofs/imp.perfect-positive-char-criterion.en.3.md
