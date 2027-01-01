# eq.ac-wo · equivalence · draft translation

1. Form the union $U = \bigcup F$ by `ax.union`, and use `thm.wellordering` to equip $U$ with a selected well-order $\preceq$.
2. For each $X \in F$ we have $X \ne \emptyset$ and $X \subseteq U$. Thus $X$ is a nonempty subset of $U$ and has a uniquely determined least element with respect to $\preceq$, denoted $m(X)$.
3. Define $f(X) = m(X)$. The function graph is obtained by separation in $F\times U$ of the ordered pairs satisfying $x=m(X)$, namely $(X,x)$, because the least element is unique. Then $\operatorname{dom} f = F$ and $f(X) \in X$ for every $X \in F$, so $f$ is the resulting choice function for $F$.

Since $F$ was arbitrary, the axiom of choice follows. ∎

> continued in proofs/eq.ac-wo.en.7.md
