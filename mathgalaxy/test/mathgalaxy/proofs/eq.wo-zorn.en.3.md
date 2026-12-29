# eq.wo-zorn · equivalence · draft translation

**$C$ is a chain with respect to $\preceq$:** Suppose $q, p \in C$. If equal, they are comparable by reflexivity; otherwise, without loss of generality $q < p$. Then $q \in C_{p}$, and $p$ was included in $C$, so $q \preceq p$.

**Take an upper bound:** By hypothesis, $C$ has an upper bound with respect to $\preceq$, denoted $u \in P$.

**$u$ is maximal:** Suppose $w \in P$ and $u \preceq w$. Then for every $c \in C$, we have $c \preceq u \preceq w$, so each element of $C_{w} \subseteq C$ is $\preceq w$. Hence $w$ is included in $C$. Since $u$ is an upper bound of $C$, we have $w \preceq u$; by antisymmetry, $w = u$. Thus $u$ has no strictly greater element.

> continued in proofs/eq.wo-zorn.en.4.md
