# imp.cyclic-dimension-tests · implication · reviewed translation

By `thm.mod-enough-projectives` take a projective resolution of $A$ as a left module over the opposite ring (equivalently, as a right module over the original ring). Denote its $n$th syzygy by $K_n$, $K_0=A$. By `prop.dimension-shift` the group to test is $\operatorname{Tor}_1^R(K_n,R/J)$. By `prop.tor-opposite` exchanging variables and passing to the opposite ring gives naturally isomorphic Tor, so `thm.lambek` over the opposite ring shows that vanishing on finitely generated left ideals of the original ring is equivalent to flatness of $K_n$. Truncation then gives a flat resolution. The converse follows from `prop.flat-dimension-tor`.

[Chinese original](./imp.cyclic-dimension-tests.md)
