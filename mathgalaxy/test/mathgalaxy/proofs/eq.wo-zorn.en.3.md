# eq.wo-zorn · equivalence · draft translation

**$C$ is a chain with respect to $\preceq$**: let $q, p \in C$. If they are equal they are comparable by reflexivity; otherwise we may assume $q < p$. Then $q \in C_{p}$, and $p$ was put into $C$, so $q \preceq p$.

**Taking an upper bound**: by hypothesis, $C$ has an upper bound with respect to $\preceq$, denoted $u \in P$.

**$u$ is a maximal element**: let $w \in P$ with $u \preceq w$. Then $c \preceq u \preceq w$ for every $c \in C$, so every element of $C_{w} \subseteq C$ is $\preceq w$, and $w$ is put into $C$. Since $u$ is an upper bound of $C$, $w \preceq u$, and antisymmetry gives $w = u$. Hence $u$ has no strictly larger element.

Therefore $u$ is a maximal element of $P$ with respect to $\preceq$. ∎

> continued in proofs/eq.wo-zorn.en.4.md
