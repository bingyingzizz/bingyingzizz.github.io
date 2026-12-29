# eq.wo-zorn · equivalence · draft translation

Following $\le$, determine a subset $C \subseteq P$ one point at a time. For $p \in P$, put $C_{p} = \{ q \in C : q < p \}$ (the part already determined), and if and only if $p$ is an upper bound of $C_{p}$ with respect to $\preceq$ (that is, $q \preceq p$ for every $q \in C_{p}$), include $p$ in $C$. This is recursion on the well-ordered set $(P, \le )$; see `thm.recursion-wellorder`. Specifically, the recursion determines a function $\chi:P\to\{0,1\}$. If $p$ is an upper bound of $\{q<p:\chi(q)=1\}$ with respect to $\preceq$, set $\chi(p)=1$; otherwise set $\chi(p)=0$. This rule depends only on the values of $\chi$ before $p$, so $\chi$ exists uniquely, and we put $C=\{p\in P:\chi(p)=1\}$.

> continued in proofs/eq.wo-zorn.en.3.md
