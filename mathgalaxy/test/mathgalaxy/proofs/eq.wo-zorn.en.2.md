# eq.wo-zorn · equivalence · draft translation

Following $\le$, decide point by point a subset $C \subseteq P$: for $p \in P$, let $C_{p} = \{ q \in C : q < p \}$ (the part already decided), and put $p$ into $C$ if and only if $p$ is an upper bound of $C_{p}$ with respect to $\preceq$ (that is, $q \preceq p$ for every $q \in C_{p}$). This is recursion on the well-ordered set $(P, \le )$; see `thm.recursion-wellorder`. Concretely, the recursion determines a function $\chi:P\to\{0,1\}$. If $p$ is an upper bound of $\{q<p:\chi(q)=1\}$ with respect to $\preceq$, then $\chi(p)=1$; otherwise $\chi(p)=0$. This rule depends only on the values of $\chi$ before $p$, so $\chi$ exists and is unique; then let $C=\{p\in P:\chi(p)=1\}$.

> continued in proofs/eq.wo-zorn.en.3.md
