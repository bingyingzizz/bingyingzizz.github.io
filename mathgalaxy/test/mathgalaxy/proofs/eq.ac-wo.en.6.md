# eq.ac-wo · equivalence · draft translation

1. By `ax.union`, take the union $U = \bigcup F$. Then by `thm.wellordering`, choose a well-order on $U$, denoted $\preceq$.
2. For each $X \in F$: $X \ne \emptyset$ and $X \subseteq U$, so $X$ is a nonempty subset of $U$ and has a least element under $\preceq$, denoted $m(X)$.
3. Define $f(X) = m(X)$. Separating out from $F\times U$ the ordered pairs satisfying $x=m(X)$, denoted $(X,x)$, gives the graph of a function, since the least element is unique. Then $\operatorname{dom} f = F$ and $f(X) \in X$ hold for every $X \in F$, so $f$ is a choice function for $F$.

By the arbitrariness of $F$, AC holds. ∎

> continued in proofs/eq.ac-wo.en.7.md
