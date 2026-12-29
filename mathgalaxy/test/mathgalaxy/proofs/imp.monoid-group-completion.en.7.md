# imp.monoid-group-completion · implication · draft translation

**Functoriality.** For a monoid homomorphism $u:M\to M'$ apply the established factorization to $\eta_{M'}\circ u$ to get the unique group homomorphism $G(u):G(M)\to G(M')$ satisfying
$$G(u)\circ\eta_M=\eta_{M'}\circ u.$$
Naturality of the $\eta_M$ forces $G(u)$ to be chosen in this way. The identity homomorphism satisfies the equality for $u=1_M$, so $G(1_M)=1_{G(M)}$. If $v:M'\to M''$, then
$$G(v)G(u)\eta_M=G(v)\eta_{M'}u=\eta_{M''}vu,$$
and uniqueness gives $G(v)G(u)=G(vu)$.

> continued in proofs/imp.monoid-group-completion.en.8.md
