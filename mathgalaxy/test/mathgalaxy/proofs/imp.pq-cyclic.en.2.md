# imp.pq-cyclic · implication · reviewed translation

By Lagrange’s theorem, the order of their intersection divides both primes $p,q$, so $P\cap Q=\{e\}$. By the criterion for groups of prime order, choose generators $a,b$ of $P,Q$, respectively. The commutator $aba^{-1}b^{-1}$ can be written as $a(ba^{-1}b^{-1})$ or as $(aba^{-1})b^{-1}$. By normality it belongs to both subgroups, so $ab=ba$.

If $(ab)^k=e$, then $a^k=b^{-k}\in P\cap Q$. By `prop.cyclic-model`, both primes $p,q$ divide $k$. Write $k=pu$. Then $q$ divides $pu$ but does not divide $p$. By `lem.euclid-prime-divisor`, $q$ divides $u$, so $pq$ divides $k$. Also $(ab)^{pq}=e$, so $ab$ has order $pq$ and generates the whole group.

Let $p<q$ be primes with $p\nmid q-1$. If $|G|=pq$, then $G$ is a cyclic group.

[Chinese original](./imp.pq-cyclic.md)
